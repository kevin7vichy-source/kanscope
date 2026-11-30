import { NextResponse, type NextRequest } from "next/server";

const FILE = /\.(?:ico|png|jpe?g|gif|svg|webp|woff2?|ttf|otf|txt|xml|map)$/i;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/") || pathname.startsWith("/media/")) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", "sc");
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/brand/") ||
    pathname === "/favicon.ico" ||
    pathname === "/favicon-32.png" ||
    pathname === "/apple-touch-icon.png" ||
    FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  if (pathname === "/zh-HK" || pathname.startsWith("/zh-HK/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/zh-HK/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const isPrefixed =
    pathname === "/sc" ||
    pathname.startsWith("/sc/") ||
    pathname === "/en" ||
    pathname.startsWith("/en/");

  if (isPrefixed) {
    const locale = pathname.startsWith("/en") ? "en" : "sc";
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", locale);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/zh-HK" : `/zh-HK${pathname}`;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", "zh-HK");
  return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
