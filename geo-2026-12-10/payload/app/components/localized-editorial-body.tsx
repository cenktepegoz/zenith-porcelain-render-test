import company from '../company-data.json';
import {localizedHref, type Locale, type LocalizedPageKey} from '../localized-routes';
import {localizedEditorial} from '../localized-editorial';
import {serviceArea} from '../company-schema';
import {breadcrumbSchema} from '../seo';

const ui={
  de:{home:'Startseite',solutions:'Lösungen',related:'Passende Informationen',scope:'Aufmaß, Montage und Versand',scopeText:`Vor-Ort-Aufmaß und Montage von Küchenarbeitsplatten bieten wir in ${company.countertopServiceCities.join(', ')} an. Waschbecken, Tische und Tischplatten können innerhalb der Türkei versandt werden. Export, Transport und Montage am Bestimmungsort werden projektbezogen schriftlich vereinbart.`,locations:'Standorte und Besuchszeiten',hours:'Montag–Samstag',closed:'Sonntag geschlossen.',oldFactory:'Der frühere Standort Teksan / Adahisar ist geschlossen. Das Werk befindet sich an der Osmangazi Caddesi No:48.',sample:'Bitte klären Sie vor Ihrer Anreise die Verfügbarkeit des gewünschten Musters.',map:'Karte öffnen',legal:'Rechtliche Unternehmensidentität',registration:'Erstregistrierung',phone:'Zentrale Telefonnummer',message:'WhatsApp-Gespräch öffnen',language:'Projektanfragen werden auf Türkisch oder Englisch abgestimmt.',references:'Ausgeführte Anwendungen und weiterführende Dokumente',projectLink:'Laminam-Anwendungen: Fertigung und Anwendung durch Zenith (Türkisch)',projectCaption:'Laminam bezeichnet das Material. Fertigung und Anwendung: Zenith Porcelain. Die Fotos zeigen unterschiedliche Anwendungen.',resources:[['Aufmaß- und Montagehandbuch (Türkisch)','/bilgi-merkezi/porselen-tezgah-olcu-kroki-montaj-rehberi','tr'],['Materialvergleich: Porzellan, Quarz und Granit (Englisch)','/en/guides/porcelain-quartz-granite-comparison','en'],['Verpackungs- und Handhabungsrichtlinie (Englisch)','/en/resources/porcelain-packaging-handling-standard','en']]},
  es:{home:'Inicio',solutions:'Soluciones',related:'Información relacionada',scope:'Medición, montaje y envío',scopeText:`Ofrecemos medición y montaje presencial de encimeras de cocina en ${company.countertopServiceCities.join(', ')}. Los lavabos, mesas y tableros se pueden enviar dentro de Turquía. La exportación, el transporte y el montaje en destino se acuerdan por escrito para cada proyecto.`,locations:'Ubicaciones y horarios de visita',hours:'Lunes–sábado',closed:'Domingo cerrado.',oldFactory:'La antigua ubicación de Teksan / Adahisar está cerrada. La fábrica actual se encuentra en Osmangazi Caddesi No:48.',sample:'Confirme la disponibilidad de la muestra deseada antes de viajar.',map:'Abrir mapa',legal:'Identidad jurídica de la empresa',registration:'Registro inicial',phone:'Teléfono central',message:'Abrir conversación en WhatsApp',language:'Las consultas de proyecto se coordinan en turco o inglés.',references:'Aplicaciones realizadas y documentación relacionada',projectLink:'Aplicaciones de Laminam: fabricación y aplicación de Zenith (turco)',projectCaption:'Laminam identifica el material. Fabricación y aplicación: Zenith Porcelain. Las fotografías muestran distintas aplicaciones.',resources:[['Manual de medición y montaje (turco)','/bilgi-merkezi/porselen-tezgah-olcu-kroki-montaj-rehberi','tr'],['Comparación de porcelánico, cuarzo y granito (inglés)','/en/guides/porcelain-quartz-granite-comparison','en'],['Norma de embalaje y manipulación (inglés)','/en/resources/porcelain-packaging-handling-standard','en']]},
};
const locationNames:Record<string,Record<string,string>>={
  de:{'istanbul-office':'Hauptbüro İstanbul','eskisehir-factory':'Werk Eskişehir','ankara-showroom':'Showroom Ankara','eskisehir-showroom':'Showroom Eskişehir'},
  es:{'istanbul-office':'Oficina central İstanbul','eskisehir-factory':'Fábrica Eskişehir','ankara-showroom':'Showroom Ankara','eskisehir-showroom':'Showroom Eskişehir'},
};
const projectPhotos=[
  {stem:'zenith-laminam-banyo-genel',alt:{de:'Laminam-Oberflächen an Waschbecken, Möbelfronten, Wand und Boden im Bad',es:'Superficies Laminam en lavabo, frentes de muebles, pared y suelo de un baño'}},
  {stem:'zenith-laminam-mutfak-tezgahi',alt:{de:'Helle Laminam-Arbeitsplatte mit Kochfeld und Küchenrückwand',es:'Encimera clara de Laminam con placa de cocción y frente de cocina'}},
  {stem:'zenith-laminam-ada-kenar-detayi',alt:{de:'Kantendetail einer Laminam-Kücheninsel über einem dunklen Unterbau',es:'Detalle del canto de una isla de cocina Laminam sobre una base oscura'}},
];

export default function LocalizedEditorialBody({locale,pageKey}:{locale:Locale;pageKey:LocalizedPageKey}){
  const page=localizedEditorial(locale,pageKey);
  if(!page||!(locale in ui))return null;
  const language=locale as keyof typeof ui;
  const t=ui[language];
  const canonical=`https://zenithporcelain.com${localizedHref(locale,pageKey)}`;
  const isService=pageKey.startsWith('cozumler/');
  const webType=pageKey==='kurumsal-profil'?'ProfilePage':pageKey==='iletisim'?'ContactPage':pageKey==='projeler'||pageKey==='koleksiyonlar'?'CollectionPage':'WebPage';
  const org={'@id':company.organization['@id']};
  const graph=[{'@type':webType,'@id':`${canonical}#webpage`,url:canonical,name:page.title,description:page.description,inLanguage:locale,dateModified:'2026-12-10',about:org,publisher:org,...(isService?{mainEntity:{'@id':`${canonical}#service`}}:pageKey==='kurumsal-profil'?{mainEntity:org}:{})},
    ...(isService?[{'@type':'Service','@id':`${canonical}#service`,name:page.title,description:page.intro,url:canonical,provider:org,areaServed:serviceArea(pageKey.replace(/^cozumler\//,''))}]:[]),
    breadcrumbSchema([{name:t.home,path:localizedHref(locale,'')},...(pageKey.startsWith('cozumler/')?[{name:t.solutions,path:localizedHref(locale,'cozumler')}]:[]),...(pageKey?[{name:page.title,path:localizedHref(locale,pageKey)}]:[])])];
  return <article className="localized-editorial section-shell" data-localized-editorial={locale}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}}/>
    <div className="localized-editorial-sections">{page.sections.map(section=><section key={section.heading}><h2>{section.heading}</h2><p>{section.text}</p></section>)}</div>
    {pageKey==='projeler'&&<section><h2>{t.references}</h2><div className="localized-project-grid">{projectPhotos.map(image=><figure key={image.stem}><img src={`/images/zenith-laminam/${image.stem}.jpg`} alt={image.alt[language]} loading="lazy"/><figcaption>{t.projectCaption}</figcaption></figure>)}</div><p><a href="/projeler/laminam-porselen-uygulamalari" lang="tr">{t.projectLink} ↗</a></p></section>}
    {pageKey==='bilgi-merkezi'&&<section><h2>{t.references}</h2><ul>{t.resources.map(([label,href,lang])=><li key={href}><a href={href} hrefLang={lang}>{label} ↗</a></li>)}</ul></section>}
    {(pageKey==='iletisim'||pageKey==='kurumsal-profil')&&<>
      {pageKey==='kurumsal-profil'&&<section><h2>{t.legal}</h2><p>{company.organization.legalName}</p><dl>{company.organization.identifier.map(item=><div key={item.propertyID}><dt>{item.propertyID}</dt><dd>{item.value}</dd></div>)}<div><dt>{t.registration}</dt><dd><time dateTime={company.organization.foundingDate}>{company.organization.foundingDate}</time></dd></div></dl></section>}
      <section id="showrooms"><h2>{t.locations}</h2><div className="localized-locations">{company.locations.map(location=><section id={location.id} key={location.id}><h3>{locationNames[language][location.id]}</h3><address>{location.address.streetAddress}<br/>{location.address.addressLocality} / {location.address.addressRegion}, Türkiye</address><p>{t.hours} {company.visitingHours.opens}–{company.visitingHours.closes}. {t.closed}</p><p>{t.sample}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.address.streetAddress} ${location.address.addressLocality} ${location.address.addressRegion}`)}`} target="_blank" rel="noreferrer">{t.map} ↗</a></section>)}</div><p>{t.oldFactory}</p></section>
      <section><h2>{t.phone}</h2><p><a href={`tel:${company.organization.telephone.replaceAll(' ','')}`}>{company.organization.telephone}</a><br/><a href={`mailto:${company.organization.email}`}>{company.organization.email}</a><br/><a href="https://wa.me/908502425900">{t.message}: {company.whatsapp} ↗</a></p><p>{t.language}</p></section>
    </>}
    <section className="localized-scope"><h2>{t.scope}</h2><p>{t.scopeText}</p></section>
    <nav className="localized-related" aria-label={t.related}><h2>{t.related}</h2><ul>{page.links.map(key=><li key={key}><a href={localizedHref(locale,key)}>{localizedEditorial(locale,key)?.title||key} ↗</a></li>)}</ul></nav>
  </article>;
}
