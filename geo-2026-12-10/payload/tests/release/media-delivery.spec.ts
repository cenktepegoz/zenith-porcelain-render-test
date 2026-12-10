import {test,expect} from '@playwright/test';
import {createHash} from 'node:crypto';

test('TR/EN ana sayfa görselleri ölçülü, responsive ve içerik adresli dosyalardan açılır',async({page,request})=>{
 test.setTimeout(90000);
 for(const [path,width] of [['/',390],['/en',1440]] as const){
  await page.setViewportSize({width,height:900});await page.goto(path);
  const images=page.locator('main picture img');await expect(images).toHaveCount(11);
  const hero=page.locator('.rn-hero-image img');await expect(hero).toHaveAttribute('fetchpriority','high');await expect(hero).toHaveAttribute('loading','eager');
  const box=await hero.boundingBox();expect(box!.width).toBeGreaterThan(300);expect(box!.height).toBeGreaterThan(200);
  for(const img of await images.all()){
   await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
   expect(Number(await img.getAttribute('width'))).toBeGreaterThan(0);expect(Number(await img.getAttribute('height'))).toBeGreaterThan(0);
   const src=await img.evaluate(el=>(el as HTMLImageElement).currentSrc);const match=new URL(src).pathname.match(/^\/media\/renewal\/([a-f0-9]{12})\/[^/]+\.(avif|webp)$/);expect(match,src).not.toBeNull();
   const r=await request.get(src);expect(r.status()).toBe(200);expect(r.headers()['cache-control']).toContain('max-age=31536000');expect(r.headers()['cache-control']).toContain('immutable');
   expect(createHash('sha256').update(await r.body()).digest('hex').slice(0,12)).toBe(match![1]);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const logo=page.locator('footer .zp-footer-brand img');if(await logo.count()){await expect(logo).toHaveAttribute('width','1072');await expect(logo).toHaveAttribute('height','122');}
 }
});

test('Güncellenebilen kaynak görseller ve belgeler immutable önbelleğe girmez',async({request})=>{
 for(const path of ['/images/legacy/calacatta-hermitage-table.webp','/downloads/zenith-porcelain-export-capabilities-en.pdf','/zenith-porcelain-company-profile.json']){
  const r=await request.get(path);expect(r.status(),path).toBe(200);expect(r.headers()['cache-control'],path).not.toContain('immutable');
 }
});

 test('Türetilmiş dosya ağ hatasında aynı özgün fotoğrafa dönülür',async({page})=>{
 await page.route('**/media/renewal/**',route=>route.abort());
 await page.goto('/ar');const hero=page.locator('.locale-hero img');
 await expect.poll(()=>hero.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
 await expect.poll(()=>hero.evaluate(el=>(el as HTMLImageElement).currentSrc)).toContain('/images/zenith-hero-kitchen-1800.jpg');
 await expect(hero).toHaveAttribute('data-fallback-applied','true');
 });
