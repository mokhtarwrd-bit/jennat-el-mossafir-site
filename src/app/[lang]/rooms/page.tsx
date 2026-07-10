import type { Metadata } from "next";
import Link from "next/link";
import type { Lang } from "@/lib/site";
import { localePath, SITE_URL } from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { ROOMS } from "@/lib/rooms";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Img } from "@/components/Img";
import { ArrowRight } from "@/components/Icons";

// THE ROOMS — answers the group's #1 question: will the 12 of us sleep well?
// The roster (names + bed sizes) is the riad's own published data. HONESTY:
// photos are shown as an unmapped gallery — the captured galleries never label
// which bedroom is which, and we do not invent that mapping.
export async function generateMetadata({
  params,
}: {
  params: { lang: Lang };
}): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  return {
    title: t(copy.meta.roomsTitle, lang),
    description: t(copy.meta.roomsDescription, lang),
    alternates: { languages: { en: "/en/rooms", fr: "/fr/rooms" } },
    openGraph: {
      title: t(copy.meta.roomsTitle, lang),
      description: t(copy.meta.roomsDescription, lang),
      url: `${SITE_URL}/${lang}/rooms`,
      images: [{ url: "/img/rooms/airbnb_031.webp" }],
    },
  };
}

// Bedroom + bathroom photos from the riad's own galleries (deliberately not
// attributed to numbered rooms — see honesty note above).
const GALLERY = [
  { src: "/img/rooms/airbnb_031.webp", alt: { en: "Bedroom with teal bedding and a white headboard", fr: "Chambre à la literie turquoise et tête de lit blanche" } },
  { src: "/img/rooms/booking_021.webp", alt: { en: "Bedroom with a carved wooden headboard", fr: "Chambre avec tête de lit en bois sculpté" } },
  { src: "/img/rooms/airbnb_037.webp", alt: { en: "Bedroom with a cream upholstered headboard", fr: "Chambre avec tête de lit capitonnée crème" } },
  { src: "/img/rooms/booking_024.webp", alt: { en: "Bedroom with patterned teal bedding", fr: "Chambre à la literie turquoise à motifs" } },
  { src: "/img/rooms/booking_044.webp", alt: { en: "Bedroom with warm red accents", fr: "Chambre aux accents rouges chauds" } },
  { src: "/img/rooms/airbnb_030.webp", alt: { en: "Bedroom opening onto the patio gallery", fr: "Chambre ouvrant sur la galerie du patio" } },
  { src: "/img/rooms/booking_035.webp", alt: { en: "Bedroom with Moroccan textiles", fr: "Chambre aux textiles marocains" } },
  { src: "/img/rooms/booking_032.webp", alt: { en: "Bedroom detail with a woven basket", fr: "Détail de chambre avec panier tressé" } },
] as const;

export default function RoomsPage({ params }: { params: { lang: Lang } }) {
  const lang = params.lang === "fr" ? "fr" : "en";
  const r = copy.roomsPage;

  return (
    <>
      {/* Intro — the sleeping-capacity facts, upfront. */}
      <section className="pt-32 sm:pt-40">
        <Reveal className="wrap max-w-3xl">
          <h1 data-reveal className="display-xl text-balance text-pine">
            {t(r.hero.title, lang)}
          </h1>
          <p data-reveal className="lede mt-6 text-pretty">
            {t(r.hero.lede, lang)}
          </p>
          <p data-reveal className="mt-6 max-w-prose text-[0.98rem] leading-relaxed text-taupe">
            {t(r.note, lang)}
          </p>
        </Reveal>
      </section>

      {/* Roster — the riad's own published bed plan (Booking room table). */}
      <section className="py-14 sm:py-20">
        <div className="wrap">
          <Reveal className="grid gap-x-10 sm:grid-cols-2">
            {ROOMS.map((room) => (
              <div
                key={room.id}
                data-reveal
                className="flex items-baseline justify-between gap-6 border-b border-line py-5"
              >
                <span className="font-display text-[1.45rem] text-pine">{t(room.name, lang)}</span>
                <span className="text-[0.95rem] text-taupe">{t(room.bed, lang)}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Gallery — inside the rooms, without invented room labels. */}
      <section className="bg-oat/70 py-16 sm:py-24">
        <div className="wrap">
          <SectionHead title={t(r.galleryTitle, lang)} lede={t(r.galleryNote, lang)} />
          <Reveal className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {GALLERY.map((g) => (
              <div key={g.src} data-reveal className="media-round">
                <Img src={g.src} alt={t(g.alt, lang)} ratio="4/3" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Bathrooms — tadelakt proof (bathtub suites are a real differentiator). */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <SectionHead title={t(r.baths.title, lang)} lede={t(r.baths.body, lang)} />
          <Reveal className="grid grid-cols-2 gap-5">
            <div data-reveal className="media-round mt-6">
              <Img
                src="/img/baths/airbnb_034.webp"
                alt="A tadelakt bathtub in one of the two suites"
                ratio="3/4"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
            <div data-reveal className="media-round">
              <Img
                src="/img/baths/booking_038.webp"
                alt="A walk-in tadelakt shower"
                ratio="3/4"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Conversion close — a helpful ask, not a hard sell. */}
      <section className="bg-pine-deep py-16 text-cream sm:py-20">
        <Reveal className="wrap max-w-3xl md:mx-auto md:text-center">
          <p data-reveal className="display-md text-balance">{t(r.cta, lang)}</p>
          <div data-reveal className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
