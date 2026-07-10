import type { Metadata } from "next";
import Link from "next/link";
import type { Lang } from "@/lib/site";
import { localePath, SITE_URL } from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Img } from "@/components/Img";
import { ArrowRight } from "@/components/Icons";

// THE HOUSE — removes doubt by walking the guest through the real spaces
// (patios, salon, terrace) and the real people who run them. Every photo is
// the riad's own. Ends on the booking path (every page has a job: this one
// converts hesitation into confidence).
export async function generateMetadata({
  params,
}: {
  params: { lang: Lang };
}): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  return {
    title: t(copy.meta.aboutTitle, lang),
    description: t(copy.meta.aboutDescription, lang),
    alternates: { languages: { en: "/en/about", fr: "/fr/about" } },
    openGraph: {
      title: t(copy.meta.aboutTitle, lang),
      description: t(copy.meta.aboutDescription, lang),
      url: `${SITE_URL}/${lang}/about`,
      images: [{ url: "/img/hero/booking_004.webp" }],
    },
  };
}

export default function AboutPage({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const a = copy.about;

  return (
    <>
      {/* Page intro — h1 + lede only. */}
      <section className="pt-32 sm:pt-40">
        <Reveal className="wrap max-w-3xl">
          <h1 data-reveal className="display-xl text-balance text-pine">
            {t(a.hero.title, lang)}
          </h1>
          <p data-reveal className="lede mt-6 text-pretty">
            {t(a.hero.lede, lang)}
          </p>
        </Reveal>
      </section>

      {/* Patios — the heart of the house, shown big. */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div data-reveal className="media-round shadow-lift">
              <Img
                src="/img/hero/booking_004.webp"
                alt="The main patio: whitewashed walls, stone arch and green fretwork screens"
                ratio="16/10"
                sizes="(min-width: 1024px) 60vw, 100vw"
                priority
              />
            </div>
          </Reveal>
          <SectionHead
            title={t(a.patios.title, lang)}
            lede={t(a.patios.body, lang)}
          />
        </div>
        <div className="wrap mt-5 grid gap-5 sm:grid-cols-3">
          <Reveal className="contents">
            <div data-reveal className="media-round">
              <Img src="/img/patios/airbnb_005.webp" alt="Patio dining corner with lanterns and red chairs" ratio="4/3" sizes="(min-width: 640px) 33vw, 100vw" />
            </div>
            <div data-reveal className="media-round">
              <Img src="/img/patios/booking_014.webp" alt="Tables set between the patio columns" ratio="4/3" sizes="(min-width: 640px) 33vw, 100vw" />
            </div>
            <div data-reveal className="media-round">
              <Img src="/img/patios/airbnb_008.webp" alt="Looking up through the patio to the open sky" ratio="4/3" position="center 70%" sizes="(min-width: 640px) 33vw, 100vw" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Salon — gather or retreat. */}
      <section className="bg-oat/70 py-16 sm:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <SectionHead
            title={t(a.salon.title, lang)}
            lede={t(a.salon.body, lang)}
          />
          <Reveal className="grid grid-cols-2 gap-5">
            <div data-reveal className="media-round mt-6">
              <Img src="/img/salon/booking_013.webp" alt="Low seating and leather poufs in the salon" ratio="3/4" sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
            <div data-reveal className="media-round">
              <Img src="/img/salon/booking_026.webp" alt="A quiet reading corner with yellow and teal armchairs" ratio="3/4" sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Terrace — the money view, full-bleed. */}
      <section className="relative overflow-hidden">
        <div className="relative min-h-[64vh]">
          <Img
            src="/img/terrace/booking_001.webp"
            alt="The white rooftop terrace with loungers, over the Essaouira rooftops"
            fill
            sizes="100vw"
          />
          <div className="absolute inset-0 veil-bottom" />
          <div className="absolute inset-x-0 bottom-0">
            <Reveal className="wrap pb-14 sm:pb-16">
              <h2 data-reveal className="display-lg max-w-xl text-balance text-cream">
                {t(a.terrasse.title, lang)}
              </h2>
              <p data-reveal className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-cream/85">
                {t(a.terrasse.body, lang)}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The team — the riad's strongest review theme, made visible. */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="order-2 lg:order-1">
            <div data-reveal className="media-round">
              <Img
                src="/img/dining/airbnb_053.webp"
                alt="Mint tea served in the riad"
                ratio="4/5"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHead
              title={t(a.equipe.title, lang)}
              lede={t(a.equipe.body, lang)}
            />
            <Reveal>
              <p data-reveal className="mt-6 max-w-prose text-[0.98rem] leading-relaxed text-taupe">
                {t(a.equipe.hosts, lang)}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Practical facts — the boring answers that unblock a booking. */}
      <section className="bg-oat/70 py-16 sm:py-24">
        <div className="wrap">
          <SectionHead title={t(a.practical.title, lang)} />
          <Reveal className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {a.practical.items.map((item) => (
              <p key={item.en} data-reveal className="border-b border-line pb-4 text-[1rem] text-ink/85">
                {t(item, lang)}
              </p>
            ))}
          </Reveal>
          <Reveal className="mt-12">
            <Link data-reveal href={localePath(lang, "/reservation")} className="btn-primary">
              {t(copy.common.cta.reserve, lang)}
              <ArrowRight width={17} height={17} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
