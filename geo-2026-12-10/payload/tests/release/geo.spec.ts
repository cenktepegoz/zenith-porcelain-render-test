import {test, expect} from '@playwright/test';

test('Karşılaştırma rehberi belgeli kararları gösterir; eski puanları ve puan görselini yayınlamaz', async ({page, request}) => {
  expect((await request.get('/images/zenith-porselen-tezgah-karsilastirma-tablosu.png')).status()).toBe(404);
  const response = await page.goto('/bilgi-merkezi/porselen-tezgah-mi-kuvars-mi');
  expect(response?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Kaynaklı Seçim Rehberi');
  const table = page.getByRole('table', {name:'Porselen ve kuvars tezgâh seçimi için belge ve uygulama kontrolü'});
  await expect(table.locator('thead th')).toHaveCount(4);
  await expect(table.locator('tbody tr')).toHaveCount(7);
  await expect(table.getByText('Mükemmel', {exact:true})).toHaveCount(0);
  await expect(page.locator('img[src*="zenith-porselen-tezgah-karsilastirma-tablosu"]')).toHaveCount(0);
  await expect(page.locator('#technical-references')).toBeVisible();
  const sources = page.locator('.knowledge-resources a[target="_blank"]');
  await expect(sources).toHaveCount(3);
  expect(await sources.evaluateAll(links => links.every(link => (link as HTMLAnchorElement).protocol === 'https:'))).toBe(true);
  const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts => scripts.flatMap(script => {
    const value = JSON.parse(script.textContent || '{}');
    return Array.isArray(value) ? value : [value];
  }));
  const article = schema.find(item => item['@type']==='Article' && item.mainEntityOfPage?.includes('/bilgi-merkezi/'));
  expect(article).toBeDefined();
  expect(article.dateModified).toBe('2026-12-10');
  expect(article.image).toBeUndefined();
  expect(article.citation).toHaveLength(3);
  const faqs = schema.find(item => item['@type']==='FAQPage');
  for (const question of faqs.mainEntity) {
    const detail = page.locator('details').filter({has:page.locator('summary', {hasText:question.name})});
    await expect(detail).toHaveCount(1);
    expect(await detail.locator('p').textContent()).toBe(question.acceptedAnswer.text);
  }
  await expect(page.locator('header small')).toContainText('Güncelleme: 10 Aralık 2026');
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('region', {name:'Tezgâh seçimi karar tablosu, yatay kaydırılabilir'})).toHaveAttribute('tabindex','0');
});

test('Şirket profili, görünür adresler ve çalışma saatleri aynı veriyi kullanır', async ({page, request}) => {
  const json = await (await request.get('/zenith-porcelain-company-profile.json')).json();
  const organization = json['@graph'].find((item:any) => item['@type']==='Organization');
  const locations = json['@graph'].filter((item:any) => item['@type']==='LocalBusiness');
  expect(locations).toHaveLength(4);
  expect(organization.areaServed).toBeUndefined();
  expect(organization.location).toHaveLength(4);
  await page.goto('/iletisim');
  const visibleSchema = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts => scripts.flatMap(script => {
    const parsed = JSON.parse(script.textContent || '{}');return parsed['@graph'] || [];
  }));
  expect(visibleSchema.find(item => item['@type']==='Organization')).toEqual(organization);
  for (const location of locations) {
    const section = page.locator(`#${location['@id'].split('#')[1]}`);
    await expect(section).toContainText(location.address.streetAddress);
    await expect(section).toContainText('Pazartesi–Cumartesi 08.00–19.00. Pazar kapalı.');
    const hours = location.openingHoursSpecification[0];
    expect(hours.opens).toBe('08:00');expect(hours.closes).toBe('19:00');
    expect(hours.dayOfWeek).toHaveLength(6);
    expect(hours.dayOfWeek).not.toContain('https://schema.org/Sunday');
    expect(visibleSchema.find(item=>item['@id']===location['@id'])).toEqual(location);
  }
  await expect(page.locator('#eskisehir-factory')).toContainText('Teksan / Adahisar’daki eski adresimiz kapalıdır.');
  await expect(page.locator('main')).toContainText('Diğer hizmetler, ihracat ve varış yerindeki montaj sorumlulukları proje özelinde');
  const full=await(await request.get('/llms-full.txt')).text();
  expect(full).toContain('Monday–Saturday 08:00–19:00. Closed on Sunday.');
  expect(full).toContain('The former Teksan / Adahisar factory address is closed.');
  await page.goto('/cozumler/mutfak-tezgahlari');
  const kitchen=await page.locator('script[type="application/ld+json"]').evaluateAll(scripts=>scripts.flatMap(script=>{const parsed=JSON.parse(script.textContent||'{}');return Array.isArray(parsed)?parsed:[parsed];}));
  await expect(page.locator('main')).not.toContainText('14 ölçütte');
  const service=kitchen.find(item=>item['@type']==='Service'&&item.url?.includes('/cozumler/'));
  expect(service.areaServed.map((item:any)=>item.name)).toEqual(['Eskişehir','Ankara','Bursa','Kütahya','Bilecik','Yalova','Afyonkarahisar']);
});
