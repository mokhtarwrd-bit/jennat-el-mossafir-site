import type { Lang } from "@/lib/site";
import { TEL_HREF, WHATSAPP_HREF, MAPS_DIRECTIONS } from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { PhoneIcon, WhatsAppIcon, PinIcon } from "./Icons";

// Always-present conversion surface on mobile: Call / WhatsApp / Directions are
// one tap away from every page. Hidden on md+ where the nav Book CTA serves.
export function MobileActionBar({ lang }: { lang: Lang }) {
  const cta = copy.common.cta;
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-sand bg-cream/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href={TEL_HREF} className="flex flex-col items-center gap-1 py-2.5 text-ink active:bg-oat">
        <PhoneIcon />
        <span className="text-[0.7rem] font-semibold">{t(cta.call, lang)}</span>
      </a>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 border-x border-sand py-2.5 text-teal active:bg-oat"
      >
        <WhatsAppIcon />
        <span className="text-[0.7rem] font-semibold">{t(cta.whatsapp, lang)}</span>
      </a>
      <a
        href={MAPS_DIRECTIONS}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 py-2.5 text-ink active:bg-oat"
      >
        <PinIcon />
        <span className="text-[0.7rem] font-semibold">{t(cta.directions, lang)}</span>
      </a>
    </nav>
  );
}
