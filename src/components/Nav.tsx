"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/site";
import { localePath, altLocalePath, whatsappReserveHref } from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { Wordmark } from "./Wordmark";
import { MenuIcon, CloseIcon, GlobeIcon, WhatsAppIcon } from "./Icons";

// Desktop drops "Home" (the wordmark serves); mobile keeps it. The Book CTA
// now routes to the reservation page, where the request builder composes a
// qualified WhatsApp message. Direct WhatsApp stays one tap away in the
// mobile action bar and on every page section.
const ROUTES = [
  { key: "about", path: "/about" },
  { key: "rooms", path: "/rooms" },
  { key: "services", path: "/services" },
  { key: "contact", path: "/contact" },
] as const;

const MOBILE_ROUTES = [{ key: "home", path: "/" } as const, ...ROUTES] as const;

export function Nav({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || `/${lang}`;
  const nav = copy.nav;
  const prefill = t(copy.common.whatsappPrefill, lang);

  // Solid bar only after leaving the hero (motivated: legibility over photo).
  useEffect(() => {
    const el = document.getElementById("nav-sentinel");
    if (!el) {
      setScrolled(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  const isActive = (path: string) => {
    const full = localePath(lang, path);
    return path === "/" ? pathname === full : pathname.startsWith(full);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "border-b border-line bg-cream/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-[4.4rem] items-center justify-between">
        <Wordmark lang={lang} tone={solid ? "ink" : "cream"} />

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {ROUTES.map((r) => (
            <Link
              key={r.key}
              href={localePath(lang, r.path)}
              className={`relative text-[0.92rem] font-medium transition-colors ${
                solid
                  ? isActive(r.path)
                    ? "text-teal"
                    : "text-ink/80 hover:text-teal"
                  : isActive(r.path)
                  ? "text-cream"
                  : "text-cream/85 hover:text-cream"
              }`}
            >
              {t(nav[r.key], lang)}
              {isActive(r.path) && (
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full ${
                    solid ? "bg-teal" : "bg-cream"
                  }`}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={altLocalePath(lang, pathname)}
            className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:inline-flex ${
              solid
                ? "border-ink/20 text-ink/75 hover:border-ink/45 hover:text-ink"
                : "border-cream/40 text-cream/90 hover:border-cream hover:text-cream"
            }`}
            aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
          >
            <GlobeIcon width={14} height={14} />
            {t(nav.langToggle, lang)}
          </Link>
          <Link
            href={localePath(lang, "/reservation")}
            className="btn-primary hidden px-5 py-2.5 text-[0.85rem] md:inline-flex"
          >
            {t(copy.common.cta.reserve, lang)}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden ${
              solid ? "border-ink/20 text-ink" : "border-cream/45 text-cream"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-cream md:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-3">
            {MOBILE_ROUTES.map((r) => (
              <Link
                key={r.key}
                href={localePath(lang, r.path)}
                onClick={() => setOpen(false)}
                className={`border-b border-line/70 py-3.5 font-display text-2xl ${
                  isActive(r.path) ? "text-teal" : "text-ink"
                }`}
              >
                {t(nav[r.key], lang)}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-4">
              <a
                href={whatsappReserveHref(prefill)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-primary flex-1"
              >
                <WhatsAppIcon width={18} height={18} />
                {t(copy.common.cta.reserveLong, lang)}
              </a>
              <Link
                href={altLocalePath(lang, pathname)}
                onClick={() => setOpen(false)}
                className="btn-ghost px-4"
                aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
              >
                <GlobeIcon width={16} height={16} />
                {t(nav.langToggle, lang)}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
