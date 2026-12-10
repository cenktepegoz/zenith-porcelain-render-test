import {test,expect} from '@playwright/test';
import {surfaces,surfaceHref} from '../../app/lib/catalog';
import {readFileSync} from 'node:fs';
test('Kale options keep brands, product codes and exact combinations distinct in HTML and schema',async({page})=>{
 for(const en of [false,true]){
 await page.goto(surfaceHref('t-one-alaska-white',en));const rows=page.locator('[data-manufacturer-sku]');await expect(rows).toHaveCount(2);
 await expect(page.locator('[data-manufacturer-sku="310101109149"]')).toContainText('T-One');await expect(page.locator('[data-manufacturer-sku="310101109149"]')).toContainText('1620 × 3230 mm');await expect(page.locator('[data-manufacturer-sku="310101109149"]')).toContainText('12 mm');
 await expect(page.locator('[data-manufacturer-sku="310101109146"]')).toContainText('Kalesinterflex');await expect(page.locator('[data-manufacturer-sku="310101109146"]')).toContainText('1600 × 3200 mm');await expect(page.locator('[data-manufacturer-sku="310101109146"]')).toContainText('6 mm');
 const nodes=await page.locator('script[type="application/ld+json"]').evaluateAll(els=>els.flatMap(el=>{const x=JSON.parse(el.textContent||'{}');return Array.isArray(x)?x:x['@graph']||[x]}));const collection=nodes.find(n=>n['@type']==='CollectionPage');expect(collection.mainEntity['@type']).toBe('ItemList');const items=collection.mainEntity.itemListElement.map((x:any)=>x.item);expect(items.map((x:any)=>[x.sku,x.brand.name,x.depth.value])).toEqual([['310101109149','T-One',12],['310101109146','Kalesinterflex',6]]);expect(nodes.some(x=>x['@type']==='ProductGroup')).toBe(false);for(const item of items){expect(item.offers).toBeUndefined();expect(item.aggregateRating).toBeUndefined();expect(item.subjectOf.url).toContain(item.sku);}
 }
});
test('Excluded inconsistent or small-format manufacturer records are absent from all sixteen option lists',async({page,request})=>{
 const reviewed=JSON.parse(readFileSync('../../geo-2026-12-10/verification/kale-variant-evidence.json','utf8'));const excluded=new Set(reviewed.excluded.map((r:{sku:string})=>r.sku));expect(excluded.has('310101113350')).toBe(true);expect(excluded.has('310101113908')).toBe(true);
 for(const s of surfaces.filter(s=>s.evidence.variants)){
  const response=await request.get(surfaceHref(s.id));const html=await response.text();const result=await page.evaluate(html=>{const doc=new DOMParser().parseFromString(html,'text/html');const nodes=[...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(el=>{const x=JSON.parse(el.textContent||'{}');return Array.isArray(x)?x:[x]});const c=nodes.find(x=>x['@type']==='CollectionPage');return {htmlCodes:[...doc.querySelectorAll('[data-manufacturer-sku]')].map(el=>el.getAttribute('data-manufacturer-sku')),schemaCodes:c.mainEntity.itemListElement.map((x:any)=>x.item.sku)};},html);expect(result.htmlCodes).toEqual(result.schemaCodes);for(const code of result.htmlCodes)expect(excluded.has(code||""),code||"missing code").toBe(false);
 }
});
test('Regional source scope and nominal versus manufacturing size remain explicit',async({page})=>{
 for(const en of [false,true]){await page.goto(surfaceHref('dekton-nara',en));await expect(page.locator('#technical')).toContainText('Velvet');await expect(page.locator('#technical')).toContainText(en?'manufacturer’s UK page':'Birleşik Krallık sayfasıdır');await expect(page.locator('#technical')).toContainText(en?'separate confirmation':'ayrıca teyit edilir');
 await page.goto(surfaceHref('florim-marble-sequoia',en));const groups=page.locator('section[aria-labelledby="manufacturer-slab-groups"]');await expect(groups).toContainText('1597 × 3197');await expect(groups).toContainText(en?'with mesh':'file arkalıklı');await expect(groups.locator('tbody tr')).toHaveCount(2);}
 await page.setViewportSize({width:390,height:844});await page.goto(surfaceHref('t-one-calacatta-unique'));await expect(page.locator('[data-manufacturer-sku]')).toHaveCount(8);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
