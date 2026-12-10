'use client';

import { createGa4, type PageContext } from './ga4';
export { type LeadEvent, type DownloadEvent, type Params } from './ga4';
export const CONSENT_KEY = 'zenith-analytics-consent-v1';
export const MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_ID || '';
let instance: ReturnType<typeof createGa4> | null = null;

export function pageContext(path: string): PageContext {
  const first = path.split('/')[1];
  const language = ['en', 'ar', 'de', 'es', 'it'].includes(first) ? first : 'tr';
  const type = /^\/(en|ar|de|es|it)?\/?$/.test(path) ? 'home'
    : /\/urunler\/|\/products\//.test(path) ? 'product'
    : /\/koleksiyonlar|\/collections|\/markalar|\/brands/.test(path) ? 'category'
    : /\/bilgi-merkezi|\/knowledge-centre|\/guides|\/resources/.test(path) ? 'resource'
    : /\/cozumler|\/solutions/.test(path) ? 'solution'
    : /\/talep|\/enquiry|\/teklif|\/quote|\/numune|\/sample|\/bayi|\/dealer|\/iletisim|\/contact/.test(path) ? 'form'
    : 'corporate';
  return { path, type, language };
}

export function getAnalytics() {
  if (typeof window === 'undefined' || !/^G-[A-Z0-9]+$/.test(MEASUREMENT_ID)) return null;
  if (!['zenithporcelain.com','www.zenithporcelain.com'].includes(location.hostname)
    && process.env.NEXT_PUBLIC_GA4_DEBUG !== 'true') return null;
  instance ??= createGa4({
    measurementId: MEASUREMENT_ID,
    nonce: document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce,
    debug: process.env.NEXT_PUBLIC_GA4_DEBUG === 'true',
    initialPage: pageContext(location.pathname),
  });
  return instance;
}

export const readConsent = () => getAnalytics()?.getConsent() ?? null;
export const saveConsent = (value: 'accepted' | 'rejected') => getAnalytics()?.setConsent(value);
export const enableAnalytics = () => getAnalytics()?.page(pageContext(location.pathname));
export const trackPage = (pathname: string) => getAnalytics()?.page(pageContext(pathname));
export function trackEvent(name: string, parameters: Record<string, string> = {}, callback?: () => void) {
  const analytics = getAnalytics();
  if (!analytics) { callback?.(); return; }
  return analytics.legacy(name, parameters, callback);
}
