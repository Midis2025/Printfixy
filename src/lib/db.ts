import "server-only";
import { randomUUID } from "node:crypto";
import type { SupportRequestInput } from "./validation";

/**
 * Minimal persistence layer for support requests.
 *
 * - If DATABASE_URL is set, requests are stored in PostgreSQL
 *   (works with Neon, Supabase, Vercel Postgres or any managed Postgres).
 * - Otherwise, in local development only, requests are stored in a SQLite
 *   file using Node's built-in `node:sqlite` module (no extra dependency).
 *
 * On Vercel (or any production deployment) DATABASE_URL is required, because
 * serverless file systems are not persistent.
 */

export type StoredSupportRequest = SupportRequestInput & {
  id: string;
  created_at: string;
  status: "New";
};

export class StorageNotConfiguredError extends Error {
  constructor() {
    super("Persistent storage is not configured. Set DATABASE_URL.");
    this.name = "StorageNotConfiguredError";
  }
}

const CREATE_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS support_requests (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  printer_type TEXT NOT NULL,
  printer_model TEXT,
  issue_type TEXT NOT NULL,
  issue_description TEXT NOT NULL,
  created_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New'
)`;

/* ------------------------------- PostgreSQL ------------------------------- */

type Sql = ReturnType<typeof import("postgres").default>;
let pg: Sql | null = null;
let pgReady: Promise<unknown> | null = null;

async function getPostgres(url: string): Promise<Sql> {
  if (!pg) {
    const postgres = (await import("postgres")).default;
    pg = postgres(url, {
      max: 1, // serverless friendly
      idle_timeout: 20,
      connect_timeout: 10,
      ssl: /localhost|127\.0\.0\.1/.test(url) ? false : "require",
      onnotice: () => {},
    });
  }
  if (!pgReady) {
    pgReady = pg.unsafe(CREATE_TABLE_SQL).catch((err) => {
      pgReady = null;
      throw err;
    });
  }
  await pgReady;
  return pg;
}

/* ------------------------- SQLite (local dev only) ------------------------ */

type SqliteDb = import("node:sqlite").DatabaseSync;
let sqlite: SqliteDb | null = null;

async function getSqlite(): Promise<SqliteDb> {
  if (!sqlite) {
    const { DatabaseSync } = await import("node:sqlite");
    const { mkdirSync } = await import("node:fs");
    const path = await import("node:path");
    const dir = path.join(process.cwd(), "data");
    mkdirSync(dir, { recursive: true });
    sqlite = new DatabaseSync(path.join(dir, "support-requests.db"));
    sqlite.exec(CREATE_TABLE_SQL);
  }
  return sqlite;
}

/* --------------------------------- Public --------------------------------- */

export async function saveSupportRequest(input: SupportRequestInput): Promise<StoredSupportRequest> {
  const record: StoredSupportRequest = {
    ...input,
    id: randomUUID(),
    created_at: new Date().toISOString(),
    status: "New",
  };
  const model = record.printer_model || null;

  const url = process.env.DATABASE_URL;
  if (url) {
    const sql = await getPostgres(url);
    // Tagged template = parameterised query (no SQL injection).
    await sql`
      INSERT INTO support_requests
        (id, full_name, email, phone, printer_type, printer_model, issue_type, issue_description, created_at, status)
      VALUES
        (${record.id}, ${record.full_name}, ${record.email}, ${record.phone}, ${record.printer_type},
         ${model}, ${record.issue_type}, ${record.issue_description}, ${record.created_at}, ${record.status})
    `;
    return record;
  }

  const isProduction = process.env.NODE_ENV === "production" && process.env.ALLOW_LOCAL_SQLITE !== "true";
  if (process.env.VERCEL || isProduction) {
    throw new StorageNotConfiguredError();
  }

  const db = await getSqlite();
  db.prepare(
    `INSERT INTO support_requests
      (id, full_name, email, phone, printer_type, printer_model, issue_type, issue_description, created_at, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    record.id,
    record.full_name,
    record.email,
    record.phone,
    record.printer_type,
    model,
    record.issue_type,
    record.issue_description,
    record.created_at,
    record.status
  );
  return record;
}
