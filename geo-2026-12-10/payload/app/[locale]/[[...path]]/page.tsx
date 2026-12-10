import {localizedEditorial} from "../../localized-editorial";
import LocalizedEditorialBody from "../../components/localized-editorial-body";
import { serviceArea } from "../../company-schema";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ResilientImage from "../../components/resilient-image";
import { recoveredGuides } from "../../en/guides/guide-data";
import {
  localizedHref,
  localizedPageKeys,
  localizedRoute,
  locales,
  pageKeyFromRoute,
  type Locale,
  type LocalizedPageKey,
} from "../../localized-routes";
import { nextGenerationKitchenEn } from "../../site-data";
import { nextGenerationKitchenEnMedia } from "../../project-media";
import { breadcrumbSchema } from "../../seo";
import { exportPages } from "../../english-export-data";
import PackagingDownloadCard from "../../components/packaging-download-card";
import EnglishExportSite, { EnglishHeader, EnglishFooter } from "../../components/english-export-site";

const nextGenerationKitchenPath: LocalizedPageKey = "cozumler/yeni-nesil-mutfak-tezgahi-detaylari";
const whatsappProjectHref = "https://wa.me/908502425900?text=Hello%20Zenith%20Porcelain%2C%20I%20would%20like%20to%20discuss%20a%20project.";
const openGraphLocales: Record<Locale, string> = {
  en: "en_GB",
  es: "es_ES",
  de: "de_DE",
  ar: "ar_AE",
  it: "it_IT",
};

const descriptionSuffix: Record<Locale, string> = {
  en: "Digital measurement, controlled fabrication and planned installation.",
  es: "Medición digital, fabricación controlada e instalación planificada.",
  de: "Digitales Aufmaß, kontrollierte Fertigung und geplante Montage.",
  ar: "قياس رقمي وتصنيع منضبط وتركيب مخطط لكل مشروع.",
  it: "Rilievo digitale, produzione controllata e posa pianificata.",
};

function localizedDescription(locale: Locale, title: string) {
  const cleanTitle = title.replace(/[.!?]+$/, "");
  const suffix = descriptionSuffix[locale];
  const value = `${cleanTitle}. ${suffix}`;
  if ([...value].length <= 155) return value;
  const titleLimit = 155 - [...suffix].length - 2;
  const shortenedTitle = [...cleanTitle].slice(0, titleLimit).join("").replace(/\s+\S*$/, "").replace(/[,:;.]$/, "");
  return `${shortenedTitle}. ${suffix}`;
}

function compactSeoTitle(title: string) {
  const brand = " | Zenith";
  if ([...`${title}${brand}`].length <= 60) return `${title}${brand}`;
  const limit = 60 - brand.length;
  const shortened = [...title].slice(0, limit).join("").replace(/\s+\S*$/, "").replace(/[,:;.]$/, "");
  return `${shortened}${brand}`;
}

const pageImages: Record<string, string> = {
  "": "/images/zenith-hero-kitchen-1800.jpg",
  cozumler: "/images/legacy/magellano-kitchen-island.webp",
  projeler: "/images/projects/villa-tigertail-kitchen-wide.jpg",
  koleksiyonlar: "/images/zenith-porcelain-table-1400.jpg",
  profesyoneller: "/images/cafe-restoran-projesi.jpeg",
  "uretim-teknolojileri": "/images/facility/leica-icon-ics50-site-measurement-wide.jpg",
  "yesil-enerji-ve-su-donusumu": "/images/reverse-osmoz-endustriyel-aritma.jpg",
  "bilgi-merkezi": "/images/legacy/calacatta-hermitage-table.webp",
  hakkimizda: "/images/legacy/eskisehir-factory.webp",
  "kurumsal-profil": "/images/legacy/eskisehir-factory.webp",
  iletisim: "/images/zenith-porcelain-bathroom-1400.jpg",
  "collections/endustriyel-beton": "/images/zenith-porcelain-table-1400.jpg",
  "collections/statuario-mermer": "/images/zenith-hero-kitchen-1800.jpg",
  "collections/antrasit-tas": "/images/zenith-porcelain-bathroom-1400.jpg",
  "cozumler/mutfak-tezgahlari": "/images/zenith-hero-kitchen-1800.jpg",
  "cozumler/banyo-tezgahlari-ve-lavabolar": "/images/zenith-porcelain-bathroom-1400.jpg",
  "cozumler/porselen-masa-ve-sehpalar": "/images/zenith-porcelain-table-1400.jpg",
  "cozumler/porselen-lavabo-cozumleri": "/images/zenith-porcelain-bathroom-1400.jpg",
  "cozumler/mimari-ve-ozel-projeler": "/images/cafe-restoran-projesi.jpeg",
  "cozumler/cnc-su-jeti-fason-uretim": "/images/waterjet-cutting-service.jpeg",
  "cozumler/cam-porselen-laminasyonu": "/images/zenith-porcelain-table-1400.jpg",
  "cozumler/marmox-destekli-porselen-lavabo-ve-tezgahlar": "/images/marmox-porselen-lavabo-tezgah-video.jpg",
  "cozumler/3-mm-porselen-mobilya-kaplama": "/images/projects/3mm-porselen-mobilya-saloni.jpg",
  [nextGenerationKitchenPath]: "/images/projects/invisible-induction-island-hero.png",
};

const titleKeys: Record<string, string> = {
  "": "home", cozumler: "solutions", projeler: "projects", koleksiyonlar: "collections", profesyoneller: "professionals",
  "uretim-teknolojileri": "technology", "yesil-enerji-ve-su-donusumu": "green",
  "bilgi-merkezi": "knowledge", hakkimizda: "about", "kurumsal-profil": "companyProfile", iletisim: "contact",
  "collections/endustriyel-beton": "concrete", "collections/statuario-mermer": "statuario",
  "collections/antrasit-tas": "anthracite", "cozumler/mutfak-tezgahlari": "kitchen",
  "cozumler/banyo-tezgahlari-ve-lavabolar": "bathroom", "cozumler/porselen-masa-ve-sehpalar": "tables",
  "cozumler/porselen-lavabo-cozumleri": "basins", "cozumler/mimari-ve-ozel-projeler": "bespoke",
  "cozumler/cnc-su-jeti-fason-uretim": "waterjet", "cozumler/cam-porselen-laminasyonu": "lamination",
  "cozumler/marmox-destekli-porselen-lavabo-ve-tezgahlar": "marmox",
  "cozumler/3-mm-porselen-mobilya-kaplama": "furniture",
};

const copy = {
  en: {
    dir: "ltr", language: "English", nav: ["Solutions", "Projects", "Collections", "Professionals", "Technology", "Sustainability", "About", "Contact"],
    title: {home:"Engineering porcelain from surface to product.",solutions:"Porcelain solutions shaped around every project.",projects:"Porcelain projects and applications.",collections:"Curated porcelain collections.",professionals:"A technical partner for professionals.",technology:"Integrated production under one roof.",green:"Water stays in the cycle.",knowledge:"Porcelain knowledge centre.",about:"Engineering, craft and responsibility.",companyProfile:"Zenith Porcelain company profile and capabilities.",contact:"Let’s shape your project together.",concrete:"Industrial Concrete",statuario:"Statuario Marble",anthracite:"Anthracite Stone",kitchen:"Porcelain kitchen countertops",bathroom:"Bathroom surfaces and countertops",tables:"Porcelain tables and tabletops",basins:"Bespoke porcelain basins",bespoke:"Architectural and bespoke projects",waterjet:"CNC and waterjet cutting services",lamination:"Glass–porcelain lamination",marmox:"Marmox-supported porcelain basins and countertops",furniture:"3 mm porcelain surfaces for furniture"},
    intro:"From digital measurement and technical detailing to CNC, waterjet, lamination, quality control and installation, Zenith manages the complete process with one technical team.",
    kicker:"Integrated porcelain fabrication · Türkiye", why:"Designed for real projects", features:[["Technical confidence","Every detail is evaluated for use, production and installation."],["Precision production","Digital data becomes repeatable, controlled geometry."],["Project support","A clear technical contact from first drawing to final delivery."]],
    services:"Capabilities", list:["Kitchen and bathroom countertops","Tables, furniture and hospitality projects","CNC and waterjet cutting","Architectural and bespoke surfaces","Glass–porcelain lamination","OEM and export production"], cta:"Send your project", footer:"Designed and manufactured in Türkiye."
  },
  es: {
    dir:"ltr",language:"Español",nav:["Soluciones","Proyectos","Colecciones","Profesionales","Tecnología","Sostenibilidad","Nosotros","Contacto"],
    title:{home:"Ingeniería del porcelánico, de la superficie al producto.",solutions:"Soluciones de porcelánico para cada proyecto.",projects:"Proyectos y aplicaciones de porcelánico.",collections:"Colecciones de porcelánico seleccionadas.",professionals:"Un socio técnico para profesionales.",technology:"Producción integrada bajo un mismo techo.",green:"El agua permanece en el ciclo.",knowledge:"Centro de conocimiento del porcelánico.",about:"Ingeniería, oficio y responsabilidad.",companyProfile:"Perfil y capacidades de Zenith Porcelain.",contact:"Demos forma a su proyecto.",concrete:"Hormigón Industrial",statuario:"Mármol Statuario",anthracite:"Piedra Antracita",kitchen:"Encimeras de cocina de porcelánico",bathroom:"Superficies y encimeras de baño",tables:"Mesas y tableros de porcelánico",basins:"Lavabos de porcelánico a medida",bespoke:"Proyectos arquitectónicos y especiales",waterjet:"Servicios CNC y corte por chorro de agua",lamination:"Laminación vidrio–porcelánico",marmox:"Lavabos y encimeras de porcelánico con soporte Marmox",furniture:"Superficies de porcelánico de 3 mm para mobiliario"},
    intro:"Desde la medición digital y el detalle técnico hasta CNC, chorro de agua, laminación, control de calidad e instalación, Zenith gestiona todo el proceso con un único equipo técnico.",kicker:"Transformación de tablas · Turquía",why:"Diseñado para proyectos reales",features:[["Confianza técnica","Cada detalle se evalúa para el uso, la producción y el montaje."],["Producción precisa","Los datos digitales se convierten en geometría controlada y repetible."],["Soporte de proyecto","Un interlocutor técnico claro desde el primer plano hasta la entrega."]],services:"Capacidades",list:["Encimeras de cocina y baño","Mesas, mobiliario y hostelería","Corte CNC y chorro de agua","Superficies arquitectónicas especiales","Laminación vidrio–porcelánico","Producción OEM y exportación"],cta:"Envíe su proyecto",footer:"Transformación de tablas en Eskişehir, Turquía."
  },
  de: {
    dir:"ltr",language:"Deutsch",nav:["Lösungen","Projekte","Kollektionen","Profis","Technologie","Nachhaltigkeit","Über uns","Kontakt"],
    title:{home:"Porzellan-Engineering von der Fläche zum Produkt.",solutions:"Porzellanlösungen für jedes Projekt.",projects:"Porzellanprojekte und Anwendungen.",collections:"Kuratierte Porzellankollektionen.",professionals:"Technischer Partner für Profis.",technology:"Integrierte Fertigung unter einem Dach.",green:"Wasser bleibt im Kreislauf.",knowledge:"Wissenszentrum für Porzellan.",about:"Engineering, Handwerk und Verantwortung.",companyProfile:"Unternehmensprofil und Kompetenzen von Zenith Porcelain.",contact:"Gestalten wir Ihr Projekt gemeinsam.",concrete:"Industriebeton",statuario:"Statuario-Marmor",anthracite:"Anthrazitstein",kitchen:"Porzellan-Küchenarbeitsplatten",bathroom:"Badoberflächen und Waschtische",tables:"Porzellantische und Tischplatten",basins:"Maßgefertigte Porzellanwaschbecken",bespoke:"Architektur- und Sonderprojekte",waterjet:"CNC- und Wasserstrahlschneiden",lamination:"Glas–Porzellan-Laminierung",marmox:"Marmox-gestützte Porzellanwaschbecken und Arbeitsplatten",furniture:"3-mm-Porzellanoberflächen für Möbel"},
    intro:"Von digitalem Aufmaß und technischer Planung bis zu CNC, Wasserstrahl, Laminierung, Qualitätskontrolle und Montage steuert Zenith den gesamten Prozess mit einem technischen Team.",kicker:"Plattenbearbeitung · Türkei",why:"Für reale Projekte entwickelt",features:[["Technische Sicherheit","Jedes Detail wird für Nutzung, Fertigung und Montage geprüft."],["Präzise Fertigung","Digitale Daten werden zu kontrollierter, wiederholbarer Geometrie."],["Projektbegleitung","Ein klarer technischer Ansprechpartner vom Entwurf bis zur Lieferung."]],services:"Kompetenzen",list:["Küchen- und Badarbeitsplatten","Tische, Möbel und Gastronomieprojekte","CNC- und Wasserstrahlschneiden","Architektonische Sonderflächen","Glas–Porzellan-Laminierung","OEM- und Exportfertigung"],cta:"Projekt senden",footer:"Plattenbearbeitung in Eskişehir, Türkei."
  },
  ar: {
    dir:"rtl",language:"العربية",nav:["الحلول","المشاريع","المجموعات","للمحترفين","التقنيات","الاستدامة","من نحن","اتصل بنا"],
    title:{home:"هندسة البورسلان من السطح إلى المنتج.",solutions:"حلول بورسلان مصممة لكل مشروع.",projects:"مشاريع وتطبيقات البورسلان.",collections:"مجموعات بورسلان منتقاة.",professionals:"شريك تقني للمحترفين.",technology:"إنتاج متكامل تحت سقف واحد.",green:"نُبقي المياه داخل الدورة.",knowledge:"مركز معرفة البورسلان.",about:"هندسة وحِرفة ومسؤولية.",companyProfile:"ملف شركة Zenith Porcelain وقدراتها.",contact:"لنصمم مشروعكم معاً.",concrete:"الخرسانة الصناعية",statuario:"رخام ستاتواريو",anthracite:"حجر أنثراسيت",kitchen:"أسطح مطابخ من البورسلان",bathroom:"أسطح وحمامات بورسلان",tables:"طاولات وأسطح بورسلان",basins:"أحواض بورسلان حسب الطلب",bespoke:"مشاريع معمارية وخاصة",waterjet:"خدمات CNC والقطع بنفث الماء",lamination:"تصفيح الزجاج والبورسلان",marmox:"أحواض وأسطح بورسلان مدعومة بألواح مارموكس",furniture:"أسطح بورسلان 3 مم للأثاث"},
    intro:"من القياس الرقمي والتفاصيل التقنية إلى CNC والقطع بنفث الماء والتصفيح وضبط الجودة والتركيب، تدير Zenith العملية كاملة من خلال فريق تقني واحد.",kicker:"تشغيل الألواح · تركيا",why:"مصمم للمشاريع الحقيقية",features:[["ثقة تقنية","يتم تقييم كل تفصيل وفق الاستخدام والإنتاج والتركيب."],["إنتاج دقيق","تتحول البيانات الرقمية إلى هندسة دقيقة قابلة للتكرار."],["دعم المشروع","جهة تقنية واضحة من الرسم الأول حتى التسليم النهائي."]],services:"القدرات",list:["أسطح المطابخ والحمامات","الطاولات والأثاث ومشاريع الضيافة","القطع بتقنية CNC ونفث الماء","الأسطح المعمارية والخاصة","تصفيح الزجاج والبورسلان","إنتاج OEM والتصدير"],cta:"أرسل مشروعك",footer:"تشغيل الألواح في إسكي شهير، تركيا."
  },
  it: {
    dir:"ltr",language:"Italiano",nav:["Soluzioni","Progetti","Collezioni","Professionisti","Tecnologia","Sostenibilità","Chi siamo","Contatti"],
    title:{home:"Ingegneria della porcellana, dalla superficie al prodotto.",solutions:"Soluzioni in porcellana per ogni progetto.",projects:"Progetti e applicazioni in porcellana.",collections:"Collezioni di porcellana selezionate.",professionals:"Un partner tecnico per i professionisti.",technology:"Produzione integrata sotto lo stesso tetto.",green:"L’acqua rimane nel ciclo.",knowledge:"Centro di conoscenza della porcellana.",about:"Ingegneria, artigianalità e responsabilità.",companyProfile:"Profilo e competenze di Zenith Porcelain.",contact:"Diamo forma al vostro progetto.",concrete:"Cemento Industriale",statuario:"Marmo Statuario",anthracite:"Pietra Antracita",kitchen:"Piani cucina in porcellana",bathroom:"Superfici e piani bagno",tables:"Tavoli e piani in porcellana",basins:"Lavabi in porcellana su misura",bespoke:"Progetti architettonici e speciali",waterjet:"Servizi CNC e taglio waterjet",lamination:"Laminazione vetro–porcellana",marmox:"Lavabi e piani in porcellana con supporto Marmox",furniture:"Superfici in porcellana da 3 mm per mobili"},
    intro:"Dal rilievo digitale e dettaglio tecnico a CNC, waterjet, laminazione, controllo qualità e posa, Zenith gestisce l’intero processo con un unico team tecnico.",kicker:"Lavorazione di lastre · Turchia",why:"Pensato per progetti reali",features:[["Sicurezza tecnica","Ogni dettaglio è valutato per uso, produzione e installazione."],["Produzione precisa","I dati digitali diventano geometrie controllate e ripetibili."],["Supporto al progetto","Un referente tecnico chiaro dal primo disegno alla consegna."]],services:"Competenze",list:["Piani cucina e bagno","Tavoli, arredi e progetti hospitality","Taglio CNC e waterjet","Superfici architettoniche speciali","Laminazione vetro–porcellana","Produzione OEM ed export"],cta:"Invia il progetto",footer:"Lavorazione di lastre a Eskişehir, Turchia."
  }
} as const;

const navPageKeys: LocalizedPageKey[] = ["cozumler","projeler","koleksiyonlar","profesyoneller","uretim-teknolojileri","yesil-enerji-ve-su-donusumu","hakkimizda","iletisim"];

function languageAlternates(pageKey: LocalizedPageKey) {
  const turkishPath = pageKey ? `/${pageKey}` : "/";
  const supportedLocales = pageKey === nextGenerationKitchenPath ? (["en"] as const) : locales;
  return {
    "x-default": turkishPath,
    "tr-TR": turkishPath,
    ...Object.fromEntries(supportedLocales.map((locale) => [locale, localizedHref(locale, pageKey)])),
  };
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    localizedPageKeys
      .filter((pageKey) => pageKey !== nextGenerationKitchenPath || locale === "en")
      .map((pageKey) => {
        const route = localizedRoute(locale, pageKey);
        return { locale, path: route ? route.split("/") : [] };
      }),
  );
}

export async function generateMetadata({params}:{params:Promise<{locale:string;path?:string[]}>}):Promise<Metadata>{
  const {locale,path=[]}=await params; if(!locales.includes(locale as Locale)) return {};
  const selectedLocale = locale as Locale;
  const rawPath=path.join("/");
  const pageKey=pageKeyFromRoute(selectedLocale, rawPath);
  if (pageKey === undefined || (pageKey === nextGenerationKitchenPath && selectedLocale !== "en")) return {};
  const c=copy[selectedLocale]; const key=titleKeys[pageKey] as keyof typeof c.title;
  const exportPage = selectedLocale === 'en' ? exportPages[pageKey] : undefined;
  if (exportPage) {
    const canonical = localizedHref('en',pageKey);
    return { title: { absolute: exportPage.seoTitle }, description: exportPage.description,
      alternates: { canonical, languages: languageAlternates(pageKey) },
      openGraph: { title: exportPage.seoTitle, description: exportPage.description, locale:'en_GB', type:'website', url:canonical, images:[{url:exportPage.image,alt:exportPage.alt}] },
      twitter: { card:'summary_large_image', title:exportPage.seoTitle, description:exportPage.description, images:[exportPage.image] } };
  }
  if (selectedLocale === "en" && pageKey === nextGenerationKitchenPath) {
    const title = nextGenerationKitchenEn.seo?.title ?? nextGenerationKitchenEn.title;
    const description = nextGenerationKitchenEn.seo?.description ?? nextGenerationKitchenEn.intro;
    const canonical = localizedHref("en", nextGenerationKitchenPath);
    return {
      title: { absolute: compactSeoTitle(title) },
      description,
      keywords: nextGenerationKitchenEn.seo?.keywords,
      alternates: { canonical, languages: languageAlternates(nextGenerationKitchenPath) },
      openGraph: { title, description, type: "website", locale: "en_GB", url: canonical, images: [{ url: nextGenerationKitchenEn.image, alt: nextGenerationKitchenEn.imageAlt }] },
      twitter: { card: "summary_large_image", title, description, images: [nextGenerationKitchenEn.image] },
    };
  }
  const title=localizedEditorial(selectedLocale,pageKey)?.title || c.title[key] || c.title.home;
  const canonical=localizedHref(selectedLocale,pageKey);
  const description=localizedEditorial(selectedLocale,pageKey)?.description || localizedDescription(selectedLocale,title);
  const seoTitle=localizedEditorial(selectedLocale,pageKey)?.seoTitle||compactSeoTitle(title);
  const metadataImage=localizedEditorial(selectedLocale,pageKey)&&pageKey==="projeler"?"/images/zenith-laminam/zenith-laminam-banyo-genel.jpg":pageImages[pageKey]||pageImages[""];
  return {title:{absolute:seoTitle},description,alternates:{canonical,languages:languageAlternates(pageKey)},openGraph:{title:seoTitle,description,locale:openGraphLocales[selectedLocale],url:canonical,images:[metadataImage]},twitter:{card:"summary_large_image",title:seoTitle,description,images:[metadataImage]}};
}

export default async function LocalizedPage({params}:{params:Promise<{locale:string;path?:string[]}>}){
  const {locale,path=[]}=await params;
  if(!locales.includes(locale as Locale)) notFound();
  const selectedLocale=locale as Locale;
  const rawPath=path.join("/");
  const pageKey=pageKeyFromRoute(selectedLocale,rawPath);
  if(pageKey===undefined||(pageKey===nextGenerationKitchenPath&&selectedLocale!=="en")) notFound();
  const canonicalPath=localizedHref(selectedLocale,pageKey);
  if(`/${selectedLocale}${rawPath?`/${rawPath}`:""}`!==canonicalPath) permanentRedirect(canonicalPath);
  const exportPage = selectedLocale === 'en' ? exportPages[pageKey] : undefined;
  if (exportPage) return <EnglishExportSite page={exportPage} pageKey={pageKey}/>;
  if(selectedLocale==="en"&&pageKey===nextGenerationKitchenPath){
    const solution=nextGenerationKitchenEn;
    const why=solution.why!;
    const design=solution.designPossibilities!;
    const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:solution.faqs.map(item=>({"@type":"Question",name:item.q,acceptedAnswer:{"@type":"Answer",text:item.a}}))};
    const serviceSchema={
      "@context":"https://schema.org",
      "@type":"Service",
      name:solution.title,
      description:solution.seo?.description??solution.intro,
      url:`https://zenithporcelain.com${localizedHref("en",nextGenerationKitchenPath)}`,
      image:`https://zenithporcelain.com${solution.image}`,
      provider:{"@id":"https://zenithporcelain.com/#organization"},
      audience:[
        {"@type":"Audience",audienceType:"Architects and interior designers"},
        {"@type":"Audience",audienceType:"Contractors and project companies"},
        {"@type":"Audience",audienceType:"Kitchen manufacturers"},
      ],
      areaServed:serviceArea("yeni-nesil-mutfak-tezgahi-detaylari"),
      serviceType:solution.eyebrow,
      hasOfferCatalog:{
        "@type":"OfferCatalog",
        name:`${solution.title} applications`,
        itemListElement:solution.applications.map(name=>({"@type":"Offer",itemOffered:{"@type":"Service",name:name}})),
      },
    };
    const breadcrumb=breadcrumbSchema([{name:"Home",path:"/en"},{name:"Solutions",path:localizedHref("en","cozumler")},{name:solution.title,path:localizedHref("en",nextGenerationKitchenPath)}]);
    const englishInternalHref=(href:string)=>{
      const linkedPageKey=localizedPageKeys.find((candidate)=>`/${candidate}`===href);
      return linkedPageKey?localizedHref("en",linkedPageKey):href;
    };
    return <div className="locale-site" lang="en" dir="ltr">
      <EnglishHeader turkishHref={`/${nextGenerationKitchenPath}`}/>
      <main data-analytics-page="ready" id="main-content" data-pagefind-body><article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([serviceSchema,faqSchema,breadcrumb])}}/>
        <section className="detail-hero"><ResilientImage src={solution.image} alt={solution.imageAlt??solution.title} loading="eager" fetchPriority="high"/><div className="detail-overlay"/><div><p className="eyebrow light">{solution.eyebrow}</p><h1>{solution.title}</h1><p>{solution.intro}</p><a className="button button-light" href={whatsappProjectHref}>{solution.primaryCta}</a></div></section>
        <section className="detail-section section-shell"><div className="section-heading"><div><p className="eyebrow">Why this solution?</p><h2>{why.heading[0]}<br/><em>{why.heading[1]}</em></h2></div><p>{why.text}</p></div><div className="benefit-grid">{solution.benefits.map((benefit,index)=><div key={benefit.title}><span>0{index+1}</span><h2>{benefit.title}</h2><p>{benefit.text}</p></div>)}</div></section>
        {solution.featureMedia&&<section className="solution-feature-media detail-section section-shell" aria-labelledby="en-solution-feature-media-title"><div className="section-heading"><div><p className="eyebrow">{solution.featureMedia.eyebrow}</p><h2 id="en-solution-feature-media-title">{solution.featureMedia.heading[0]}<br/><em>{solution.featureMedia.heading[1]}</em></h2></div><p>{solution.featureMedia.description}</p></div><div className="project-grid solution-detail-media">{solution.featureMedia.items.map(item=><figure key={item.src}><ResilientImage src={item.src} alt={item.alt} loading="lazy"/><figcaption><strong>{item.title}</strong><span>{item.description}</span></figcaption></figure>)}</div></section>}
        <section className="application-band"><div className="section-shell two-col"><div><p className="eyebrow light">Applications</p><h2>{solution.applicationsHeading?.[0]}<br/><em>{solution.applicationsHeading?.[1]}</em></h2></div><ul>{solution.applications.map(item=><li key={item}>{item}</li>)}</ul></div></section>
        <section className="detail-section section-shell" aria-labelledby="en-design-possibilities-title"><div className="section-heading"><div><p className="eyebrow">{design.eyebrow}</p><h2 id="en-design-possibilities-title">{design.heading[0]}<br/><em>{design.heading[1]}</em></h2></div></div><div className="decision-grid solution-design-grid">{design.items.map((item,index)=><article key={item.title}><span>{String(index+1).padStart(2,"0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>{solution.internalLinks&&<div className="solution-context-links">{solution.internalLinks.map(link=><p key={link.href}>{link.before}<a href={englishInternalHref(link.href)}>{link.label}</a>{link.after}</p>)}</div>}</section>
        <section className="detail-section section-shell"><div className="section-heading"><div><p className="eyebrow">Application gallery</p><h2>{solution.gallery?.title}</h2></div><p>{solution.gallery?.description}</p></div><div className="project-grid solution-gallery">{nextGenerationKitchenEnMedia.map(item=><figure key={item.src}><ResilientImage src={item.src} alt={item.alt??`${item.title}: ${item.use}`} loading="lazy"/><figcaption><strong>{item.title}</strong><span>{item.description}</span></figcaption></figure>)}</div></section>
        <section className="detail-section section-shell"><div className="section-heading"><div><p className="eyebrow">Technical decision points</p><h2>What must be resolved before quotation.</h2></div></div><div className="decision-grid">{solution.decisions?.map(decision=><article key={decision.number}><span>{decision.number}</span><h3>{decision.title}</h3><p>{decision.text}</p></article>)}</div></section>
        <section className="detail-section section-shell"><div className="section-heading"><div><p className="eyebrow">Production path</p><h2>Your project moves through controlled stages.</h2></div></div><ol className="detail-process">{solution.process.map((item,index)=><li key={item}><span>{String(index+1).padStart(2,"0")}</span><p>{item}</p></li>)}</ol></section>
        <section className="faq section-shell"><div><p className="eyebrow">Frequently asked questions</p><h2>Before you decide.</h2></div><div>{solution.faqs.map(item=><details key={item.q}><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details>)}</div></section>
        <section className="sub-cta solution-final-cta"><div><p className="eyebrow light">{solution.finalCta?.eyebrow}</p><h2>{solution.finalCta?.heading[0]} <em>{solution.finalCta?.heading[1]}</em></h2></div><a className="button button-light" href={whatsappProjectHref}>{solution.finalCta?.button}</a></section>
      </article></main>
      <EnglishFooter/>
    </div>;
  }
  const c=copy[selectedLocale]; const key=titleKeys[pageKey] as keyof typeof c.title; const title=localizedEditorial(selectedLocale,pageKey)?.title||c.title[key]||c.title.home; const description=localizedEditorial(selectedLocale,pageKey)?.description || localizedDescription(selectedLocale,title);
  return <div className={localizedEditorial(selectedLocale,pageKey)?"locale-site locale-editorial-site":"locale-site"} lang={selectedLocale} dir={c.dir}>
    {selectedLocale === 'en' ? <EnglishHeader turkishHref={`/${pageKey}`}/> : <header className="locale-header"><a href={`/${selectedLocale}`}><img src="/images/zenith-porcelain-logo-clean.png" alt="Zenith Porcelain"/></a><nav>{c.nav.map((n,i)=><a key={n} href={localizedHref(selectedLocale,navPageKeys[i])}>{n}</a>)}</nav><details className="locale-mobile-menu"><summary aria-label={`${c.language} menu`}>☰</summary><div>{c.nav.map((n,i)=><a key={n} href={localizedHref(selectedLocale,navPageKeys[i])}>{n}</a>)}</div></details><div className="locale-language-switcher" role="navigation" aria-label={c.language}><a href={pageKey?`/${pageKey}`:"/"}>TR</a>{locales.map(l=><a key={l} className={l===selectedLocale?"is-active":undefined} aria-current={l===selectedLocale?"page":undefined} href={localizedHref(l,pageKey)}>{l.toUpperCase()}</a>)}</div></header>}
    <main data-analytics-page="ready" id="main-content" data-pagefind-body><section className="locale-hero"><ResilientImage src={localizedEditorial(selectedLocale,pageKey)&&pageKey==="projeler"?"/images/zenith-laminam/zenith-laminam-banyo-genel.jpg":pageImages[pageKey]||pageImages[""]} alt={`${title} | Zenith Porcelain`} loading="eager" fetchPriority="high"/><div className="locale-shade"/><div><p>{c.kicker}</p><h1>{title}</h1><span>{localizedEditorial(selectedLocale,pageKey)?.intro||description}</span><a href={whatsappProjectHref}>{c.cta} ↗</a></div></section>
    {localizedEditorial(selectedLocale,pageKey)?<LocalizedEditorialBody locale={selectedLocale} pageKey={pageKey}/>:<><section className="locale-features"><div><p>{c.why}</p><h2>{title}</h2></div>{c.features.map((f,i)=><article key={f[0]}><span>0{i+1}</span><h3>{f[0]}</h3><p>{f[1]}</p></article>)}</section>
    {selectedLocale === "en" && pageKey === "bilgi-merkezi" && <><PackagingDownloadCard /><section className="locale-services"><div><p>Buying guides</p><h2>Plan your countertop</h2></div><ul>{recoveredGuides.map(a => <li key={a.slug}><a href={`/en/guides/${a.slug}`}>{a.title}</a></li>)}</ul></section></>}
    <section className="locale-services"><div><p>{c.services}</p><h2>Zenith Porcelain</h2></div><ul>{c.list.map(x=><li key={x}>{x}</li>)}</ul></section>
    </>}<section className="locale-cta"><h2>{c.cta}</h2><a href={whatsappProjectHref}>WhatsApp · +90 850 242 59 00 ↗</a></section></main>
    {selectedLocale === 'en' ? <EnglishFooter/> : <footer className="locale-footer"><img src="/images/zenith-porcelain-logo-clean.png" alt="Zenith Porcelain"/><p>{c.footer}</p><a href="tel:+902222555400">+90 222 255 54 00</a></footer>}
  </div>
}
