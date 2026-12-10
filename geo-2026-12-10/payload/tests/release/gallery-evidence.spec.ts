import {test,expect} from '@playwright/test';
import {visibleProjectMedia} from '../../app/project-media';
test('Gallery captions distinguish references from verified Zenith work and preserve source context',async({page})=>{
 await page.goto('/projeler');
 const figures=page.locator('.project-grid figure');expect(await figures.count()).toBe(visibleProjectMedia.length);
 for(const item of visibleProjectMedia){const credit=page.locator(`[data-media-attribution="${item.src}"]`);await expect(credit).toHaveCount(1);await expect(credit).toContainText(/Zenith’in üretim veya montaj rolü belgelenmemiştir.|İletişim görseli · belgeli bir uygulama fotoğrafı değildir./);}
 const tigertail=page.locator('[data-media-attribution="/images/projects/villa-tigertail-kitchen-wide.jpg"]');await expect(tigertail).toContainText('Jamie Rezaie');await expect(tigertail.locator('a')).toHaveAttribute('href','https://www.laminam.com/en/projects/villa-tigertail/');
 await expect(page.locator('.project-feature')).toContainText('Uygulama planlama rehberi');await expect(page.locator('.project-feature')).not.toContainText('Yeni proje hikâyesi');
});
test('Reused kitchen photos do not claim invisible hob, thickness or sink geometry as image evidence',async({page})=>{
 for(const [path,en] of [['/cozumler/yeni-nesil-mutfak-tezgahi-detaylari',false],['/en/solutions/next-generation-kitchen-countertop-details',true]] as const){
  await page.goto(path);const gallery=page.locator('.solution-gallery');await expect(gallery.locator('figure')).toHaveCount(6);await expect(gallery).not.toContainText(en?'invisible induction hob':'Görünmez ocaklı');await expect(gallery).not.toContainText(en?'20 mm full-body':'Tam gövde 20 mm');await expect(gallery.locator('[data-media-attribution]')).toHaveCount(6);await expect(gallery).toContainText(en?'Silestone Le Chic':'Silestone Le Chic');
 }
});
test('Reference attribution stays readable on mobile galleries',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 for(const path of ['/projeler','/en/projects','/cozumler/yeni-nesil-mutfak-tezgahi-detaylari','/en/solutions/next-generation-kitchen-countertop-details']){await page.goto(path);expect(await page.locator('[data-media-attribution]').count()).toBeGreaterThan(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);}
});
