import MediaAttribution from "./media-attribution";
import {capabilityResource} from '../capability-resource';
import {LocationDirectory} from './location-directory';
import EditorialNavigation from "./editorial-navigation";
import type { ReactNode } from 'react';
import TableCatalog from './table-catalog';
import { EnglishTableDetails } from './porcelain-table-details';
import { exportPages, exportWhatsApp, type ExportPage } from '../english-export-data';
import { localizedHref, type LocalizedPageKey } from '../localized-routes';
import { recoveredGuides } from '../en/guides/guide-data';
import ExportInquiryForm from './export-inquiry-form';
import PackagingDownloadCard from './packaging-download-card';
import InstallationServiceCard from './installation-service-card';
import { packagingResource } from '../packaging-resource';
import '../export.css';

const navigation = [['Solutions','/en/solutions'],['Brands','/en/brands'],['Export & OEM','/en/export-oem'],['Technology','/en/production-technologies'],['Applications','/en/projects'],['Company','/en/company-profile'],['Downloads',packagingResource.path],['Contact','/en/contact']];

export function EnglishHeader({ turkishHref = '/' }: { turkishHref?: string }) {
  return <EditorialNavigation english turkishHref={turkishHref}/>;
}

export function EnglishFooter() {
  return <footer className="export-footer"><div className="export-footer-grid">
    <div><h2>Zenith Porcelain</h2><p>Fabrication of purchased slabs into project-specific surfaces and components.</p><a href="/en/company-profile">Company profile</a><a href="/en/export-oem">Export & OEM</a><a href="/en/installation-planning-support">Installation planning & support</a><a href="/en/professionals">Technical documentation requests</a><a href="/en/about">About Zenith</a><a href="/en/collections">Collections</a><a href="/en/sustainability">Sustainability</a><a href="/en/knowledge-centre">Knowledge centre</a></div>
    <div><h3>Technical downloads</h3><a href="/en/resources">All technical resources</a><a href={packagingResource.path}>Packaging &amp; Handling Standard</a><a href={packagingResource.pdf} download={packagingResource.filename}>Download packaging guide (English PDF)</a><h3>Factory · Eskişehir</h3><address>75. Yıl OSB, Osmangazi Cad. No:48<br/>Odunpazarı, Eskişehir, Türkiye</address><h3>Head office · İstanbul</h3><address>Esentepe Mah., Büyükdere Cad., Levent 199<br/>No:199, İç Kapı No:6, Şişli, İstanbul, Türkiye</address></div>
    <div id="showrooms"><h3>Showrooms</h3><address>Siteler, Koçak Sk. No:4, 06160<br/>Altındağ, Ankara, Türkiye</address><address>Bülent Ecevit Blv. No:16, Batıkent, 26180<br/>Tepebaşı, Eskişehir, Türkiye</address><p>Contact us to arrange a visit.</p></div>
    <div><h3>Contact</h3><a href={exportWhatsApp} target="_blank" rel="noopener noreferrer">WhatsApp: +90 850 242 59 00</a><a href="tel:+902222555400">Phone: +90 222 255 54 00</a><a href="mailto:info@zenithporcelain.com">info@zenithporcelain.com</a><a href="https://www.linkedin.com/company/zenith-porcelain" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://www.instagram.com/zenith_porcelain/" target="_blank" rel="noopener noreferrer">Instagram</a></div>
  </div><div className="export-footer-bottom"><span>© 2026 Zenith Porcelain</span><a href="/hukuki/gizlilik-politikasi">Privacy policy (Turkish)</a><a href="/hukuki/cerez-politikasi">Cookie policy (Turkish)</a><a href="#top">Back to top ↑</a></div></footer>;
}

function SolutionCards() {
  return <section className="export-section" aria-labelledby="export-solutions-heading"><p className="export-eyebrow">Choose your application</p><h2 id="export-solutions-heading">From individual pieces to OEM components.</h2><div className="export-cards">{Object.entries(exportPages).filter(([key]) => key.startsWith('cozumler/')).map(([key,page]) => <a className="export-card" href={localizedHref('en',key as LocalizedPageKey)} key={key}><img src={page!.image} alt={page!.alt} width="640" height="420" loading="lazy"/><div><h3>{page!.title}</h3><p>{page!.intro}</p><span>Explore the solution →</span></div></a>)}</div></section>;
}

function ReferenceGallery() {
  return <section className="export-section"><p className="export-eyebrow">Material and detail</p><h2>Application references.</h2><div className="export-cards">{[
    ['/images/projects/3mm-porselen-mobilya-saloni.jpg','Saloni furniture','Saloni furniture imagery showing coordinated surfaces and furniture proportions.'],
    ['/images/zenith-hero-kitchen-1800.jpg','Kitchen surfaces','A kitchen application reference for island, worktop and visible edge discussions.'],
    ['/images/zenith-porcelain-bathroom-1400.jpg','Bathroom surfaces','A bathroom application reference for countertop, basin and cabinetry coordination.'],
  ].map(([src,title,caption]) => <figure className="export-card" key={src}><img src={src} alt={caption} width="640" height="420" loading="lazy"/><figcaption><h3>{title}</h3><p>{caption}</p><MediaAttribution src={src} en/></figcaption></figure>)}</div></section>;
}

export default function EnglishExportSite({ page, pageKey, exportCenter = false }: { page: ExportPage; pageKey?: LocalizedPageKey; exportCenter?: boolean }) {
  const pathname = exportCenter ? '/en/export-oem' : localizedHref('en',pageKey ?? '');
  const showCards = exportCenter || pageKey === '' || pageKey === 'cozumler';
  const showForm = exportCenter || pageKey === 'iletisim';
  const product = pageKey?.startsWith('cozumler/');
  const capabilityDocument={'@context':'https://schema.org','@type':'DigitalDocument','@id':'https://zenithporcelain.com'+capabilityResource.pdf,url:'https://zenithporcelain.com'+capabilityResource.pdf,name:capabilityResource.title,inLanguage:'en',encodingFormat:'application/pdf',version:capabilityResource.version,dateModified:capabilityResource.reviewed,publisher:{'@id':'https://zenithporcelain.com/#organization'}};
  const schema = [...((exportCenter||pageKey==='kurumsal-profil'||pageKey==='profesyoneller')?[capabilityDocument]:[]),{ '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement: [ { '@type':'ListItem', position:1, name:'Home', item:'https://zenithporcelain.com/en' }, ...(pathname === '/en' ? [] : [{ '@type':'ListItem', position:2, name:page.title, item:`https://zenithporcelain.com${pathname}` }])] }, ...(product || exportCenter ? [{ '@context':'https://schema.org', '@type':'Service', name:page.title, description:page.description, url:`https://zenithporcelain.com${pathname}`, provider:{ '@id':'https://zenithporcelain.com/#organization' } }] : [])];
  let additional: ReactNode = null;
  if (pageKey === 'kurumsal-profil' || pageKey === 'hakkimizda') additional = <section className="export-section"><h2>Independent company coverage.</h2><p>Read the reporting from the Eskişehir Chamber of Industry and Ekonomim about Zenith Porcelain’s European market ambitions. These articles describe company plans; they are not a substitute for project references or product certification.</p><div className="export-actions"><a href="https://www.eso.org.tr/zenith-porcelain-avrupa-pazarinda-buyumeyi-hedefliyor" target="_blank" rel="noopener noreferrer">Eskişehir Chamber of Industry (Turkish) ↗</a><a href="https://www.ekonomim.com/sehirler/zenith-porcelaincenk-tepegoz-avrupa-pazarinda-buyumeyi-hedefliyoruz-haberi-900744" target="_blank" rel="noopener noreferrer">Ekonomim (Turkish) ↗</a></div></section>;
  return <div className="locale-site export-site" lang="en"><EnglishHeader turkishHref={exportCenter ? '/profesyoneller' : `/${pageKey ?? ''}`}/><main data-analytics-page="ready" id="main-content" data-pagefind-body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html:JSON.stringify(schema).replace(/</g,'\\u003c') }}/>
    <section className="locale-hero export-hero"><img src={page.image} alt={page.alt} width="1800" height="1200" fetchPriority="high"/><div className="locale-shade"/><div><p>Porcelain fabrication · Türkiye</p><h1>{page.title}</h1><span>{page.intro}</span><a href={showForm ? '#export-inquiry' : '/en/export-oem#export-inquiry'}>Discuss your project</a></div></section>
    {pageKey === "cozumler/porselen-masa-ve-sehpalar" && <TableCatalog locale="en" />}
    <section className="export-section"><div className="export-copy-grid">{page.sections.map(section => <article key={section.title}><h2>{section.title}</h2><p>{section.text}</p>{section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}</article>)}</div></section>
    {(exportCenter || pageKey === '' || pageKey === 'profesyoneller' || pageKey === 'kurumsal-profil' || pageKey === 'uretim-teknolojileri') && <PackagingDownloadCard />}
    {(exportCenter || pageKey === '' || pageKey === 'cozumler' || pageKey === 'profesyoneller') && <InstallationServiceCard locale="en" />}
    {showCards && <><SolutionCards/><section className="export-section"><h2>Integrating appliances into the surface?</h2><p>Read our existing guide to the design and compatibility decisions behind next-generation kitchen countertop details.</p><a className="export-secondary" href="/en/solutions/next-generation-kitchen-countertop-details">Explore next-generation kitchen details →</a></section></>}
    {(pageKey === 'projeler' || pageKey === 'cozumler/3-mm-porselen-mobilya-kaplama') && <ReferenceGallery/>}
    {pageKey === 'cozumler/porselen-masa-ve-sehpalar' && <EnglishTableDetails/>}
    {additional}
    {(pageKey==='iletisim'||pageKey==='kurumsal-profil')&&<LocationDirectory en/>}
    {(exportCenter || pageKey === 'kurumsal-profil' || pageKey === 'profesyoneller') && <section className="export-section"><h2>Download the capability profile.</h2><p>A two-page English overview of our fabrication scope, equipment, company identity and export enquiry checklist. It is a company introduction, not a product certificate.</p><a className="export-button" href={capabilityResource.pdf} download>Download company profile (PDF)</a><p>{capabilityResource.code} · Revision {capabilityResource.version} · Facts reviewed: {capabilityResource.reviewed}</p></section>}
    {(pageKey === 'profesyoneller' || exportCenter) && <section className="export-section export-resources"><h2>Evaluate the complete fabrication scope.</h2><p>Start with our <a href="/en/company-profile">company profile</a> and <a href="/en/production-technologies">production capabilities</a>. For a comparable proposal, use the checklists below.</p><div className="export-actions">{recoveredGuides.map(guide => <a key={guide.slug} href={`/en/guides/${guide.slug}`}>{guide.title} →</a>)}</div></section>}
    {showForm ? <ExportInquiryForm/> : <section className="export-section export-closing"><h2>Turn the idea into a technical brief.</h2><p>Send the destination, quantity and component details. We will review the scope before confirming feasibility or commercial terms.</p><a className="export-button" href="/en/export-oem#export-inquiry">Prepare an export enquiry</a><a className="export-secondary" href="/en/production-technologies">Explore our production capabilities →</a></section>}
  </main><EnglishFooter/></div>;
}
