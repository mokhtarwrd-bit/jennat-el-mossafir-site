import Link from "next/link";
import type { Lang } from "@/lib/site";
import {
  localePath,
  TEL_HREF,
  PHONE_DISPLAY,
  ADDRESS,
  AIRBNB_URL,
  BOOKING_URL,
  MAPS_LISTING,
  MAPS_DIRECTIONS,
  whatsappReserveHref,
} from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { Wordmark } from "./Wordmark";
import { WhatsAppIcon, PhoneIcon, PinIcon } from "./Icons";

const LINKS = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "rooms", path: "/rooms" },
  { key: "services", path: "/services" },
  { key: "reservation", path: "/reservation" },
  { key: "contact", path: "/contact" },
] as const;

// The review links are real conversion trust: the riad's reputation lives on
// Airbnb/Booking/Google, so we point straight at it instead of a dead
// Instagram (none verified for this house).
const REVIEW_LINKS = [
  { label: "Airbnb", href: AIRBNB_URL },
  { label: "Booking.com", href: BOOKING_URL },
  { label: "Google", href: MAPS_LISTING },
] as const;

export function Footer({ lang }: { lang: Lang }) {
  const f = copy.footer;
  const prefill = t(copy.common.whatsappPrefill, lang);
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-pine-deep text-cream">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div className="max-w-sm">
          <Wordmark lang={lang} tone="cream" />
          <p className="mt-5 text-[1.02rem] leading-relaxed text-cream/70">{t(f.tagline, lang)}</p>
          <a
            href={whatsappReserveHref(prefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-7"
          >
            <WhatsAppIcon width={18} height={18} />
            {t(copy.common.cta.reserve, lang)}
          </a>
        </div>

        <div>
          <h2 className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cream/55">
            {t(f.contactTitle, lang)}
          </h2>
          <ul className="mt-5 space-y-3.5 text-[0.98rem] text-cream/80">
            <li className="flex items-start gap-2.5">
              <PinIcon width={18} height={18} className="mt-0.5 shrink-0 text-cream/50" />
              <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                {ADDRESS}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <PhoneIcon width={18} height={18} className="shrink-0 text-cream/50" />
              <a href={TEL_HREF} className="hover:text-cream">{PHONE_DISPLAY}</a>
            </li>
          </ul>
          <h2 className="mt-8 text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cream/55">
            {t(copy.contactPage.otaTitle, lang)}
          </h2>
          <ul className="mt-4 space-y-2.5 text-[0.98rem]">
            {REVIEW_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-cream">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[0.72rem] font-semibold uppercase tracking-eyebrow text-cream/55">
            {t(f.exploreTitle, lang)}
          </h2>
          <ul className="mt-5 space-y-3 text-[0.98rem]">
            {LINKS.map((l) => (
              <li key={l.key}>
                <Link href={localePath(lang, l.path)} className="text-cream/80 hover:text-cream">
                  {t(copy.nav[l.key], lang)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/12">
        <div className="wrap flex flex-col gap-2 py-6 text-[0.82rem] text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Riad Jennat El Mossafir, Essaouira. {t(f.rights, lang)}</p>
          <p>{t(f.directNote, lang)}</p>
        </div>
      </div>
    </footer>
  );
}
