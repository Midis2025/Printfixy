import { ImageResponse } from "next/og";

export const alt = "FixYourPrinting: printer setup, connectivity and troubleshooting support";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #071426 0%, #0B1F38 60%, #11294A 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #2563EB, #06B6D4)",
              display: "flex",
            }}
          />
          <div style={{ fontSize: 40, fontWeight: 800, display: "flex" }}>
            FixYour<span style={{ color: "#06B6D4" }}>Printing</span>
          </div>
        </div>
        <div style={{ marginTop: 48, fontSize: 68, fontWeight: 800, lineHeight: 1.08, maxWidth: 900, display: "flex" }}>
          Printer Problems? Let&apos;s Get You Printing Again.
        </div>
        <div style={{ marginTop: 28, fontSize: 28, color: "#CBD5E1", maxWidth: 900, display: "flex" }}>
          Setup, wireless connectivity and troubleshooting guidance, plus a simple support request form.
        </div>
      </div>
    ),
    size
  );
}
