import {test,expect} from '@playwright/test';
import {surfaces,surfaceHref} from '../../app/lib/catalog';
import evidence from '../../app/lib/surface-evidence.json' with {type:'json'};

test('117 yüzeyin kaynak kaydı vardır; 234 ürün yanıtında yalnızca doğrulanan alanlar teknik şemaya girer',async({page,request})=>{
 test.setTimeout(180000);
 expect(surfaces).toHaveLength(117);
 expect(Object.keys(evidence).sort()).toEqual(surfaces.map(s=>s.id).sort());
 expect(surfaces.filter(s=>s.evidence.verifiedFields.length)).toHaveLength(39);
 for(const en of [false,true])for(const s of surfaces){
  expect(s.evidence.source,s.id).toBe(s.source);
  const path=surfaceHref(s.id,en),response=await request.get(path);expect(response.status(),path).toBe(200);
  const parsed=await page.evaluate(html=>{
   const doc=new DOMParser().parseFromString(html,'text/html');
   const nodes=[...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(el=>{const v=JSON.parse(el.textContent||'{}');return Array.isArray(v)?v:v['@graph']||[v]});
   return {product:nodes.find(x=>x['@type']==='Product'),text:doc.querySelector('#technical')?.textContent,canonical:doc.querySelector('link[rel=canonical]')?.getAttribute('href')};
  },await response.text());
  expect(parsed.canonical,path).toBe('https://zenithporcelain.com'+path);
  expect(parsed.product.name,path).toBe(`${s.brand} ${s.model}`);
  expect(parsed.product.offers,path).toBeUndefined();expect(parsed.product.aggregateRating,path).toBeUndefined();
  const expected=['thicknesses','sizes','finishLabel'].filter(x=>s.evidence.verifiedFields.includes(x)).length;
  expect(parsed.product.additionalProperty||[],path).toHaveLength(expected);
  if(expected){expect(parsed.product.subjectOf.url,path).toBe(s.source);expect(parsed.text,path).toContain('2026-12-10');}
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
 await expect(page.locator('#technical')).toContainText('archive information; current confirmation required');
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
