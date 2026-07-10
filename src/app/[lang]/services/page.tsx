import type { Metadata } from "next";
import Link from "next/link";
import type { Lang } from "@/lib/site";
import { localePath, SITE_URL } from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Img } from "@/components/Img";
import { ArrowRight } from "@/components/Icons";

// TABLE & WELLNESS — the anti-hotel argument: the staff cooks, cares and
// organises. Every service listed is real (Booking amenity list + Airbnb
// listing + guest reviews). Pricing honesty: included vs extra is stated
// plainly; no invented prices.
export async function generateMetadata({
  params,
}: {
  params: { lang: Lang };
}): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  return {
    title: t(copy.meta.servicesTitle, lang),
    description: t(copy.meta.servicesDescription, lang),
    alternates: { languages: { en: "/en/services", fr: "/fr/services" } },
    openGraph: {
      title: t(copy.meta.servicesTitle, lang),
      description: t(copy.meta.servicesDescription, lang),
      url: `${SITE_URL}/${lang}/services`,
      images: [{ url: "/img/dining/booking_055.webp" }],
    },
  };
}

export default function ServicesPage({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const s = copy.services;

  const rows = [
    {
      data: s.breakfast,
      img: "/img/dining/booking_055.webp",
      alt: { en: "The breakfast spread served at the riad", fr: "Le petit déjeuner servi au riad" },
    },
    {
      data: s.dinners,
      img: "/img/dining/airbnb_051.webp",
      alt: { en: "A table set with flowers for dinner in the patio", fr: "Une table fleurie dressée pour le dîner au patio" },
    },
    {
      data: s.wellness,
      img: "/img/baths/booking_029.webp",
      alt: { en: "The tadelakt bathtub, part of the riad's wellness spaces", fr: "La baignoire en tadelakt, au cœur des espaces bien-être du riad" },
    },
    {
      data: s.excursions,
      img: "/img/essaouira/airbnb_054.webp",
      alt: { en: "The blue boats of the Essaouira harbour", fr: "Les barques bleues du port d'Essaouira" },
    },
  ] as const;

  return (
    <>
      <section className="pt-32 sm:pt-40">
        <Reveal className="wrap max-w-3xl">
          <h1 data-reveal className="display-xl text-balance text-pine">
            {t(s.hero.title, lang)}
          </h1>
          <p data-reveal className="lede mt-6 text-pretty">
            {t(s.hero.lede, lang)}
          </p>
        </Reveal>
      </section>

      {/* Editorial rows — one real service per row, image as evidence. */}
      <section className="py-16 sm:py-24">
        <div className="wrap flex flex-col gap-16 sm:gap-24">
          {rows.map((row, i) => (
            <div
              key={row.img}
              className={`grid items-center gap-10 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <div data-reveal className="media-round shadow-lift">
                  <Img
                    src={row.img}
                    alt={t(row.alt, lang)}
                    ratio="4/3"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    priority={i === 0}
                  />
                </div>
              </Reveal>
              <SectionHead title={t(row.data.title, lang)} lede={t(row.data.body, lang)} />
            </div>
          ))}
        </div>
      </section>

      {/* Pricing honesty — what is included vs extra, no invented numbers. */}
      <section className="bg-oat/70 py-14 sm:py-16">
        <Reveal className="wrap-tight">
          <p data-reveal className="mx-auto max-w-2xl text-center text-[1.02rem] leading-relaxed text-ink/85">
            {t(s.pricingNote, lang)}
          </p>
        </Reveal>
      </section>

      {/* One real guest voice on exactly this subject. */}
      <section className="py-16 sm:py-24">
        <Reveal className="wrap max-w-3xl md:mx-auto md:text-center">
          <blockquote data-reveal className="display-md text-balance text-pine">
            « {t(s.quote.text, lang)} »
          </blockquote>
          <p data-reveal className="mt-6 text-[0.95rem] text-taupe">
            <span className="font-semibold text-ink">{s.quote.name}</span> · {t(s.quote.origin, lang)}
          </p>
          <div data-reveal className="mt-10 flex justify-center">
            <Link href={localePath(lang, "/reservation")} className="btn-primary">
              {t(copy.common.cta.reserve, lang)}
              <ArrowRight width={17} height={17} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
