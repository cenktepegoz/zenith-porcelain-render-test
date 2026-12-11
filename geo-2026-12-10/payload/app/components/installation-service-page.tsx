import company from '../company-data.json';
import Navbar from './navbar';
import Footer from './footer';
import {EnglishHeader,EnglishFooter} from './english-export-site';
import {installationContent,installationPaths,installationImage,type InstallationLocale} from '../installation-service';
import styles from '../installation-service.module.css';

export default function InstallationServicePage({locale}:{locale:InstallationLocale}){
  const c=installationContent[locale],en=locale==='en',base='https://zenithporcelain.com';
  const whatsapp=`https://wa.me/908502425900?text=${encodeURIComponent(c.message)}`;
  const schema=[{'@context':'https://schema.org','@type':'Service',name:c.title,description:c.description,url:base+installationPaths[locale],image:base+installationImage,provider:{'@id':base+'/#organization'}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{name:c.home,url:en?'/en':'/'},{name:c.parent,url:c.parentPath},{name:c.label,url:installationPaths[locale]}].map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:base+item.url}))}];
  return <div className={`${styles.page} ${en?'locale-site export-site':''}`} lang={locale}>
    {en?<EnglishHeader turkishHref={installationPaths.tr}/>:<Navbar brandEnglishHref={installationPaths.en}/>}
    <main data-analytics-page="ready" id="main-content" data-pagefind-body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
      <header className={styles.hero}>
        <nav className={styles.breadcrumbs} aria-label={en?'Breadcrumb':'İçerik yolu'}><a href={en?'/en':'/'}>{c.home}</a><span aria-hidden="true">/</span><a href={c.parentPath}>{c.parent}</a><span aria-hidden="true">/</span><span>{c.label}</span></nav>
        <div className={styles.heroGrid}><div><p className={styles.eyebrow}>{c.eyebrow}</p><h1>{c.heading}</h1><p className={styles.intro}>{c.intro}</p><a className={styles.button} href={whatsapp} target="_blank" rel="noopener noreferrer">{c.cta} <span aria-hidden="true">↗</span></a></div><figure><img src={installationImage} alt={c.alt} width="1448" height="1086" fetchPriority="high"/><figcaption>{c.caption}</figcaption></figure></div>
      </header>
      <section className={styles.statement}><p className={styles.eyebrow}>{en?'Our priority':'Önceliğimiz'}</p><h2>{c.statement}</h2><p>{c.statementBody}</p></section>
      <section className={styles.section}><div className={styles.split}><h2>{c.whyTitle}</h2><p>{c.whyBody}</p></div><div className={styles.process}><h2>{c.processTitle}</h2><ol>{c.steps.map((s,i)=><li key={s.title}><span className={styles.number} aria-hidden="true">{String(i+1).padStart(2,'0')}</span><div><h3>{s.title}</h3><p>{s.text}</p><p className={styles.result}>{s.result}</p></div></li>)}</ol></div></section>
      <section className={`${styles.section} ${styles.readiness}`}><div><p className={styles.eyebrow}>{en?'Before the site visit':'Saha hazırlığı'}</p><h2>{c.readinessTitle}</h2><p>{c.readinessIntro}</p></div><ul>{c.checklist.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section className={styles.section}><div className={styles.split}><h2>{c.supportTitle}</h2><div><p>{c.supportBody}</p><a className={styles.textLink} href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: +90 850 242 59 00 ↗</a></div></div><aside className={styles.note}><h3>{c.scopeTitle}</h3><p>{c.scopeBody}</p><p>{company.scope[locale]}</p></aside></section>
      <section className={styles.section}><h2>{c.resourceTitle}</h2><div className={styles.resources}>{c.resources.map(r=><a key={r.href} href={r.href}><h3>{r.title}</h3><p>{r.text}</p><span aria-hidden="true">↗</span></a>)}</div></section>
      <section className={`${styles.section} ${styles.faq}`}><h2>{c.faqTitle}</h2>{c.faqs.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
      <section className={styles.closing}><h2>{c.closingTitle}</h2><p>{c.closingText}</p><div className={styles.actions}><a className={styles.button} href={whatsapp} target="_blank" rel="noopener noreferrer">{c.cta} ↗</a><a className={styles.textLink} href="tel:+902222555400">{c.phone}: +90 222 255 54 00</a></div></section>
    </main>{en?<EnglishFooter/>:<Footer/>}
  </div>;
}
