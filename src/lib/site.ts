// Central site constants + conversion links. Single source so every CTA points
// to the same real number / listing (one intent, one target). Facts trace to
// the Riad Jennat El Mossafir Google Maps listing + its Booking.com and Airbnb
// pages (captured 2026-07-08).

export type Lang = "en" | "fr";
export const LANGS: Lang[] = ["en", "fr"];

export const SITE_URL = "https://jennat-el-mossafir-site.vercel.app";

// The number published on the riad's Google listing (a French mobile — the
// hosts are French; to be confirmed as the WhatsApp booking line at handover).
export const PHONE_DISPLAY = "+33 6 77 24 47 96";
export const PHONE_E164 = "+33677244796";
export const WHATSAPP_NUMBER = "33677244796";

export const TEL_HREF = `tel:${PHONE_E164}`;
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}`;
// No public email captured for the riad yet — placeholder until the client
// confirms one. Email fallbacks are hidden while this is empty.
export const EMAIL = "";

export const ADDRESS = "27bis Rue Laghrissi, 44000 Essaouira, Maroc";
export const GEO = { lat: 31.5142335, lng: -9.766349 };
export const MAPS_CID = "10208681131742274314";
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${GEO.lat},${GEO.lng}`;
export const MAPS_LISTING = `https://www.google.com/maps?cid=${MAPS_CID}`;

// The riad's live OTA listings — linked as review proof (the reviews live there).
export const AIRBNB_URL = "https://www.airbnb.fr/rooms/18351141";
export const BOOKING_URL = "https://www.booking.com/hotel/ma/riad-jennat-el-mossafir-essaouira.html";

// Prefilled WhatsApp "book direct" message.
export function whatsappReserveHref(prefill: string): string {
  return `${WHATSAPP_HREF}?text=${encodeURIComponent(prefill)}`;
}

// Real, earned reputation (honest — surfaced, never invented). Observed 2026-07-08.
export const RATINGS = {
  airbnb: { score: "4.96", count: 158 },
  booking: { score: "9.4", count: 63 },
  google: { score: "4.8", count: 29 },
};

// Build a locale-prefixed route. Both locales are prefixed (/en, /fr).
export function localePath(lang: Lang, path: string): string {
  const clean = path === "/" ? "" : path;
  return `/${lang}${clean}`;
}

// Swap the leading locale segment of the current pathname to the other locale.
export function altLocalePath(current: Lang, pathname: string): string {
  const other: Lang = current === "fr" ? "en" : "fr";
  if (/^\/(en|fr)(\/|$)/.test(pathname)) {
    return pathname.replace(/^\/(en|fr)/, `/${other}`);
  }
  return `/${other}`;
}
