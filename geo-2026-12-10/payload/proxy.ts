import { type NextRequest, NextResponse } from "next/server";
import {locales,localizedHref,pageKeyFromRoute,publishedLocalesForPage,type Locale} from './app/localized-routes';
import { retiredLegacyPaths } from "./legacy-url-map";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (retiredLegacyPaths.has(normalizedPath)) {
    return new NextResponse(
      '<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>İçerik kaldırıldı | Zenith Porcelain</title><body style="font-family:Arial,sans-serif;max-width:680px;margin:12vh auto;padding:24px;line-height:1.7"><h1>Bu eski içerik kalıcı olarak kaldırıldı.</h1><p>Eski web sitesinin örnek içeriği artık yayında değildir.</p><p>This legacy sample content has been permanently removed.</p><p><a href="/bilgi-merkezi">Güncel bilgi merkezi</a> · <a href="/en/bilgi-merkezi">English knowledge centre</a></p></body></html>',
      { status: 410, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=3600" } },
    );
  }
  const directRedirects: Record<string, string> = {
    "/about": "/hakkimizda",
    "/services": "/cozumler",
    "/contact": "/iletisim",
  };
  const parts=normalizedPath.split('/').filter(Boolean);
  const locale=parts[0] as Locale;
  const pageKey=locales.includes(locale)?pageKeyFromRoute(locale,parts.slice(1).join('/')):undefined;
  const localizedDestination=pageKey!==undefined&&publishedLocalesForPage(pageKey).includes(locale)?localizedHref(locale,pageKey):undefined;
  const destination = directRedirects[normalizedPath] ?? localizedDestination ?? normalizedPath;

  if (destination !== pathname) {
    // NextURL klonu gelen isteğin `trailingSlash` durumunu koruyup
    // `/hakkimizda` atamasını tekrar `/hakkimizda/` biçimine çevirebilir.
    // Yerleşik URL nesnesi hedefi aynen seri hale getirir.
    const url = new URL(request.url);
    url.pathname = destination;
    return NextResponse.redirect(url, 308);
  }

  if (/^\/(images|fonts|media|pagefind|downloads|videos)\//.test(pathname)) return NextResponse.next();

  const requestHeaders = new Headers(request.headers);
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const dev = process.env.NODE_ENV === 'development';
  const csp = [
    "default-src 'self'", `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' 'wasm-unsafe-eval' https://www.googletagmanager.com${dev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'", "font-src 'self' data:",
    "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
    `connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com${dev ? ' ws://localhost:* ws://127.0.0.1:*' : ''}`,
    "media-src 'self' blob:", "worker-src 'self' blob:", "object-src 'none'", "frame-src 'none'", "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'",
    ...(!dev ? ['upgrade-insecure-requests'] : []),
  ].join('; ');
  requestHeaders.set('x-zenith-pathname', pathname);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.svg).*)"],
};
