import type { Metadata } from "next";
import type { Lang } from "@/lib/site";
import { SITE_URL, AIRBNB_URL, BOOKING_URL, RATINGS } from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { Reveal } from "@/components/Reveal";
import { Img } from "@/components/Img";
import { BookingRequest } from "@/components/BookingRequest";

// RESERVATION — the money page. One job: turn intent into a WhatsApp message
// with dates + group size already written. Zero backend, zero storage. The
// "book direct" argument sits beside the form; the OTA links stay available
// for guests who prefer a platform (honest, and their reviews live there).
export async function generateMetadata({
  params,
}: {
  params: { lang: Lang };
}): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  return {
    title: t(copy.meta.reservationTitle, lang),
    description: t(copy.meta.reservationDescription, lang),
    alternates: { languages: { en: "/en/reservation", fr: "/fr/reservation" } },
    openGraph: {
      title: t(copy.meta.reservationTitle, lang),
      description: t(copy.meta.reservationDescription, lang),
      url: `${SITE_URL}/${lang}/reservation`,
      images: [{ url: "/img/logo/airbnb_003.webp" }],
    },
  };
}

export default function ReservationPage({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const r = copy.reservation;

  return (
    <>
      <section className="pt-32 sm:pt-40">
        <Reveal className="wrap max-w-3xl">
          <h1 data-reveal className="display-xl text-balance text-pine">
            {t(r.hero.title, lang)}
          </h1>
          <p data-reveal className="lede mt-6 text-pretty">
            {t(r.hero.lede, lang)}
          </p>
        </Reveal>
      </section>

      <section className="py-14 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* The form IS the page. */}
          <Reveal>
            <div data-reveal>
              <BookingRequest lang={lang} />
            </div>
            <p data-reveal className="mt-6 text-[0.95rem] leading-relaxed text-taupe">
              {t(r.trust, lang)}
            </p>
          </Reveal>

          {/* The direct-booking argument + honest OTA alternative. */}
          <div>
            <Reveal>
              <h2 data-reveal className="display-md text-pine">
                {t(r.why.title, lang)}
              </h2>
              <ul data-reveal className="mt-7 space-y-4">
                {r.why.items.map((item) => (
                  <li key={item.en} className="flex gap-3 text-[1rem] leading-relaxed text-ink/85">
                    <span aria-hidden className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    {t(item, lang)}
                  </li>
                ))}
              </ul>
              <div data-reveal className="mt-9 border-t border-line pt-7">
                <p className="text-[0.95rem] leading-relaxed text-taupe">{t(r.altOta, lang)}</p>
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
                  <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Airbnb · {lang === "fr" ? copy.proof.airbnb.score : copy.proof.airbnb.scoreEn} ({RATINGS.airbnb.count})
                  </a>
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Booking · {lang === "fr" ? copy.proof.booking.score : copy.proof.booking.scoreEn} ({RATINGS.booking.count})
                  </a>
                </p>
              </div>
            </Reveal>
            <Reveal className="mt-10 hidden lg:block">
              <div data-reveal className="media-round">
                <Img
                  src="/img/logo/airbnb_003.webp"
                  alt="The painted teal logo of Jennat El Mossafir on the riad's wall"
                  ratio="4/5"
                  sizes="40vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
