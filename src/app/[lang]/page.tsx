import Link from "next/link";
import type { Lang } from "@/lib/site";
import {
  localePath,
  whatsappReserveHref,
  AIRBNB_URL,
  BOOKING_URL,
  MAPS_LISTING,
  MAPS_DIRECTIONS,
  RATINGS,
} from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { HomeHero } from "@/components/HomeHero";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Img } from "@/components/Img";
import { WhatsAppIcon, ArrowRight, PinIcon, StarIcon } from "@/components/Icons";

// HOME — the 5-second pitch, then proof, then paths deeper. Section order is a
// conversion argument (each section has ONE job):
//   1 Hero          sell the concept: a whole riad + team (primary CTA above fold)
//   2 Proof strip   3 real scores before any scrolling doubt sets in
//   3 Concept       the differentiator: exclusivity + service (with hard facts)
//   4 House band    visual proof of authenticity -> /about
//   5 Rooms teaser  answer the group's #1 question -> /rooms
//   6 Table & care  justify riad over hotel -> /services
//   7 Reviews       let real guests close the argument
//   8 Location      the 9.8-rated asset + Directions tap
//   9 Final CTA     the close: WhatsApp with dates
export default function HomePage({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const h = copy.home;
  const prefill = t(copy.common.whatsappPrefill, lang);

  const proofs = [
    { score: lang === "fr" ? copy.proof.airbnb.score : copy.proof.airbnb.scoreEn, label: t(copy.proof.airbnb.label, lang), href: AIRBNB_URL, count: RATINGS.airbnb.count },
    { score: lang === "fr" ? copy.proof.booking.score : copy.proof.booking.scoreEn, label: t(copy.proof.booking.label, lang), href: BOOKING_URL, count: RATINGS.booking.count },
    { score: lang === "fr" ? copy.proof.google.score : copy.proof.google.scoreEn, label: t(copy.proof.google.label, lang), href: MAPS_LISTING, count: RATINGS.google.count },
  ];

  return (
    <>
      <HomeHero lang={lang} />

      {/* 2 — PROOF STRIP: real scores, linked to where they live. */}
      <section className="border-b border-line bg-oat/70">
        <Reveal className="wrap grid gap-6 py-8 sm:grid-cols-3 sm:py-10">
          {proofs.map((p) => (
            <a
              key={p.href}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              className="group flex items-baseline gap-3 sm:flex-col sm:gap-1"
            >
              <span className="flex items-center gap-2 font-display text-[2rem] leading-none text-pine">
                <StarIcon width={17} height={17} className="text-gold" />
                {p.score}
              </span>
              <span className="text-[0.9rem] text-taupe group-hover:text-ink">{p.label}</span>
            </a>
          ))}
        </Reveal>
      </section>

      {/* 3 — CONCEPT: the exclusivity differentiator, said once, said big. */}
      <section id="discover" className="py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <h2 data-reveal className="display-lg max-w-[24ch] text-balance text-pine">
              {t(h.concept.title, lang)}
            </h2>
            <p data-reveal className="lede mt-7 max-w-prose text-pretty">
              {t(h.concept.body, lang)}
            </p>
            <dl data-reveal className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 sm:grid-cols-4">
              {h.concept.facts.map((f) => (
                <div key={f.value}>
                  <dt className="sr-only">{t(f.label, lang)}</dt>
                  <dd className="font-display text-[2.1rem] leading-none text-teal">{f.value}</dd>
                  <dd className="mt-1.5 text-[0.88rem] leading-snug text-taupe">{t(f.label, lang)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="hidden lg:block">
            {/* The riad's real painted mark — identity proof, not decoration. */}
            <div data-reveal className="media-round shadow-lift">
              <Img
                src="/img/logo/airbnb_003.webp"
                alt="The painted teal calligraphy logo of Jennat El Mossafir on the riad's whitewashed wall"
                ratio="4/5"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 — THE HOUSE: authenticity you can see -> /about. */}
      <section className="relative overflow-hidden bg-pine-deep py-0">
        <div className="relative min-h-[70vh]">
          <Img
            src="/img/hero/airbnb_004.webp"
            alt="The main patio of the riad under its stone arch, in golden light"
            fill
            sizes="100vw"
          />
          <div className="absolute inset-0 veil-bottom" />
          <div className="absolute inset-x-0 bottom-0">
            <Reveal className="wrap pb-14 sm:pb-16">
              <h2 data-reveal className="display-lg max-w-xl text-balance text-cream">
                {t(h.maisonTeaser.title, lang)}
              </h2>
              <p data-reveal className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-cream/85">
                {t(h.maisonTeaser.body, lang)}
              </p>
              <div data-reveal className="mt-7">
                <Link href={localePath(lang, "/about")} className="btn-ondark">
                  {t(h.maisonTeaser.link, lang)}
                  <ArrowRight width={17} height={17} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5 — ROOMS: will the 12 of us sleep well? -> /rooms */}
      <section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead
            title={t(h.chambresTeaser.title, lang)}
            lede={t(h.chambresTeaser.body, lang)}
          />
          <Reveal className="mt-12 grid gap-5 sm:grid-cols-3">
            <div data-reveal className="media-round">
              <Img
                src="/img/rooms/airbnb_031.webp"
                alt="A bedroom with teal bedding and a white headboard"
                ratio="4/3"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
            </div>
            <div data-reveal className="media-round">
              <Img
                src="/img/baths/airbnb_034.webp"
                alt="A tadelakt bathtub in one of the two suites"
                ratio="4/3"
                position="center 40%"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
            </div>
            <div data-reveal className="media-round">
              <Img
                src="/img/rooms/booking_021.webp"
                alt="A bedroom with a carved wooden headboard"
                ratio="4/3"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
            </div>
          </Reveal>
          <Reveal className="mt-9">
            <Link data-reveal href={localePath(lang, "/rooms")} className="link-underline text-[1.02rem]">
              {t(copy.common.cta.seeRooms, lang)}
              <ArrowRight width={16} height={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6 — TABLE & CARE: the anti-hotel argument -> /services */}
      <section className="bg-oat/70 py-20 sm:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="order-2 grid grid-cols-2 gap-5 lg:order-1">
            <div data-reveal className="media-round mt-8">
              <Img
                src="/img/dining/airbnb_050.webp"
                alt="Breakfast tray with fresh orange juice served at the riad"
                ratio="3/4"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
            <div data-reveal className="media-round">
              <Img
                src="/img/terrace/airbnb_045.webp"
                alt="Candle-lit evening on the rooftop terrace"
                ratio="3/4"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHead
              title={t(h.servicesTeaser.title, lang)}
              lede={t(h.servicesTeaser.body, lang)}
            />
            <Reveal className="mt-8">
              <Link data-reveal href={localePath(lang, "/services")} className="link-underline text-[1.02rem]">
                {t(h.servicesTeaser.link, lang)}
                <ArrowRight width={16} height={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7 — REVIEWS: real guests close the argument (names + platforms). */}
      <section className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead title={t(h.reviews.title, lang)} />
          <Reveal className="mt-12 grid gap-6 md:grid-cols-3">
            {h.reviews.items.map((r) => (
              <figure key={r.name} data-reveal className="card-soft flex flex-col justify-between p-7">
                <blockquote className="font-display text-[1.22rem] leading-normal text-ink">
                  « {t(r.quote, lang)} »
                </blockquote>
                <figcaption className="mt-6 text-[0.9rem] text-taupe">
                  <span className="font-semibold text-ink">{r.name}</span> · {t(r.origin, lang)}
                </figcaption>
              </figure>
            ))}
          </Reveal>
          <Reveal className="mt-8">
            <p data-reveal className="text-[0.95rem] text-taupe">
              {t(h.reviews.outro, lang)}{" "}
              <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="link-underline">Airbnb</a>
              {" · "}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link-underline">Booking</a>
              {" · "}
              <a href={MAPS_LISTING} target="_blank" rel="noopener noreferrer" className="link-underline">Google</a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 8 — LOCATION: the 9.8-rated asset, with a Directions action. */}
      <section className="relative overflow-hidden">
        <div className="relative min-h-[56vh]">
          <Img
            src="/img/essaouira/airbnb_052.webp"
            alt="The Essaouira harbour and ramparts seen from the water"
            fill
            sizes="100vw"
            position="center 30%"
          />
          <div className="absolute inset-0 veil-bottom" />
          <div className="absolute inset-x-0 bottom-0">
            <Reveal className="wrap pb-14 sm:pb-16">
              <h2 data-reveal className="display-md max-w-xl text-balance text-cream">
                {t(h.location.title, lang)}
              </h2>
              <p data-reveal className="mt-4 max-w-lg text-[1.02rem] leading-relaxed text-cream/85">
                {t(h.location.body, lang)}
              </p>
              <div data-reveal className="mt-7">
                <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="btn-ondark">
                  <PinIcon width={17} height={17} />
                  {t(copy.common.cta.directions, lang)}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9 — FINAL CTA: the close. One action, zero friction. */}
      <section className="bg-pine-deep py-20 text-cream sm:py-24">
        <Reveal className="wrap max-w-3xl text-center sm:text-left md:mx-auto md:text-center">
          <h2 data-reveal className="display-lg text-balance">{t(h.finalCta.title, lang)}</h2>
          <p data-reveal className="lede mt-5 text-cream/75">{t(h.finalCta.body, lang)}</p>
          <div data-reveal className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappReserveHref(prefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <WhatsAppIcon width={18} height={18} />
              {t(copy.common.cta.reserveLong, lang)}
            </a>
            <Link href={localePath(lang, "/reservation")} className="btn-ondark">
              {t(copy.nav.reservation, lang)}
              <ArrowRight width={17} height={17} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
