import type { Metadata } from "next";
import { EB_Garamond, Karla } from "next/font/google";
import "../globals.css";
import type { Lang } from "@/lib/site";
import { SITE_URL } from "@/lib/site";
import { copy, t } from "@/lib/copy";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-karla",
  display: "swap",
});

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }];
}

export async function generateMetadata({
  params,
}: {
  params: { lang: Lang };
}): Promise<Metadata> {
  const lang = params.lang === "fr" ? "fr" : "en";
  const title = t(copy.meta.homeTitle, lang);
  const description = t(copy.meta.homeDescription, lang);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    icons: { icon: "/icon.svg" },
    openGraph: {
      title,
      description,
      url: SITE_URL,
      siteName: "Riad Jennat El Mossafir",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [{ url: "/img/hero/airbnb_002.webp", width: 1600, height: 1024 }],
    },
    alternates: {
      languages: { en: "/en", fr: "/fr" },
    },
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Lang };
}) {
  const lang = params.lang === "fr" ? "fr" : "en";
  return (
    <html lang={lang} className={`${garamond.variable} ${karla.variable}`}>
      <body className="min-h-[100dvh] bg-cream text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-cream"
        >
          {lang === "fr" ? "Aller au contenu" : "Skip to content"}
        </a>
        <Nav lang={lang} />
        <main id="main" className="pb-24 md:pb-0">
          {children}
        </main>
        <Footer lang={lang} />
        <MobileActionBar lang={lang} />
      </body>
    </html>
  );
}
