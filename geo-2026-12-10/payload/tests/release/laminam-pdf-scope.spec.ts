import {test,expect} from '@playwright/test';
import {surfaces,surfaceHref} from '../../app/lib/catalog';

test('PDF grade coverage names the model and excludes Cristallo Macchia Vecchia from the 20+ group',async({page})=>{
 const noir=surfaces.find(s=>s.id==='laminam-noir-desir')!,cristallo=surfaces.find(s=>s.id==='laminam-cristallo-macchia-vecchia')!;
 expect(noir.evidence.thicknessLabels).toContain('20+');expect(cristallo.evidence.thicknessLabels).toContain('12+');expect(cristallo.evidence.thicknessLabels).not.toContain('20+');
 expect(noir.evidence.technicalGroups!.map(g=>g.page)).toEqual([1,3,5,7]);expect(cristallo.evidence.technicalGroups!.map(g=>g.page)).toEqual([1,3,5]);
 for(const en of [false,true])for(const s of [noir,cristallo]){
  await page.goto(surfaceHref(s.id,en));
  const group=page.getByRole('region',{name:en?'Manufacturer slab groups, horizontally scrollable':'Üretici plaka grupları, yatay kaydırılabilir'});await expect(group.locator('tbody tr')).toHaveCount(s.evidence.technicalGroups!.length);
  if(s.id===cristallo.id){await expect(group).not.toContainText('Laminam 20+');await expect(group).toContainText(en?'4-colour header':'4 renkli başlık');}else await expect(group).toContainText('Laminam 20+');
  await expect(page.locator('#technical')).toContainText(en?'do not establish every colour':'her renk, yüzey ve ebatın');
  const schema=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>{const v=JSON.parse(n.textContent||'{}');return Array.isArray(v)?v:[v]}).find(n=>n['@type']==='Product'));
  expect(schema.subjectOf.map((x:any)=>x['@type']).sort()).toEqual(['DigitalDocument','WebPage']);expect(schema.subjectOf.map((x:any)=>x.url)).toContain(s.evidence.technicalDocument!.url);expect(schema.subjectOf.map((x:any)=>x.url)).toContain(s.source);
 }
});
