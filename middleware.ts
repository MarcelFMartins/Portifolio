import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_KEY, detectLocale, isLocale, primaryFromAcceptLanguage } from "@/lib/i18n/config";

/**
 * Language routing:
 *  - "/"      → EN visitors (manual choice in the cookie, else browser language) go to /en;
 *               everyone else is served the PT page (internally /pt) at the root.
 *  - "/en/*"  → served as is.
 *  - "/pt/*"  → redirected to the root path (PT has no prefix).
 *  - others   → rendered under PT, so unknown paths get the PT 404 page.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  if (pathname === "/pt" || pathname.startsWith("/pt/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/") {
    const saved = request.cookies.get(LOCALE_KEY)?.value;
    const locale = isLocale(saved)
      ? saved
      : detectLocale(primaryFromAcceptLanguage(request.headers.get("accept-language")));
    if (locale === "en") {
      const url = request.nextUrl.clone();
      url.pathname = "/en";
      const res = NextResponse.redirect(url, 307);
      res.headers.set("Vary", "Accept-Language, Cookie");
      return res;
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = `/pt${pathname}`;
  url.search = search;
  const res = NextResponse.rewrite(url);
  if (pathname === "/") res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (PDF, images, robots.txt, sitemap.xml…).
  matcher: ["/((?!_next/|api/|.*\\.[\\w]+$).*)"],
};
