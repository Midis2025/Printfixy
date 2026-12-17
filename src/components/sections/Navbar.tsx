"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { Logo, PhoneNumber } from "../ui";
import { useSupport } from "../support/SupportProvider";
import { useDialogA11y, useScrollLock } from "../hooks";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { openSupport } = useSupport();
  const menuRef = useRef<HTMLDivElement>(null);

  useScrollLock(open);
  useDialogA11y(open, menuRef, () => setOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when navigating via browser history or resizing up to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    const onPopState = () => setOpen(false);
    mq.addEventListener("change", onChange);
    window.addEventListener("popstate", onPopState);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid
          ? "border-b border-white/10 bg-navy/90 shadow-[0_10px_30px_-15px_rgb(0_0_0/0.5)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div ref={menuRef}>
        <nav className="container-x flex h-[68px] items-center justify-between gap-4" aria-label="Main navigation">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-lg"
            aria-label="FixYourPrinting home"
          >
            <Logo dark />
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[0.875rem] font-medium transition-colors ${
                      active ? "text-white" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-brand to-cyan transition-opacity ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            {site.phoneDisplay && (
              <span className="hidden min-[420px]:block lg:hidden xl:block">
                <PhoneNumber
                  className="text-sm font-semibold text-white"
                  iconClassName="h-4 w-4 text-cyan"
                  showDemoLabel
                  demoClassName="hidden bg-white/10 text-slate-300 xl:inline"
                />
              </span>
            )}
            <button
              type="button"
              onClick={() => openSupport()}
              className="btn btn-primary hidden !h-10 !px-4 !text-sm sm:inline-flex"
              aria-haspopup="dialog"
            >
              Get Support
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white transition hover:bg-white/10 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              className="overflow-hidden border-t border-white/10 lg:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="container-x max-h-[calc(100dvh-68px)] overflow-y-auto pb-6 pt-3">
                <ul className="flex flex-col">
                  {navLinks.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={`flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-medium transition-colors ${
                            active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {link.label}
                          <ArrowRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-5">
                  <PhoneNumber
                    className="justify-center text-sm font-semibold text-white"
                    iconClassName="h-4 w-4 text-cyan"
                    showDemoLabel
                    demoClassName="bg-white/10 text-slate-300"
                  />
                  <button
                    type="button"
                    className="btn btn-primary w-full"
                    onClick={() => {
                      setOpen(false);
                      openSupport();
                    }}
                  >
                    Get Support
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
