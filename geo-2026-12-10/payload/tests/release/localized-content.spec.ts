import {test,expect} from '@playwright/test';
import {localizedPageKeys,localizedHref} from '../../app/localized-routes';
import {germanEditorial} from '../../app/localized-editorial/de';
import {spanishEditorial} from '../../app/localized-editorial/es';
import {italianEditorial} from '../../app/localized-editorial/it';
import {arabicEditorial} from '../../app/localized-editorial/ar';

const keys=localizedPageKeys.filter(key=>key!=='cozumler/yeni-nesil-mutfak-tezgahi-detaylari');
test('Dört dildeki sayfaların tamamı konuya özel metin, doğru dil, canonical ve şema sunar',async({page,request})=>{
  test.setTimeout(180000);
  const texts=new Set<string>();
  for(const locale of ['de','es','it','ar'] as const){
  const pages={de:germanEditorial,es:spanishEditorial,it:italianEditorial,ar:arabicEditorial}[locale];
  expect(Object.keys(pages).sort()).toEqual([...keys].sort());
  for(const key of keys){
    const path=localizedHref(locale,key);
    const r=await request.get(path);expect(r.status(),path).toBe(200);
    const html=await r.text();
    const parsed=await page.evaluate(html=>{
      const doc=new DOMParser().parseFromString(html,'text/html');
      return {seoTitle:doc.title,twitterTitle:doc.querySelector('meta[name="twitter:title"]')?.getAttribute('content'),lang:doc.documentElement.lang,h1:[...doc.querySelectorAll('h1')].map(x=>x.textContent),canonical:doc.querySelector('link[rel=canonical]')?.getAttribute('href'),description:doc.querySelector('meta[name=description]')?.getAttribute('content'),body:doc.querySelector('[data-localized-editorial]')?.textContent,sections:[...doc.querySelectorAll('.localized-editorial-sections section')].map(x=>x.textContent),schema:[...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(x=>{const v=JSON.parse(x.textContent||'{}');return v['@graph']||[];}),links:[...doc.querySelectorAll('.localized-related a')].map(x=>x.getAttribute('href'))};
    },html);
    const content=pages[key as keyof typeof pages];
    expect(parsed.lang,path).toBe(locale);expect(parsed.h1,path).toEqual([content.title]);
    expect(parsed.canonical,path).toBe(`https://zenithporcelain.com${path}`);
    expect(parsed.description,path).toBe(content.description);
    expect(parsed.seoTitle,path).toBe(content.seoTitle);
    expect(parsed.twitterTitle,path).toBe(content.seoTitle);
    expect(parsed.sections,path).toHaveLength(content.sections.length);
    expect(parsed.body,path).not.toContain('Technische Sicherheit');
    expect(parsed.links.every(link=>link?.startsWith(`/${locale}/`))).toBe(true);
    const webpage=parsed.schema.find(x=>x['@id']===`https://zenithporcelain.com${path}#webpage`);
    expect(webpage?.inLanguage,path).toBe(locale);
    if(key.startsWith('cozumler/')){
      const service=parsed.schema.find(x=>x['@id']===`https://zenithporcelain.com${path}#service`);
      expect(service?.provider['@id']).toBe('https://zenithporcelain.com/#organization');
    }
    texts.add(parsed.sections.join(' '));
  }
  }
  expect(texts.size).toBe(keys.length*4);
});

test('Almanca iletişim saatleri, proje kaynakları ve dil etiketli rehber bağlantıları çalışır',async({page,request})=>{
  await page.goto('/de/kontakt');
  for(const id of ['istanbul-office','eskisehir-factory','ankara-showroom','eskisehir-showroom']){
    await expect(page.locator(`[data-localized-editorial] #${id}`)).toContainText('Montag–Samstag 08:00–19:00. Sonntag geschlossen.');
  }
  await expect(page.locator('[data-localized-editorial]')).toContainText('Teksan / Adahisar ist geschlossen');
  await page.goto('/de/wissenszentrum');
  for(const a of await page.locator('[data-localized-editorial] a[hreflang]').evaluateAll(nodes=>nodes.map(x=>({href:x.getAttribute('href'),lang:x.getAttribute('hreflang'),text:x.textContent})))){
    expect((await request.get(a.href!)).status()).toBe(200);
    expect(a.text).toMatch(/Türkisch|Englisch/);
  }
  await page.goto('/de/projekte');
  await expect(page.locator('.localized-project-grid figure')).toHaveCount(3);
  expect((await request.get('/images/zenith-laminam/zenith-laminam-banyo-genel.jpg')).status()).toBe(200);
});

test('92 yerelleştirilmiş sayfanın tamamı mobilde taşmadan ve başlığı kırpmadan açılır',async({page})=>{
  test.setTimeout(180000);
  await page.setViewportSize({width:390,height:844});
  for(const path of (['de','es','it','ar'] as const).flatMap(locale=>keys.map(key=>localizedHref(locale,key)))){
    await page.goto(path);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path).toBe(true);
    const h1=await page.locator('h1').boundingBox();expect(h1).not.toBeNull();expect(h1!.y).toBeGreaterThanOrEqual(0);
    const hero=await page.locator('.locale-hero').boundingBox();expect(h1!.y+h1!.height).toBeLessThanOrEqual(hero!.y+hero!.height+1);
    const heroImage=page.locator('.locale-hero picture img');
    await expect(heroImage).toHaveAttribute('fetchpriority','high');
    await expect.poll(()=>heroImage.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    expect(await heroImage.evaluate(el=>(el as HTMLImageElement).currentSrc),path).toMatch(/\/media\/renewal\/[a-f0-9]{12}\//);
    const imageBox=await heroImage.boundingBox();expect(Math.abs(imageBox!.width-hero!.width),path).toBeLessThanOrEqual(1);expect(Math.abs(imageBox!.height-hero!.height),path).toBeLessThanOrEqual(1);
    await expect(page.locator('.locale-hero a')).toBeVisible();
  }
});

test('İspanyolca iletişim ve rehberler doğru adres ve dilleri gösterir',async({page,request})=>{
  await page.goto('/es/contacto');
  await expect(page.locator('[data-localized-editorial] #eskisehir-factory')).toContainText('Lunes–sábado 08:00–19:00. Domingo cerrado.');
  await expect(page.locator('[data-localized-editorial]')).toContainText('Teksan / Adahisar está cerrada');
  await page.goto('/es/centro-de-conocimiento');
  for(const a of await page.locator('[data-localized-editorial] a[hreflang]').evaluateAll(nodes=>nodes.map(x=>({href:x.getAttribute('href'),text:x.textContent})))){
    expect((await request.get(a.href!)).status()).toBe(200);expect(a.text).toMatch(/turco|inglés/);
  }
});

test('Çerez tercihleri dört dilde anlaşılır; showroom bağlantısı sayfanın dilini korur',async({page})=>{
  for(const [path,settings,region,reject] of [
    ['/de','Cookie-Einstellungen','Einwilligung für Analyse-Cookies','Ablehnen'],
    ['/es','Preferencias de cookies','Preferencias de cookies de análisis','Rechazar'],
    ['/it','Preferenze cookie','Preferenze per i cookie di analisi','Rifiuta'],
    ['/ar','تفضيلات ملفات تعريف الارتباط','تفضيلات ملفات تعريف الارتباط التحليلية','رفض'],
  ]){
    await page.goto(path);await expect(page.getByRole('button',{name:settings,exact:true})).toBeVisible();
    const banner=page.getByRole('region',{name:region,exact:true});await expect(banner).toBeVisible();
    await banner.getByRole('button',{name:reject,exact:true}).click();await expect(banner).toHaveCount(0);
    const showroom=await page.locator('.zp-mobile-dock a').nth(1).getAttribute('href');expect(showroom).toMatch(new RegExp(`^${path}/`));
  }
});

 test('İtalyanca ve Arapça ziyaret saatleri ile Arapça sayı yönleri doğrulanır',async({page})=>{
 for(const locale of ['it','ar'] as const){
 await page.goto(localizedHref(locale,'iletisim'));
 for(const id of ['istanbul-office','eskisehir-factory','ankara-showroom','eskisehir-showroom']){
 const location=page.locator(`[data-localized-editorial] #${id}`);
 await expect(location).toContainText('08:00–19:00');
 await expect(location.locator('address')).toHaveAttribute('dir','ltr');
 await expect(location.locator('bdi')).toHaveAttribute('dir','ltr');
 }
 if(locale==='ar')await expect(page.locator('html')).toHaveAttribute('dir','rtl');
 }
 });
