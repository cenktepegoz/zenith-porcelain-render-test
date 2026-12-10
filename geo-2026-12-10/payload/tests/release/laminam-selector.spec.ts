import {test,expect} from '@playwright/test';
import {surfaces,surfaceHref} from '../../app/lib/catalog';

test('Six manufacturer selector records preserve model, finish, size and grade relationships',async({page})=>{
 const models=surfaces.filter(s=>s.evidence.selectorOptions?.length);expect(models).toHaveLength(6);
 for(const en of [false,true])for(const s of models){
  await page.setViewportSize({width:390,height:844});await page.goto(surfaceHref(s.id,en));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),s.id).toBe(true);
  const table=page.getByRole('region',{name:en?'Manufacturer page options, horizontally scrollable':'Üretici sayfa seçenekleri, yatay kaydırılabilir'});await expect(table).toHaveAttribute('tabindex','0');
  await expect(table.locator('tbody tr')).toHaveCount(s.evidence.selectorOptions!.length);
  await expect(table).not.toContainText('1200×1200');await expect(table).not.toContainText('1000×1000');
  for(const [i,row] of s.evidence.selectorOptions!.entries()){
   const cells=table.locator('tbody tr').nth(i);await expect(cells.getByRole('cell').nth(0)).toHaveText(row.designation);await expect(cells.getByRole('cell').nth(1)).toHaveText(row.finish);expect(row.designation).not.toContain('mm');
  }
  const schema=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>{const v=JSON.parse(n.textContent||'{}');return Array.isArray(v)?v:[v]}).find(n=>n['@type']==='Product'));
  const sources=Array.isArray(schema.subjectOf)?schema.subjectOf:[schema.subjectOf];expect(sources.some((x:any)=>x.url===s.source&&x['@type']==='WebPage')).toBe(true);
  expect(schema.additionalProperty.find((p:any)=>p.name===(en?'Manufacturer thickness designation':'Üretici kalınlık seri tanımı')).unitText).toBeUndefined();
 }
});

test('Standard models use standard manufacturer sources and keep broader prose unconfirmed',async({page})=>{
 for(const id of ['laminam-noir-desir','laminam-cristallo-macchia-vecchia']){
  const s=surfaces.find(s=>s.id===id)!;expect(s.source).not.toContain('book-match');await page.goto(surfaceHref(id));await expect(page.locator('#manufacturer-selector-options').locator('..')).toContainText(/kitap eşleme/i);
 }
 for(const id of ['laminam-noir-desir','laminam-invisible-white']){
  const s=surfaces.find(s=>s.id===id)!;expect(s.evidence.selectorOptions!.map(x=>x.designation)).not.toContain('Laminam 12+');expect(s.evidence.selectorOptions!.map(x=>x.designation)).not.toContain('Laminam 20+');await page.goto(surfaceHref(id,true));await expect(page.locator('#manufacturer-selector-options').locator('..')).toContainText('different ranges');
 }
});
