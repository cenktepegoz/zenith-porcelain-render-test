import {test,expect} from '@playwright/test';
import {PDFDocument} from 'pdf-lib';
import {handbookResource as resource} from '../../app/handbook-resource';
import company from '../../app/company-data.json' with {type:'json'};
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
test('Approved handbook revision is served and old download redirects',async({request})=>{
 const old=await request.get(resource.source,{maxRedirects:0});expect(old.status()).toBe(308);expect(old.headers().location).toBe(resource.pdf);
 const response=await request.get(resource.pdf);expect(response.status()).toBe(200);const body=await response.body();const manifest=JSON.parse(readFileSync('qa/handbook-revision-manifest.json','utf8'));expect(createHash('sha256').update(body).digest('hex')).toBe(manifest.sha256);expect(body.length).toBe(resource.bytes);const pdf=await PDFDocument.load(body);expect(pdf.getPageCount()).toBe(31);expect(pdf.getTitle()).toContain('Rev. 1.1');
});
test('Handbook landing page publishes owner-approved warranty and current PDF',async({page})=>{
 await page.goto('/bilgi-merkezi/porselen-tezgah-olcu-kroki-montaj-rehberi');await expect(page.locator('main')).toContainText(company.warranty.tr);expect(await page.locator(`a[href="${resource.pdf}"]`).count()).toBeGreaterThan(0);
});
