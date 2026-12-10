import {test,expect} from '@playwright/test';
import {surfaces,surfaceHref} from '../../app/lib/catalog';
import evidence from '../../app/lib/surface-evidence.json' with {type:'json'};

test('117 yüzeyin kaynak kaydı vardır; 234 ürün yanıtında yalnızca doğrulanan alanlar teknik şemaya girer',async({page,request})=>{
 test.setTimeout(180000);
 expect(surfaces).toHaveLength(117);
 expect(Object.keys(evidence).sort()).toEqual(surfaces.map(s=>s.id).sort());
 expect(surfaces.filter(s=>s.evidence.verifiedFields.length)).toHaveLength(93);
 for(const en of [false,true])for(const s of surfaces){
  expect(s.evidence.source,s.id).toBe(s.source);
  const path=surfaceHref(s.id,en),response=await request.get(path);expect(response.status(),path).toBe(200);
  const parsed=await page.evaluate(html=>{
   const doc=new DOMParser().parseFromString(html,'text/html');
   const nodes=[...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(el=>{const v=JSON.parse(el.textContent||'{}');return Array.isArray(v)?v:v['@graph']||[v]});
   return {product:nodes.find(x=>x['@type']==='Product'||x['@type']==='CollectionPage'),text:doc.querySelector('#technical')?.textContent,canonical:doc.querySelector('link[rel=canonical]')?.getAttribute('href')};
  },await response.text());
  expect(parsed.canonical,path).toBe('https://zenithporcelain.com'+path);
  expect(parsed.product.name,path).toBe(`${s.brand} ${s.model}`);
  expect(parsed.product.offers,path).toBeUndefined();expect(parsed.product.aggregateRating,path).toBeUndefined();
  const expected=['thicknesses','sizes','finishLabel'].filter(x=>s.evidence.verifiedFields.includes(x)).length;
  if(s.evidence.variants){expect(parsed.product['@type'],path).toBe('CollectionPage');expect(parsed.product.mainEntity.itemListElement,path).toHaveLength(s.evidence.variants.length);continue;}
  expect(parsed.product.additionalProperty||[],path).toHaveLength(expected);
  if(expected){const sources=Array.isArray(parsed.product.subjectOf)?parsed.product.subjectOf:[parsed.product.subjectOf];expect(sources.some((x:any)=>x.url===(s.evidence.technicalDocument?.url||s.source)),path).toBe(true);expect(parsed.text,path).toContain('2026-12-10');}
  else{expect(parsed.product.subjectOf,path).toBeUndefined();expect(parsed.text,path).toContain(en?'not yet been verified':'henüz doğrulanmamıştır');}
 }
});

test('Güncel üretici seçenekleri arşivdeki yanlış kalınlıkları değiştirir; kombinasyonlar garanti edilmez',async({page})=>{
 for(const [id,thickness] of [['florim-bianco-lasa','12 mm'],['florim-tundra','6 mm'],['dekton-laurent','8 / 12 / 20 mm']]){
  await page.goto(surfaceHref(id));
  const row=page.locator('tr').filter({has:page.getByRole('rowheader',{name:'Kalınlık seçenekleri',exact:true})});
  await expect(row.getByRole('cell')).toHaveText(thickness);
  await expect(page.locator('#technical')).toContainText('tüm kombinasyonların üretildiği anlamına gelmez');
 }
 await page.goto(surfaceHref('t-one-alaska-white',true));
 await expect(page.locator('#technical')).toContainText('Manufacturer options by product code');
 await expect(page.locator('#technical')).toContainText('Kalesinterflex');
 await expect(page.locator('#technical')).toContainText('310101109149');
});

 test('12 marka rehberi mobilde taşmadan tüm yüzeyleri güncel ürün ayrıntılarına bağlar',async({page})=>{
 test.setTimeout(90000);
 await page.setViewportSize({width:390,height:844});
 for(const en of [false,true])for(const brand of [...new Set(surfaces.map(s=>s.brandId))]){
 await page.goto(`${en?'/en/brands':'/markalar'}/${brand}`);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 const cards=page.locator('.brand-surfaces article');const models=surfaces.filter(s=>s.brandId===brand);await expect(cards).toHaveCount(models.length);
 for(let i=0;i<models.length;i++){
 await expect(cards.nth(i).locator('h3')).toHaveText(models[i].model+' ↗');
 await expect(cards.nth(i).locator('a').first()).toHaveAttribute('href',surfaceHref(models[i].id,en));
 }
 }
 });

 test('Laminam teknik föy grupları renk kapsamını ve artı işaretli varyantları korur',async({page})=>{
 for(const [id,excluded] of [['laminam-hado-travertino-beige','20+'],['laminam-fokos-talco','20+'],['laminam-ossido-verderame','20+'],['laminam-pietra-di-savoia-avorio','12+']]){
  const surface=surfaces.find(s=>s.id===id)!;expect(surface.evidence.thicknessLabels).not.toContain(excluded);
 }
 await page.setViewportSize({width:390,height:844});
 for(const surface of surfaces.filter(s=>s.evidence.technicalGroups?.length)){
  await page.goto(surfaceHref(surface.id));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),surface.id).toBe(true);
  const table=page.getByRole('region',{name:'Üretici plaka grupları, yatay kaydırılabilir'});await expect(table).toHaveAttribute('tabindex','0');
  await expect(table.locator('tbody tr')).toHaveCount(surface.evidence.technicalGroups!.length);
  await expect(page.getByRole('link',{name:'Üretici teknik föyünü aç (PDF)'})).toHaveAttribute('href',surface.evidence.technicalDocument!.url);
  for(const [index,group] of surface.evidence.technicalGroups!.entries()){await expect(table.locator("tbody tr").nth(index).getByRole('link',{name:`Sayfa ${group.page} ↗`,exact:true})).toHaveAttribute('href',`${surface.evidence.technicalDocument!.url}#page=${group.page}`);}
 }
 await page.goto(surfaceHref('laminam-calacatta-oro-venato',true));
 await expect(page.locator('.rn-product-summary')).toContainText('Laminam 3 / Laminam 3+ / Laminam 5 / Laminam 5+ / Laminam 12+ / Laminam 20+');
 });
