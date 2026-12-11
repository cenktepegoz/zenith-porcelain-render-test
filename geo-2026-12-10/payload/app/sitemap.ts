import {designFilm} from './lib/design-film';
import {solutionMedia} from './project-media';
import {locationIds,locationHref,locationAlternates} from './location-pages';
import {editorialLocales} from './localized-editorial';
import {surfaces, surfaceHref} from './lib/catalog';
import type { MetadataRoute } from "next";
import { solutions } from "./site-data";
import { legalDocuments } from "./legal-data";
import { knowledgeArticles } from "./bilgi-merkezi/article-data";
import { recoveredGuides } from "./en/guides/guide-data";
import { localizedHref, localizedPageKeys, type Locale, type LocalizedPageKey } from "./localized-routes";
import { exportPages } from './english-export-data';
import { regions } from './region-data';
import { brands, brandPath } from './brands-data';
import { packagingResource } from './packaging-resource';
import { installationPaths } from './installation-service';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://zenithporcelain.com";
  const geoUpdatedPaths = new Set(["/projeler/laminam-porselen-uygulamalari", "/profesyoneller", "/yesil-enerji-ve-su-donusumu", "/koleksiyonlar","", "/en", "/kurumsal-profil", "/iletisim", "/projeler", "/projeler/otel-cafe-restoran-porselen-projesi", ...Object.keys(solutionMedia).map(slug=>`/cozumler/${slug}`)]);
  const geoModified = new Date("2026-12-10");
  const lastModified = new Date("2026-09-16");
  const pages = ["", "/cozumler", "/projeler", "/koleksiyonlar", "/collections/endustriyel-beton", "/collections/statuario-mermer", "/collections/antrasit-tas", "/profesyoneller", "/uretim-teknolojileri", "/yesil-enerji-ve-su-donusumu", "/bilgi-merkezi", "/hakkimizda", "/kurumsal-profil", "/iletisim"];
  const projectPages = ["/projeler/otel-cafe-restoran-porselen-projesi", "/projeler/laminam-porselen-uygulamalari"];
  // Only substantively updated Turkish routes; do not date-bump translations.
  const organicUpdatedPaths = new Set(["", "/bolge", "/projeler", "/profesyoneller", "/collections/endustriyel-beton", "/projeler/laminam-porselen-uygulamalari", "/cozumler/mutfak-tezgahlari", "/cozumler/porselen-lavabo-cozumleri", "/cozumler/porselen-masa-ve-sehpalar", "/cozumler/cam-porselen-laminasyonu"]);
  const organicModified = new Date("2026-10-12");
  const inspirationUpdatedPaths = new Set(["", "/cozumler", "/cozumler/porselen-kahve-kosesi", "/cozumler/porselen-kitaplik-ve-dekoratif-paneller", "/cozumler/mutfak-tezgahlari", "/cozumler/marmox-destekli-porselen-lavabo-ve-tezgahlar", "/cozumler/3-mm-porselen-mobilya-kaplama", "/cozumler/mimari-ve-ozel-projeler"]);
  const inspirationModified = new Date("2026-12-02");
  const renewedPaths = new Set(["", "/koleksiyonlar", "/projeler"]);
  const renewedDate = new Date("2026-12-03");
  const all = [...pages, ...solutions.map((solution) => `/cozumler/${solution.slug}`)];
  const locales = ["en", "es", "de", "ar", "it"];
  const localesForPath = (path: string) => {
    const solution = solutions.find((item) => path === `/cozumler/${item.slug}`);
    return solution?.availableLocales ?? locales;
  };
  const pageKeyForPath = (path: string) => {
    const pageKey = path.replace(/^\//, "") as LocalizedPageKey;
    return localizedPageKeys.includes(pageKey) ? pageKey : undefined;
  };
  const languages = (path: string) => ({
    "x-default": `${base}${path}`,
    "tr-TR": `${base}${path}`,
    ...Object.fromEntries(localesForPath(path).map((locale):[string,string] => {
      const pageKey = pageKeyForPath(path);
      return [locale, pageKey ? `${base}${localizedHref(locale as Locale, pageKey)}` : `${base}/${locale}${path}`];
    })),
  });
  return [
    ...(['tr','en'] as const).map(lang=>({url:base+designFilm.paths[lang],lastModified:new Date(designFilm.published),alternates:{languages:{'tr-TR':base+designFilm.paths.tr,en:base+designFilm.paths.en,'x-default':base+designFilm.paths.tr}},videos:[{title:designFilm.title[lang],description:designFilm.description[lang],thumbnail_loc:base+designFilm.poster,content_loc:base+designFilm.content,duration:15,publication_date:designFilm.published}]})),
    ...locationIds.flatMap(id=>[false,true].map(en=>({url:base+locationHref(id,en),lastModified:geoModified,changeFrequency:'monthly' as const,priority:.7,alternates:{languages:locationAlternates(id)}}))),
    ...surfaces.flatMap(s=>([false,true]).map(en=>({url:base+surfaceHref(s.id,en),alternates:{languages:{'tr-TR':base+surfaceHref(s.id),en:base+surfaceHref(s.id,true),'x-default':base+surfaceHref(s.id)}}}))),
    ...[['/talep','/en/enquiry'],['/teknik-kaynaklar','/en/resources']].flatMap(([tr,en])=>[tr,en].map(path=>({url:base+path,lastModified:geoModified,alternates:{languages:{'tr-TR':base+tr,en:base+en,'x-default':base+tr}}}))),    ...Object.values(installationPaths).map(path => ({url:base+path,lastModified:new Date('2026-10-08'),changeFrequency:'monthly' as const,priority:.8,alternates:{languages:{'tr-TR':base+installationPaths.tr,en:base+installationPaths.en,'x-default':base+installationPaths.tr}}})),
    ...[undefined, ...brands.map(b => b.id)].flatMap(slug => (['tr', 'en'] as const).map(locale => ({
      url: `${base}${brandPath(locale, slug)}`, lastModified: !slug||['dekton','t-one','anatolia','florim','laminam'].includes(slug)?geoModified:new Date('2026-09-21'), changeFrequency: 'monthly' as const, priority: .8,
      alternates: { languages: { 'tr-TR': `${base}${brandPath('tr', slug)}`, en: `${base}${brandPath('en', slug)}`, 'x-default': `${base}${brandPath('tr', slug)}` } },
    }))),
    { url: `${base}${packagingResource.path}`, lastModified: new Date('2026-10-06'), changeFrequency: 'monthly' as const, priority: .8 },
    { url: `${base}/en/export-oem`, lastModified: geoModified, changeFrequency: 'monthly' as const, priority: .9 },
    ...recoveredGuides.map(({ slug }) => ({ url: `${base}/en/guides/${slug}`, lastModified: new Date("2026-09-09"), changeFrequency: "monthly" as const, priority: .8 })),
    ...all.map((path, index) => ({ url: `${base}${path}`, lastModified: path==='' ? new Date('2026-12-11') : geoUpdatedPaths.has(path) ? geoModified : renewedPaths.has(path) ? renewedDate : inspirationUpdatedPaths.has(path) ? inspirationModified : organicUpdatedPaths.has(path) ? organicModified : path === "/bilgi-merkezi" ? new Date("2026-10-06") : lastModified, changeFrequency: index === 0 ? "weekly" as const : "monthly" as const, priority: index === 0 ? 1 : .8, alternates: { languages: languages(path) } })),
    ...locales.flatMap((locale) => all.filter((path) => localesForPath(path).includes(locale as never)).map((path) => {
      const pageKey = pageKeyForPath(path);
      return { url: pageKey ? `${base}${localizedHref(locale as Locale, pageKey)}` : `${base}/${locale}${path}`, lastModified: locale==='en'&&path==='' ? new Date('2026-12-11') : editorialLocales.some(language=>language===locale) ? geoModified : locale === 'en' && ['', '/iletisim', '/kurumsal-profil', '/profesyoneller', '/koleksiyonlar', '/projeler', '/cozumler/3-mm-porselen-mobilya-kaplama', '/cozumler/yeni-nesil-mutfak-tezgahi-detaylari'].includes(path) ? geoModified : locale === 'en' && renewedPaths.has(path) ? renewedDate : locale === 'en' && path === '/cozumler/porselen-masa-ve-sehpalar' ? new Date('2026-10-12') : locale === 'en' && pageKey !== undefined && exportPages[pageKey] ? new Date('2026-09-21') : lastModified, changeFrequency: "monthly" as const, priority: .7, alternates: { languages: languages(path) } };
    })),
    ...projectPages.map((path) => ({ url: `${base}${path}`, lastModified: geoUpdatedPaths.has(path) ? geoModified : organicUpdatedPaths.has(path) ? organicModified : lastModified, changeFrequency: "monthly" as const, priority: .8 })),
    ...["/bolge", ...regions.map(({ slug }) => `/bolge/${slug}`)].map((path) => ({ url: `${base}${path}`, lastModified: organicUpdatedPaths.has(path) ? organicModified : new Date("2026-09-21"), changeFrequency: "monthly" as const, priority: .8 })),
    ...knowledgeArticles.map(({ slug, updated }) => ({ url: `${base}/bilgi-merkezi/${slug}`, lastModified: new Date(updated), changeFrequency: "monthly" as const, priority: .8 })),
    ...legalDocuments.map(({ slug }) => ({ url: `${base}/hukuki/${slug}`, lastModified, changeFrequency: "yearly" as const, priority: .3 })),
  ];
}
