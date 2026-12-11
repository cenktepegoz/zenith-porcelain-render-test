import {test,expect} from '@playwright/test';
import {visibleProjectMedia} from '../../app/project-media';

test('Gallery preserves images and confirmed source credits without verification notices',async({page})=>{
 await page.goto('/projeler');
 expect(await page.locator('.project-grid figure').count()).toBe(visibleProjectMedia.length);
 await expect(page.locator('main')).not.toContainText('Zenith’in üretim veya montaj rolü belgelenmemiştir.');
 await expect(page.locator('main')).not.toContainText('özgün kaynak teyit bekliyor');
 const tigertail=page.locator('[data-media-attribution="/images/projects/villa-tigertail-kitchen-wide.jpg"]');
 await expect(tigertail).toContainText('Jamie Rezaie');
 await expect(tigertail.locator('a')).toHaveAttribute('href','https://www.laminam.com/en/projects/villa-tigertail/');
 await expect(page.locator('.project-feature')).toContainText('Uygulama planlama rehberi');
 await expect(page.locator('.project-feature')).not.toContainText('Yeni proje hikâyesi');
});
test('Reused kitchen photos retain accurate captions',async({page})=>{
 for(const [path,en] of [['/cozumler/yeni-nesil-mutfak-tezgahi-detaylari',false],['/en/solutions/next-generation-kitchen-countertop-details',true]] as const){
  await page.goto(path);const gallery=page.locator('.solution-gallery');
  await expect(gallery.locator('figure')).toHaveCount(6);
  await expect(gallery).not.toContainText(en?'invisible induction hob':'Görünmez ocaklı');
  await expect(gallery).not.toContainText(en?'20 mm full-body':'Tam gövde 20 mm');
  await expect(gallery).toContainText('Silestone Le Chic');
 }
});
test('Mobile galleries keep images without source-verification notices',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 for(const path of ['/projeler','/en/projects','/cozumler/yeni-nesil-mutfak-tezgahi-detaylari','/en/solutions/next-generation-kitchen-countertop-details']){
  await page.goto(path);expect(await page.locator('main img').count()).toBeGreaterThan(0);
  await expect(page.locator('main')).not.toContainText(/role is not documented|source is awaiting confirmation|not a documented installation photograph/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 }
});
