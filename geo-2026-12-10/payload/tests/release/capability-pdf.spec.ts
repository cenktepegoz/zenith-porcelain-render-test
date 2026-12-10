import {test,expect} from '@playwright/test';
import {PDFDocument} from 'pdf-lib';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {capabilityResource as resource} from '../../app/capability-resource';
import company from '../../app/company-data.json' with {type:'json'};

test('PDF indirmesi derlenen güncel belgeyi ve doğru sürüm bilgisini sunar',async({request})=>{
 const response=await request.get(resource.pdf);expect(response.status()).toBe(200);expect(response.headers()['content-type']).toContain('application/pdf');expect(response.headers()['cache-control']).not.toContain('immutable');
 const body=await response.body(),manifest=JSON.parse(readFileSync('qa/capability-pdf-manifest.json','utf8'));expect(createHash('sha256').update(body).digest('hex')).toBe(manifest.sha256);expect(body.length).toBe(manifest.bytes);expect(manifest.url).toBe(resource.pdf);
 const alias=await request.get(resource.legacyPdf,{maxRedirects:0});expect(alias.status()).toBe(308);expect(alias.headers().location).toBe(resource.pdf);
 const pdf=await PDFDocument.load(body);expect(pdf.getPageCount()).toBe(resource.pages);expect(pdf.getTitle()).toBe(resource.title);expect(pdf.getAuthor()).toBe(company.organization.name);expect(pdf.getSubject()).toContain(resource.code+' · Revision '+resource.version);expect(pdf.getSubject()).toContain(resource.reviewed);expect(pdf.getModificationDate()?.toISOString().slice(0,10)).toBe(resource.reviewed);
});

test('PDF bilgisi HTML indirme kartları ve DigitalDocument şemasıyla eşleşir',async({page})=>{
 for(const path of ['/en/company-profile','/en/professionals','/en/export-oem']){
  await page.goto(path);await expect(page.locator('main')).toContainText(resource.code+' · Revision '+resource.version);await expect(page.locator('main')).toContainText('Facts reviewed: '+resource.reviewed);expect(await page.locator(`main a[href="${resource.pdf}"]`).count()).toBeGreaterThan(0);
  const schema=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.flatMap(n=>{const x=JSON.parse(n.textContent||'{}');return Array.isArray(x)?x:x['@graph']||[x]}));const doc=schema.find(x=>x['@id']==='https://zenithporcelain.com'+resource.pdf);expect(doc.version).toBe(resource.version);expect(doc.dateModified).toBe(resource.reviewed);expect(doc.encodingFormat).toBe('application/pdf');
 }
 for(const path of ['/teknik-kaynaklar','/en/resources']){await page.goto(path);await expect(page.locator('main')).toContainText(resource.code+' · Rev. '+resource.version);expect(await page.locator(`a[href="${resource.pdf}"]`).count()).toBeGreaterThan(0);}
});
