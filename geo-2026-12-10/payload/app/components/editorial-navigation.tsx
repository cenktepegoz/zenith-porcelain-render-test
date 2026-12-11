"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X, Search, MapPin, MessageCircle } from "lucide-react";
import { locales, publishedLocalesForPage, localizedHref, localizedPageKeys, pageKeyFromRoute, type Locale } from "../localized-routes";

import { whatsAppHref } from "../lib/contact-links";

type Item = { label: string; href: string };
type Group = { label: string; intro: string; links: Item[]; image: string; imageAlt: string };
const guide = "/bilgi-merkezi/porselen-tezgah-olcu-kroki-montaj-rehberi";
const packaging = "/en/resources/porcelain-packaging-handling-standard";
const item = (label: string, href: string): Item => ({ label, href });
const groups = (en: boolean, sample: string): Group[] => en ? [
  { label: "Applications", intro: "From a slab to a finished space.", image: "/images/zenith-hero-kitchen-900.jpg", imageAlt: "Porcelain kitchen island", links: [item("All applications", "/en/solutions"), item("Kitchen countertops", "/en/solutions/kitchen-countertops"), item("Basins & bathrooms", "/en/solutions/bespoke-porcelain-basins"), item("Tables & tabletops", "/en/solutions/porcelain-tables-and-tabletops"), item("Furniture surfaces", "/en/solutions/3-mm-porcelain-furniture-surfaces"), item("Architectural projects", "/en/solutions/architectural-and-bespoke-projects")] },
  { label: "Surfaces", intro: "Find the material for your project.", image: "/images/legacy/calacatta-hermitage-table.webp", imageAlt: "Porcelain table surface", links: [item("Collections", "/en/collections"), item("Brands & selection guides", "/en/brands"), item("Discuss a sample", sample)] },
  { label: "Resources", intro: "Details that support every decision.", image: "/images/zenith-packaging-handling-standard-cover.jpg", imageAlt: "Packaging and handling guide", links: [item("All technical downloads", "/en/resources"), item("Knowledge centre", "/en/knowledge-centre"), item("Packaging & handling guide", packaging), item("Installation planning", "/en/installation-planning-support"), item("Technical documentation requests", "/en/enquiry?intent=technical")] },
  { label: "Professionals", intro: "Plan, fabricate and deliver together.", image: "/images/legacy/waterjet-cutting-action.webp", imageAlt: "Waterjet fabrication", links: [item("Architects & designers", "/en/professionals"), item("Contractors & project teams", "/en/solutions/architectural-and-bespoke-projects"), item("Distributors, export & OEM", "/en/export-oem"), item("CNC & contract fabrication", "/en/solutions/cnc-waterjet-contract-manufacturing"), item("Discuss your project", "/en/contact")] },
  { label: "Zenith", intro: "Precision, people and production.", image: "/images/legacy/eskisehir-factory.webp", imageAlt: "Zenith Porcelain factory", links: [item("About Zenith", "/en/about"), item("Company profile", "/en/company-profile"), item("Production technologies", "/en/production-technologies"), item("Sustainability", "/en/sustainability"), item("Contact & locations", "/en/contact")] },
] : [
  { label: "Uygulamalar", intro: "Porselenden yaşam alanına.", image: "/images/zenith-hero-kitchen-900.jpg", imageAlt: "Porselen mutfak adası", links: [item("Tüm uygulamalar", "/cozumler"), item("Mutfak tezgâhları", "/cozumler/mutfak-tezgahlari"), item("Banyo & porselen lavabo", "/cozumler/porselen-lavabo-cozumleri"), item("Masa & sehpalar", "/cozumler/porselen-masa-ve-sehpalar"), item("Mobilya yüzeyleri", "/cozumler/3-mm-porselen-mobilya-kaplama"), item("Kahve köşesi", "/cozumler/porselen-kahve-kosesi"), item("Kitaplık & dekoratif paneller", "/cozumler/porselen-kitaplik-ve-dekoratif-paneller"), item("Montaj & servis", "/cozumler/montaj-servis-organizasyonu")] },
  { label: "Yüzeyler", intro: "Mekânın karakterini seçin.", image: "/images/legacy/calacatta-hermitage-table.webp", imageAlt: "Porselen masa yüzeyi", links: [item("Koleksiyonlar", "/koleksiyonlar"), item("Markalar & seçim rehberleri", "/markalar"), item("Numune talep et", sample)] },
  { label: "Teknik Kaynaklar", intro: "Doğru detay, doğru uygulama.", image: "/images/zenith-packaging-handling-standard-cover.jpg", imageAlt: "Paketleme ve taşıma rehberi", links: [item("Tüm teknik dosyalar", "/teknik-kaynaklar"), item("Bilgi merkezi", "/bilgi-merkezi"), item("Ölçü, kroki & montaj rehberi", guide), item("Paketleme & taşıma rehberi (EN)", packaging), item("Teknik belge & CAD/BIM talebi", "/talep?intent=technical"), item("Porselen ve kuvars karşılaştırması", "/bilgi-merkezi/porselen-tezgah-mi-kuvars-mi")] },
  { label: "Profesyoneller", intro: "Projenizin ihtiyaçlarına göre.", image: "/images/legacy/waterjet-cutting-action.webp", imageAlt: "Su jeti ile üretim", links: [item("Mimar & iç mimar", "/profesyoneller"), item("Müteahhit & proje ekipleri", "/cozumler/mimari-ve-ozel-projeler"), item("Bayi iş ortaklığı", "/talep?intent=dealer"), item("Export & OEM (EN)", "/en/export-oem"), item("CNC & fason üretim", "/cozumler/cnc-su-jeti-fason-uretim"), item("Otel, restoran & ticari alanlar", "/cozumler/otel-restorasyonunda-porselen-plaka"), item("Hizmet bölgeleri", "/bolge")] },
  { label: "Zenith", intro: "Teknoloji, ustalık ve sorumluluk.", image: "/images/legacy/eskisehir-factory.webp", imageAlt: "Zenith Porcelain fabrikası", links: [item("Hakkımızda", "/hakkimizda"), item("Kurumsal profil", "/kurumsal-profil"), item("Üretim teknolojileri", "/uretim-teknolojileri"), item("Enerji & su dönüşümü", "/yesil-enerji-ve-su-donusumu"), item("İletişim & showroomlar", "/iletisim")] },
];

function languagesFor(pathname: string, englishHref?: string, turkishHref?: string) {
  const segments = pathname.split("/").filter(Boolean);
  const current = locales.find(l => l === segments[0]);
  const path = (current ? segments.slice(1) : segments).join("/");
  if (pathname.startsWith('/urunler/') || pathname.startsWith('/en/products/')) {const id=segments.at(-1);return [item('TR',`/urunler/${id}`),item('EN',`/en/products/${id}`)];}
  const paired=[['/videolar/kisiye-ozel-mutfak-tasarimi','/en/videos/bespoke-kitchen-design'],['/talep','/en/enquiry'],['/teknik-kaynaklar','/en/resources'],['/arama','/en/search']];
  for(const [tr,en] of paired)if(pathname===tr||pathname===en)return [item('TR',tr),item('EN',en)];
  const key = current ? pageKeyFromRoute(current, path) : localizedPageKeys.find(k => k === path);
  if (key !== undefined) return [item("TR", key ? `/${key}` : "/"), ...publishedLocalesForPage(key).map(l => item(l.toUpperCase(), localizedHref(l, key)))];
  if (pathname.startsWith("/markalar/") || pathname.startsWith("/en/brands/")) {
    const slug = segments.at(-1);
    return [item("TR", `/markalar/${slug}`), item("EN", `/en/brands/${slug}`)];
  }
  if (pathname === "/markalar" || pathname === "/en/brands") return [item("TR", "/markalar"), item("EN", "/en/brands")];
  if (pathname === "/cozumler/montaj-servis-organizasyonu" || pathname === "/en/installation-planning-support") return [item("TR", "/cozumler/montaj-servis-organizasyonu"), item("EN", "/en/installation-planning-support")];
  // Only link a known equivalent; never silently send a product reader to a language homepage.
  if (current === "en" && turkishHref && turkishHref !== "/") return [item("TR · İlgili sayfa", turkishHref), item("EN", pathname)];
  if (!current && englishHref && englishHref !== "/en") return [item("TR", pathname), item("EN", englishHref)];
  return [item(current?.toUpperCase() || "TR", pathname)];
}

export default function EditorialNavigation({ english = false, englishHref, turkishHref }: { english?: boolean; englishHref?: string; turkishHref?: string }) {
  const pathname = usePathname() || "/";
  const en = english || pathname.startsWith("/en/") || pathname === "/en";
  const [open, setOpen] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const languageLinks = languagesFor(pathname, englishHref, turkishHref);
  const source = encodeURIComponent(pathname);
  const quote = en ? `/en/enquiry?source=${source}` : `/talep?source=${source}`;
  const sample = en ? `/en/enquiry?intent=sample&source=${source}` : `/talep?intent=sample&source=${source}`;

  const list = groups(en, sample);
  const showrooms = en ? "/en/contact#showrooms" : "/iletisim#showrooms";
  const whatsapp = whatsAppHref(en);

  useEffect(() => {
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(null); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  useEffect(() => {
    if (!mobile) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobile(false);
      if (event.key !== "Tab") return;
      const elements = [...(dialog.current?.querySelectorAll<HTMLElement>('a[href],button,summary') || [])].filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden");
      const first = elements[0], last = elements.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    const resize = () => { if (window.innerWidth >= 1280) setMobile(false); };
    document.addEventListener("keydown", keydown);
    window.addEventListener("resize", resize);
    return () => { document.body.style.overflow = before; document.removeEventListener("keydown", keydown); window.removeEventListener("resize", resize); opener.current?.focus(); };
  }, [mobile]);
  const active = (href: string) => href === pathname ? "page" as const : undefined;

  return <header ref={header} className="zn-header" id="top-navigation" onKeyDown={e => { if (e.key === "Escape" && open !== null) { header.current?.querySelector<HTMLButtonElement>(`[data-group="${open}"]`)?.focus(); setOpen(null); } }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null); }}>
    <a className="zn-logo" href={en ? "/en" : "/"} aria-label={en ? "Zenith Porcelain home" : "Zenith Porcelain ana sayfa"}><img src="/images/zenith-porcelain-logo-clean.png" alt="Zenith Porcelain" width="190" height="50" /></a>
    <nav className="zn-desktop" aria-label={en ? "Main navigation" : "Ana menü"}>
      {list.map((g, i) => <div className="zn-trigger" key={g.label}>
        <button type="button" data-group={i} aria-expanded={open === i} aria-controls={`zn-panel-${i}`} onClick={() => setOpen(open === i ? null : i)}>{g.label}<ChevronDown size={12} aria-hidden="true" /></button>
        {open === i && <div id={`zn-panel-${i}`} className="zn-panel"><div className="zn-panel-copy"><p className="zn-eyebrow">{g.label}</p><h2>{g.intro}</h2><a href={quote}>{en ? "Discuss your project" : "Projem için teklif al"}<ArrowUpRight size={16}/></a></div><div className="zn-panel-links">{g.links.map(link => <a key={link.href} href={link.href} aria-current={active(link.href)}>{link.label}<ArrowUpRight size={14} aria-hidden="true"/></a>)}</div><img src={g.image} alt={g.imageAlt} width="420" height="250" /></div>}
      </div>)}
      <a href={en ? "/en/projects" : "/projeler"} aria-current={active(en ? "/en/projects" : "/projeler")}>{en ? "Projects" : "Projeler"}</a>
    </nav>
    <div className="zn-actions"><a className="rn-search-nav" href={en?"/en/search":"/arama"} aria-label={en?"Search the website":"Sitede ara"}><Search size={18} aria-hidden="true"/><span>{en?"Search":"Ara"}</span></a>
      <details className="zn-language"><summary aria-label={en ? "Language options" : "Dil seçenekleri"}>{en ? "EN" : "TR"}<ChevronDown size={12} aria-hidden="true"/></summary><div>{languageLinks.map(l => <a data-language-to={l.label.slice(0,2).toLowerCase()} key={l.label} href={l.href} lang={l.label.slice(0, 2).toLowerCase()} aria-current={active(l.href)}>{l.label}</a>)}<span>{en ? "Other language homepages" : "Diğer dillerin ana sayfası"}</span><a href={en ? "/" : "/en"}>{en ? "Türkçe ana sayfa" : "English home"}</a></div></details>
      <a className="zn-contact-link zn-showrooms" href={showrooms}><MapPin size={17} aria-hidden="true"/>{en ? "Showrooms" : "Showroomlar"}</a>
      <a className="zn-contact-link zn-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true"/>WhatsApp</a>
      <button ref={opener} className="zn-mobile-toggle" type="button" aria-expanded={mobile} aria-controls="zn-mobile" aria-label={en ? "Open menu" : "Menüyü aç"} onClick={() => { setOpen(null); setMobile(true); }}><Menu size={24}/></button>
    </div>
    {mobile && <div className="zn-mobile-backdrop" onClick={e => { if (e.target === e.currentTarget) setMobile(false); }}><div ref={dialog} id="zn-mobile" className="zn-mobile" role="dialog" aria-modal="true" aria-label={en ? "Navigation" : "Gezinme menüsü"}>
      <div className="zn-mobile-top"><span>{en ? "Explore Zenith" : "Zenith’i keşfedin"}</span><button type="button" aria-label={en ? "Close menu" : "Menüyü kapat"} onClick={() => setMobile(false)}><X/></button></div>
      <div className="zn-mobile-scroll"><a className="zn-mobile-projects" href={en ? "/en/projects" : "/projeler"}>{en ? "Projects & inspiration" : "Projeler & ilham"}<ArrowUpRight size={18}/></a>{list.map(g => <details key={g.label}><summary>{g.label}<ChevronDown size={16}/></summary><div>{g.links.map(l => <a key={l.href} href={l.href} aria-current={active(l.href)} onClick={() => setMobile(false)}>{l.label}</a>)}</div></details>)}<nav className="zn-mobile-languages" aria-label={en ? "Languages" : "Diller"}>{languageLinks.map(l => <a data-language-to={l.label.slice(0,2).toLowerCase()} key={l.label} href={l.href} aria-current={active(l.href)}>{l.label}</a>)}</nav></div>
      <div className="zn-mobile-bottom"><div className="zn-mobile-contact-links"><a href={showrooms} onClick={()=>setMobile(false)}><MapPin size={18} aria-hidden="true"/>{en ? "Showrooms" : "Showroomlar"}</a><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true"/>WhatsApp</a></div><a className="zn-quote" href={quote} onClick={() => setMobile(false)}>{en ? "Project enquiry" : "Projem için teklif al"}<ArrowUpRight size={16}/></a><a href={sample} onClick={() => setMobile(false)}>{en ? "Discuss a sample" : "Numune talep et"}</a><a href="tel:+902222555400">+90 222 255 54 00</a></div>
    </div></div>}
  </header>;
}
