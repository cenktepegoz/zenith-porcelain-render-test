import {test,expect} from '@playwright/test';
const paths=['/videolar/kisiye-ozel-mutfak-tasarimi','/en/videos/bespoke-kitchen-design'];
test('Home film is prominent and defers the video download until playback',async({page})=>{
 for(const home of ['/','/en']){
  const downloads:string[]=[];page.on('request',r=>{if(r.url().endsWith('.mp4'))downloads.push(r.url());});
  await page.goto(home);await page.waitForLoadState('networkidle');
  const v=page.locator('main video');await expect(v).toHaveCount(1);await expect(v).toHaveAttribute('preload','none');expect(await v.getAttribute('autoplay')).toBeNull();expect(downloads).toHaveLength(0);
  const link=page.locator('.rn-hero-copy a', {hasText:home==='/en'?'Watch the design film':'Tasarım filmini izle'});await expect(link).toHaveAttribute('href',paths[home==='/en'?1:0]);
  expect(await page.locator('.rn-design-film').evaluate(el=>el.previousElementSibling?.classList.contains('rn-hero'))).toBe(true);
 }
});
test('Video plays, seeks and keeps language equivalents and mobile layout',async({page})=>{
 for(const [i,path] of paths.entries()){
  await page.setViewportSize({width:i?1440:390,height:900});await page.goto(path);
  await expect(page.locator('main h1')).toHaveCount(1);
  const v=page.locator('video');await v.evaluate(async el=>{const v=el as HTMLVideoElement;v.muted=true;await v.play();});
  await expect.poll(()=>v.evaluate(el=>(el as HTMLVideoElement).currentTime)).toBeGreaterThan(.1);
  const meta=await v.evaluate(el=>{const v=el as HTMLVideoElement;v.pause();v.currentTime=10;return {duration:v.duration,width:v.videoWidth,height:v.videoHeight,error:v.error?.code};});
  expect(meta.duration).toBeGreaterThan(14);expect(meta.duration).toBeLessThan(16);expect(meta.width).toBe(720);expect(meta.height).toBe(1280);expect(meta.error).toBeUndefined();
  await expect.poll(()=>v.evaluate(el=>(el as HTMLVideoElement).currentTime)).toBeGreaterThanOrEqual(10);
  await expect(page.locator(`.zn-language a[data-language-to="${i?'tr':'en'}"]`)).toHaveAttribute('href',paths[i?0:1]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
});
test('Video discovery data matches accessible assets and real publication date',async({request,page})=>{
 const sitemap=await (await request.get('/sitemap.xml')).text();expect(sitemap).toContain('xmlns:video=');expect((sitemap.match(/<video:video>/g)||[]).length).toBe(2);
 for(const path of paths){
  await page.goto(path);const data=await page.locator('script[type="application/ld+json"]').allTextContents();const video=data.map(s=>JSON.parse(s)).find(o=>o['@type']==='VideoObject');
  expect(video.url).toBe('https://zenithporcelain.com'+path);expect(video.duration).toBe('PT14.93S');expect(video.uploadDate).toContain('2026-12-11');
  const poster=await request.get(new URL(video.thumbnailUrl[0]).pathname);expect(poster.status()).toBe(200);expect(poster.headers()['content-type']).toContain('image/jpeg');
  const media=await request.get(new URL(video.contentUrl).pathname,{headers:{Range:'bytes=0-1023'}});expect(media.status()).toBe(206);expect(media.headers()['content-type']).toContain('video/mp4');expect(media.headers()['content-range']).toMatch(/^bytes 0-1023\//);
 }
});
test('Enquiry distinguishes seven-city installation from nationwide dispatch',async({page})=>{
 for(const path of ['/talep','/en/enquiry']){
  await page.goto(path);const text=await page.locator('#contact').innerText();for(const city of ['Eskişehir','Ankara','Bursa','Kütahya','Bilecik','Yalova','Afyonkarahisar'])expect(text).toContain(city);
  await expect(page.locator('#contact a[href*="installation-planning-support"],#contact a[href*="montaj-servis-organizasyonu"]')).toHaveCount(1);
 }
});

test('Legacy language aliases reach the canonical route in one hop and keep the query',async({request})=>{
 for(const [old,target] of [['/de/hakkimizda/','/de/ueber-uns'],['/ar/koleksiyonlar/','/ar/collections'],['/en/profesyoneller/','/en/professionals'],['/it/uretim-teknolojileri/','/it/tecnologie-di-produzione']]){
  const r=await request.get(old+'?source=guide',{maxRedirects:0});expect(r.status()).toBe(308);const u=new URL(r.headers().location,r.url());expect(u.pathname).toBe(target);expect(u.searchParams.get('source')).toBe('guide');expect((await request.get(u.toString())).status()).toBe(200);
 }
 expect((await request.get('/de/cozumler/yeni-nesil-mutfak-tezgahi-detaylari/')).status()).toBe(404);
});
