import { NextRequest, NextResponse } from "next/server";

const LOCALES = ["en", "fr"];
const DEFAULT_LOCALE = "en";

// Redirect any path missing a locale prefix to the default locale, so EN lives
// at /en and FR at /fr while "/" forwards to /en. One DRY route tree with a
// correct <html lang> per locale.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
