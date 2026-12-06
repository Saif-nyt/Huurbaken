import { NextResponse } from "next/server";
import {
  defaultLocale,
  hasLocale,
  localeCookieName,
} from "@/i18n/config";

/**
 * Locale routing:
 * - /nl/... and /en/... pass through and remember the choice in a cookie.
 * - everything else is redirected to the remembered (or default) locale.
 * Admin, API and static asset paths are excluded via the matcher below.
 */
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (firstSegment === "de") {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname.slice(3)}`;
    const response = NextResponse.redirect(url);
    response.cookies.set(localeCookieName, defaultLocale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  if (hasLocale(firstSegment)) {
    const response = NextResponse.next();
    if (request.cookies.get(localeCookieName)?.value !== firstSegment) {
      response.cookies.set(localeCookieName, firstSegment, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  const remembered = request.cookies.get(localeCookieName)?.value;
  const locale = hasLocale(remembered) ? remembered : defaultLocale;
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|admin|_next|images|brand|.*\\..*).*)"],
};