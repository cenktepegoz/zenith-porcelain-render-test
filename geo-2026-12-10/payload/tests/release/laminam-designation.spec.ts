import {test,expect} from '@playwright/test';
import {surfaces,surfaceHref} from '../../app/lib/catalog';

test('Laminam grade labels have no millimetre unit in visible content or structured data',async({page,request})=>{
 for(const en of [false,true]){
  await page.goto(surfaceHref('laminam-calacatta-oro-venato',en));
  await expect(page.locator('.rn-product-summary')).toContainText('Laminam 5+');
  await expect(page.locator('.rn-product-summary')).not.toContainText('mm');
  await expect(page.locator('#technical')).toContainText(en?'not direct millimetre':'doğrudan milimetre');
  const properties=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>{const value=JSON.parse(n.textContent||'{}');return Array.isArray(value)?value:[value];}).find(n=>n['@type']==='Product').additionalProperty);
  const grade=properties.find((p:any)=>p.name===(en?'Manufacturer thickness designation':'Üretici kalınlık seri tanımı'));
  expect(grade.value).toContain('Laminam 5+');expect(grade.unitText).toBeUndefined();
 }
 await page.goto(surfaceHref('florim-bianco-lasa'));
 await expect(page.locator('.rn-product-summary')).toContainText('12 mm');
});

test('A Laminam 5+ filter selects that manufacturer grade, independently from numeric mm filters',async({page})=>{
 await page.goto('/koleksiyonlar?thickness=laminam-5%2B');
 const checkbox=page.getByTestId('filter-thickness-laminam-5+');await expect(checkbox).toBeChecked();
 await expect(page.getByTestId('product-card')).toHaveCount(surfaces.filter(s=>s.brandId==='laminam'&&s.evidence.thicknessLabels?.includes('5+')).length);
 const ids=await page.getByTestId('product-card').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-product-id')));
 expect(ids.every(id=>id?.startsWith('laminam-'))).toBe(true);
 await expect(page.locator('.rn-filter-chips')).toContainText('Laminam 5+');
 await page.goto('/en/collections?thickness=12');
 await expect(page.getByTestId('filter-thickness-12')).toBeChecked();
 await expect.poll(async()=>await page.getByTestId('product-card').evaluateAll(nodes=>nodes.some(n=>n.getAttribute('data-product-id')==='laminam-calacatta-oro-venato'))).toBe(false);
});
