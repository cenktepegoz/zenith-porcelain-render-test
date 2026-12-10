import {test,expect} from '@playwright/test';
import {brands,brandPath} from '../../app/brands-data';
test('Language menus link only to published equivalents on the next-generation kitchen page',async({page,request})=>{
 const paths=['/cozumler/yeni-nesil-mutfak-tezgahi-detaylari','/en/solutions/next-generation-kitchen-countertop-details'];
 for(const path of paths){await page.goto(path);const links=await page.locator('a[data-language-to]').evaluateAll(nodes=>[...new Set(nodes.map(n=>n.getAttribute('href')))]);expect(links.sort()).toEqual([...paths].sort());for(const href of links)expect((await request.get(href!)).status()).toBe(200);}
});
test('Skip link focuses the actual content on all fourteen brand pages',async({page})=>{
 for(const en of [false,true])for(const id of [undefined,...brands.map(b=>b.id)]){await page.goto(brandPath(en?'en':'tr',id));const skip=page.locator('a[href="#main-content"]').first();await skip.focus();await page.keyboard.press('Enter');await expect(page.locator('main#main-content')).toBeFocused();}
});
