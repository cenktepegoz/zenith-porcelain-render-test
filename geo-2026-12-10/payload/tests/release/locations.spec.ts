import {test,expect} from '@playwright/test';
import company from '../../app/company-data.json' with {type:'json'};
import {locationIds,companyLocation,locationDetails,locationHref,locationAlternates} from '../../app/location-pages';

test('Sekiz lokasyon sayfası adres, saat, kimlik, canonical ve dil karşılığını aynı veriden sunar',async({page,request})=>{
 for(const en of [false,true])for(const id of locationIds){
  const loc=companyLocation(id),path=locationHref(id,en);expect((await page.goto(path))?.status(),path).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang',en?'en':'tr');
  await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('h1')).toHaveText('Zenith Porcelain '+(en?locationDetails[id].en:locationDetails[id].tr));
  await expect(page.locator('main address')).toContainText(loc.address.streetAddress);await expect(page.locator('main')).toContainText(en?company.visitingHours.en:company.visitingHours.tr);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://zenithporcelain.com'+path);
  for(const [lang,href] of Object.entries(locationAlternates(id)))await expect(page.locator(`link[hreflang="${lang}"]`)).toHaveAttribute('href',href);
  const graph=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>{const v=JSON.parse(n.textContent||'{}');return v['@graph']||[v]}));
  const locations=graph.filter(n=>n['@type']==='LocalBusiness');expect(locations,path).toHaveLength(1);const entity=locations[0];expect(entity['@id']).toBe(loc['@id']);expect(entity.url).toBe(loc.url);expect(entity.address).toEqual(loc.address);expect(entity.parentOrganization['@id']).toBe(company.organization['@id']);
  expect(entity.openingHoursSpecification[0].opens).toBe('08:00');expect(entity.openingHoursSpecification[0].closes).toBe('19:00');expect(entity.openingHoursSpecification[0].dayOfWeek).toHaveLength(6);expect(entity.geo).toBeUndefined();expect(entity.aggregateRating).toBeUndefined();
  const webpage=graph.find(n=>n['@id']==='https://zenithporcelain.com'+path+'#webpage');expect(webpage.mainEntity['@id']).toBe(loc['@id']);
  if(id==='eskisehir-factory')await expect(page.locator('main')).toContainText(en?'permanently closed':'tamamen kapalıdır');
  await page.locator('.zn-language summary').click();await expect(page.locator(`.zn-language a[data-language-to=${en?'tr':'en'}]`)).toHaveAttribute('href',locationHref(id,!en));
  for(const link of await page.locator('main a[href*="/lokasyonlar/"],main a[href*="/en/locations/"]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!)))expect((await request.get(link)).status(),link).toBe(200);
 }
 expect((await request.get('/lokasyonlar/uydurma-subesi')).status()).toBe(404);expect((await request.get('/en/locations/nonexistent-branch')).status()).toBe(404);
});

test('Lokasyon sayfaları mobilde taşmaz ve iletişim dizinlerinden bulunur',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 for(const en of [false,true]){
  for(const entry of en?['/en/contact','/en/company-profile']:['/iletisim','/kurumsal-profil']){await page.goto(entry);for(const id of locationIds)expect(await page.locator(`main a[href="${locationHref(id,en)}"]`).count(),entry).toBeGreaterThan(0);}
  for(const id of locationIds){await page.goto(locationHref(id,en));expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await expect(page.getByRole('link',{name:en?'Get directions ↗':'Yol tarifi al ↗'})).toBeVisible();}
 }
});

test('Makine profili ve AI profili lokasyonların yeni sayfalarına bağlanır; ürün sayfasında ilgisiz şube şeması yoktur',async({page,request})=>{
 const profile=await(await request.get('/zenith-porcelain-company-profile.json')).json(),full=await(await request.get('/llms-full.txt')).text();
 for(const id of locationIds){expect(profile['@graph'].find((x:any)=>x['@id']===companyLocation(id)['@id']).url).toBe('https://zenithporcelain.com'+locationHref(id));expect(full).toContain('Canonical location: https://zenithporcelain.com'+locationHref(id));}
 await page.goto('/urunler/dekton-laurent');const count=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>{const x=JSON.parse(n.textContent||'{}');return x['@graph']||[x]}).filter(x=>x['@type']==='LocalBusiness').length);expect(count).toBe(0);
});
