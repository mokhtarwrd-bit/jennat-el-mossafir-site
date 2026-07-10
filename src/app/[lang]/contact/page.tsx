import type { Metadata } from "next";
import type { Lang } from "@/lib/site";
import {
  SITE_URL,
  ADDRESS,
  PHONE_DISPLAY,
  TEL_HREF,
  MAPS_DIRECTIONS,
  MAPS_LISTING,
  AIRBNB_URL,
  BOOKING_URL,
  whatsappReserveHref,
} from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Img } from "@/components/Img";
import { PhoneIcon, WhatsAppIcon, PinIcon } from "@/components/Icons";

// CONTACT — practical trust: address, direct phone/WhatsApp, check-in window,
// and the one thing medina first-timers worry about (how do I actually get
// there?), answered with the riad's real arrival ritual. Every element is a
// one-tap action.
export async function generateMetadata({
  params,
}: {
  params: { lang: Lang };
}): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  return {
    title: t(copy.meta.contactTitle, lang),
    description: t(copy.meta.contactDescription, lang),
    alternates: { languages: { en: "/en/contact", fr: "/fr/contact" } },
    openGraph: {
      title: t(copy.meta.contactTitle, lang),
      description: t(copy.meta.contactDescription, lang),
      url: `${SITE_URL}/${lang}/contact`,
      images: [{ url: "/img/essaouira/booking_059.webp" }],
    },
  };
}

export default function ContactPage({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const c = copy.contactPage;
  const prefill = t(copy.common.whatsappPrefill, lang);

  return (
    <>
      <section className="pt-32 sm:pt-40">
        <Reveal className="wrap max-w-3xl">
          <h1 data-reveal className="display-xl text-balance text-pine">
            {t(c.hero.title, lang)}
          </h1>
          <p data-reveal className="lede mt-6 text-pretty">
            {t(c.hero.lede, lang)}
          </p>
        </Reveal>
      </section>

      {/* Action cards — each one is a tap, not a paragraph. */}
      <section className="py-14 sm:py-20">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-3">
            <a
              data-reveal
              href={MAPS_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="card-soft group p-7 transition-shadow hover:shadow-lift"
            >
              <PinIcon width={22} height={22} className="text-teal" />
              <h2 className="mt-4 font-display text-[1.4rem] text-pine">{t(c.addressLabel, lang)}</h2>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-taupe">{ADDRESS}</p>
              <p className="link-underline mt-4 text-[0.92rem]">{t(copy.common.cta.directions, lang)}</p>
            </a>
            <a data-reveal href={TEL_HREF} className="card-soft group p-7 transition-shadow hover:shadow-lift">
              <PhoneIcon width={22} height={22} className="text-teal" />
              <h2 className="mt-4 font-display text-[1.4rem] text-pine">{t(c.phoneLabel, lang)}</h2>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-taupe">{PHONE_DISPLAY}</p>
              <p className="link-underline mt-4 text-[0.92rem]">{t(copy.common.cta.call, lang)}</p>
            </a>
            <a
              data-reveal
              href={whatsappReserveHref(prefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="card-soft group p-7 transition-shadow hover:shadow-lift"
            >
              <WhatsAppIcon width={22} height={22} className="text-teal" />
              <h2 className="mt-4 font-display text-[1.4rem] text-pine">{t(c.hoursLabel, lang)}</h2>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-taupe">{t(c.hoursValue, lang)}</p>
              <p className="link-underline mt-4 text-[0.92rem]">{t(copy.common.cta.whatsapp, lang)}</p>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Arrival ritual — Yassine meets you at the car park. */}
      <section className="bg-oat/70 py-16 sm:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <SectionHead title={t(c.arrival.title, lang)} lede={t(c.arrival.body, lang)} />
          <Reveal>
            <div data-reveal className="media-round">
              <Img
                src="/img/essaouira/airbnb_055.webp"
                alt="The walls of the Essaouira medina at night"
                ratio="4/3"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reviews live off-site — point at them honestly. */}
      <section className="py-16 sm:py-20">
        <Reveal className="wrap">
          <h2 data-reveal className="display-md text-pine">
            {t(c.otaTitle, lang)}
          </h2>
          <p data-reveal className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[1rem]">
            <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="link-underline">
              Airbnb · {lang === "fr" ? copy.proof.airbnb.score : copy.proof.airbnb.scoreEn}
            </a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link-underline">
              Booking.com · {lang === "fr" ? copy.proof.booking.score : copy.proof.booking.scoreEn}
            </a>
            <a href={MAPS_LISTING} target="_blank" rel="noopener noreferrer" className="link-underline">
              Google · {lang === "fr" ? copy.proof.google.score : copy.proof.google.scoreEn}
            </a>
          </p>
        </Reveal>
      </section>
    </>
  );
}
