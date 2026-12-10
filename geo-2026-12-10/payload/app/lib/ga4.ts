export type Consent = 'accepted' | 'rejected';
export type LeadEvent = 'teklif_gonder' | 'numune_talebi' | 'bayi_basvuru';
export type DownloadEvent = 'teknik_foy_indir' | 'cad_indir';
export type Params = Record<string, unknown>;
export type PageContext = { path: string; type: string; language: string };
type Ack = { ok: boolean; requestId?: string };

const TTL = 180 * 86400_000;
const KEY = 'zenith-analytics-consent-v1';
const PENDING = 'zenith-ga4-language-v1';
const SENT = 'zenith-ga4-leads-v1';
const DENIED = {
  analytics_storage: 'denied', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied',
};
const FIELDS: Record<string, string[]> = {
  teklif_gonder: ['form_id', 'product_id', 'application_type', 'cta_location'],
  numune_talebi: ['form_id', 'product_id', 'sample_count', 'cta_location'],
  bayi_basvuru: ['form_id', 'business_type', 'market_country', 'cta_location'],
  teknik_foy_indir: ['document_id', 'product_id', 'file_extension', 'document_language', 'cta_location'],
  cad_indir: ['document_id', 'product_id', 'file_extension', 'document_version', 'cta_location'],
  dil_degistir: ['from_language', 'to_language', 'source_path', 'destination_path', 'switch_location'],
  page_view: [],
  whatsapp_talep_baslat: ['form_id','cta_location'],
  whatsapp_click: ['interaction_source'], phone_click: ['interaction_source'],
  email_click: ['interaction_source'], project_cta_click: ['interaction_source'],
  location_map_click: ['interaction_source'], project_form_start: [],
  project_form_submit: ['channel'], export_enquiry_whatsapp_open: ['channel', 'interaction_source'],
};
const LANGUAGES = new Set(['tr', 'en', 'ar', 'de', 'es', 'it']);
const token = (value: unknown) => typeof value === 'string'
  && /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,79}$/.test(value) ? value : undefined;

// Yalnızca CMS'nin kamusal rota şablonlarını gönderin; kişisel URL parçalarını kullanmayın.
function cleanPath(value: string): string {
  const url = new URL(value, location.origin);
  if (url.origin !== location.origin || /@|%40/i.test(url.pathname)) return '/';
  return url.pathname;
}

// Preserve acquisition context without transmitting referring paths or URL parameters.
function acquisitionContext() {
  let referrer = '';
  try {
    const url = new URL(document.referrer);
    if (['https:', 'http:'].includes(url.protocol) && url.origin !== location.origin) referrer = `${url.origin}/`;
  } catch { /* Direct visits have no external referrer. */ }
  const query = new URLSearchParams(location.search);
  const source = (query.get('utm_source') || '').toLowerCase();
  const medium = (query.get('utm_medium') || '').toLowerCase();
  const aiSources = new Set(['chatgpt.com','chatgpt','perplexity.ai','perplexity','claude.ai','claude','copilot.microsoft.com','copilot','gemini.google.com','gemini']);
  const knownSources = new Set([...aiSources, 'google','bing','instagram','ig','facebook','linkedin','youtube','yandex']);
  const knownMedia = new Set(['referral','organic','social','cpc','email','paid_social','display']);
  return {
    page_referrer: referrer,
    ...(knownSources.has(source) ? {campaign_source:source,
      ...(knownMedia.has(medium) ? {campaign_medium:medium} : aiSources.has(source) ? {campaign_medium:'referral'} : {}),
    } : {}),
  };
}

export function createGa4(options: { measurementId: string; debug?: boolean; nonce?: string; initialPage?: PageContext }) {
  const id = options.measurementId;
  const acquisition = acquisitionContext();
  if (!/^G-[A-Z0-9]+$/.test(id)) throw new Error('Geçerli GA4 measurement ID gerekli.');
  const win = window as unknown as Record<string, any>;
  if (win.gtag || document.querySelector('script[src*="googletagmanager.com"]')) {
    throw new Error('Eski GA/GTM yükleyicisini kaldırın; tek ölçüm sahibi kullanılmalı.');
  }
  let choice: Consent | null = null;
  let expires = 0;
  let enabled = false;
  let context: PageContext = {
    path: cleanPath(options.initialPage?.path || location.href),
    type: token(options.initialPage?.type) || 'other',
    language: LANGUAGES.has(options.initialPage?.language || '') ? options.initialPage!.language : 'tr',
  };
  let lastPage = '';
  let script: HTMLScriptElement | null = null;
  let generation = 0;
  let expiryTimer: ReturnType<typeof setTimeout> | undefined;
  const recorded = new Set<string>();
  const inFlight = new Set<string>();
  win.dataLayer = [];
  win.gtag = function () { win.dataLayer.push(arguments); };
  const gtag = (...args: unknown[]) => win.gtag(...args);
  win[`ga-disable-${id}`] = true;
  gtag('consent', 'default', DENIED);

  function readSaved() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      const age = Date.now() - saved?.time;
      if (Number.isFinite(age) && age >= 0 && age < TTL
        && ['accepted', 'rejected'].includes(saved.choice)) {
        choice = saved.choice; expires = saved.time + TTL; return;
      }
    } catch { /* Depolama kapalıysa varsayılan ret. */ }
    choice = null; expires = 0;
  }
  readSaved();

  function armExpiry() {
    clearTimeout(expiryTimer);
    if (choice !== 'accepted') return;
    expiryTimer = setTimeout(() => {
      if (Date.now() >= expires) {
        choice = null; stop();
        window.dispatchEvent(new Event('zenith:consent-change'));
      } else armExpiry();
    }, Math.min(Math.max(expires - Date.now(), 0), 2147483647));
  }

  function clearCookies() {
    const domains = ['', location.hostname];
    const labels = location.hostname.split('.');
    for (let i = 0; i < labels.length - 1; i++) domains.push('.' + labels.slice(i).join('.'));
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.trim().split('=')[0];
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of new Set(domains)) {
        document.cookie = `${name}=; Max-Age=0; Path=/;${domain ? ` Domain=${domain};` : ''} SameSite=Lax`;
      }
    }
  }

  function stop() {
    const wasEnabled = enabled;
    clearTimeout(expiryTimer);
    generation++; enabled = false;
    win[`ga-disable-${id}`] = true;
    // Consent güncellemesi mevcut belge üzerinde yapılır; yeni etiket yüklenmez.
    gtag('consent', 'update', DENIED);
    clearCookies();
    recorded.clear(); inFlight.clear();
    try { sessionStorage.removeItem(PENDING); sessionStorage.removeItem(SENT); } catch {}
    script?.remove();
    // Çalışmış üçüncü taraf kodunu bellekten çıkarmak için belge yenilenir.
    if (wasEnabled) location.reload();
  }

  function allowed() {
    if (choice !== 'accepted') return false;
    if (Date.now() >= expires) { choice = null; stop(); return false; }
    return true;
  }

  function start() {
    if (!allowed() || enabled) return;
    enabled = true;
    armExpiry();
    win[`ga-disable-${id}`] = false;
    gtag('consent', 'update', { ...DENIED, analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', id, {
      send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none', cookie_path: '/',
      cookie_expires: TTL / 1000, cookie_update: false,
      page_location: location.origin + context.path,
      ...acquisition, page_title: 'Zenith Porcelain',
      ...(options.debug ? { debug_mode: true } : {}),
    });
    script = document.createElement('script');
    script.id = 'zenith-ga4'; script.async = true;
    script.referrerPolicy = 'no-referrer';
    if (options.nonce) script.nonce = options.nonce;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(script);
  }

  function sanitized(name: string, input: Params) {
    const result: Record<string, string | number> = {};
    for (const key of FIELDS[name] || []) {
      const value = input[key];
      if (key === 'sample_count') {
        if (Number.isInteger(value) && Number(value) > 0 && Number(value) <= 1000) result[key] = Number(value);
      } else if (key.endsWith('_path') && typeof value === 'string') result[key] = cleanPath(value);
      else if (token(value)) result[key] = String(value);
    }
    return result;
  }

  function send(name: string, params: Params = {}, callback?: () => void) {
    if (!Object.hasOwn(FIELDS, name) || !allowed() || !enabled) { callback?.(); return false; }
    let called = false;
    const done = () => { if (!called) { called = true; callback?.(); } };
    if (callback) setTimeout(done, 700);
    gtag('event', name, {
      ...sanitized(name, params), send_to: id,
      page_path: context.path, page_type: context.type, site_language: context.language,
      page_location: location.origin + context.path, ...acquisition, page_title: 'Zenith Porcelain',
      ...(options.debug ? { debug_mode: true } : {}),
      ...(callback ? { event_callback: done, event_timeout: 700 } : {}),
    });
    return true;
  }

  function page(next: PageContext) {
    context = {
      path: cleanPath(next.path), type: token(next.type) || 'other',
      language: LANGUAGES.has(next.language) ? next.language : 'tr',
    };
    start();
    if (!allowed() || !enabled) return;
    gtag('set', { page_location: location.origin + context.path, page_referrer: acquisition.page_referrer, page_title: 'Zenith Porcelain' });
    const key = context.path + ':' + context.language;
    if (key !== lastPage && send('page_view')) lastPage = key;
    completeLanguage();
  }

  function setConsent(value: Consent) {
    if (!['accepted', 'rejected'].includes(value)) return;
    choice = value; expires = Date.now() + TTL;
    try { localStorage.setItem(KEY, JSON.stringify({ choice, time: Date.now() })); } catch {}
    if (value === 'accepted') page(context); else stop();
    window.dispatchEvent(new Event('zenith:consent-change'));
  }

  async function storedLead(name: LeadEvent, response: { ok: boolean }, data: Ack, params: Params) {
    if (!allowed() || !enabled || !['teklif_gonder', 'numune_talebi', 'bayi_basvuru'].includes(name)
      || !token(params.form_id) || !response.ok || data?.ok !== true
      || typeof data.requestId !== 'string' || !data.requestId.trim()) return false;
    const captured = generation;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(name + ':' + data.requestId));
    const key = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    if (captured !== generation || !allowed() || inFlight.has(key) || recorded.has(key)) return false;
    inFlight.add(key);
    try {
      let saved: string[] = [];
      try {
        const value = JSON.parse(sessionStorage.getItem(SENT) || '[]');
        if (Array.isArray(value)) saved = value.filter(v => typeof v === 'string');
      } catch {}
      if (saved.includes(key)) { recorded.add(key); return false; }
      if (!send(name, params)) return false;
      recorded.add(key);
      try { sessionStorage.setItem(SENT, JSON.stringify([...saved, key])); } catch {}
      return true;
    } finally { inFlight.delete(key); }
  }

  function download(name: DownloadEvent, params: Params) {
    if (!['teknik_foy_indir', 'cad_indir'].includes(name) || !token(params.document_id)) return false;
    return send(name, params);
  }

  function rememberLanguage(target: string, to: string, place = 'header') {
    if (!allowed() || !LANGUAGES.has(to) || to === context.language) return;
    const url = new URL(target, location.origin);
    if (url.origin !== location.origin) return;
    try {
      sessionStorage.setItem(PENDING, JSON.stringify({
        from_language: context.language, to_language: to,
        source_path: context.path, destination_path: cleanPath(target),
        switch_location: token(place) || 'header', time: Date.now(),
      }));
    } catch {}
  }

  function completeLanguage() {
    if (!allowed() || !enabled) return;
    try {
      const pending = JSON.parse(sessionStorage.getItem(PENDING) || 'null');
      if (!pending) return;
      const age = Date.now() - pending.time;
      if (!Number.isFinite(age) || age < 0 || age > 120_000) { sessionStorage.removeItem(PENDING); return; }
      if (context.path !== pending.source_path && context.path !== pending.destination_path) {
        sessionStorage.removeItem(PENDING); return;
      }
      const content = document.querySelector('main[data-analytics-page="ready"]');
      if (pending.destination_path !== context.path || pending.to_language !== context.language
        || (content?.getAttribute('data-analytics-language') || document.documentElement.lang) !== context.language
        || !content?.querySelector('h1')) return;
      sessionStorage.removeItem(PENDING);
      send('dil_degistir', pending);
    } catch {}
  }

  function legacy(name: string, params: Params = {}, callback?: () => void) {
    if (['page_view', 'teklif_gonder', 'numune_talebi', 'bayi_basvuru', 'dil_degistir', 'teknik_foy_indir', 'cad_indir'].includes(name)) {
      callback?.(); return false;
    }
    return send(name, { ...params, interaction_source: params.source ?? params.interaction_source }, callback);
  }

  window.addEventListener('storage', event => {
    if (event.key !== KEY && event.key !== null) return;
    readSaved();
    if (choice !== 'accepted') stop(); else page(context);
    window.dispatchEvent(new Event('zenith:consent-change'));
  });
  window.addEventListener('pageshow', () => {
    readSaved(); if (choice !== 'accepted' && enabled) stop();
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') allowed(); });
  if (choice !== 'accepted') clearCookies();
  return { page, setConsent, getConsent: () => choice, storedLead, download, rememberLanguage, legacy };
}
