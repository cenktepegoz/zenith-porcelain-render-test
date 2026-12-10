import fs from 'node:fs/promises';
const preview=process.env.GEO_PREVIEW_ORIGIN||'http://127.0.0.1:4390';
const canonicalOrigin='https://zenithporcelain.com';
const normalize=value=>{const url=new URL(value,canonicalOrigin);return url.origin+url.pathname.replace(/\/$/,'');};
const attributes=tag=>Object.fromEntries([...tag.matchAll(/([^\s=<>]+)\s*=\s*["']([^"']*)["']/g)].map(([,key,value])=>[key.toLowerCase(),value.replaceAll('&amp;','&')]));
const xml=await(await fetch(preview+'/sitemap.xml')).text();
const entries=[...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([,body])=>({url:body.match(/<loc>(.*?)<\/loc>/)?.[1],alternates:[...body.matchAll(/<xhtml:link\b[^>]*>/g)].map(([tag])=>attributes(tag))}));
const records=[];
for(let i=0;i<entries.length;i+=8)await Promise.all(entries.slice(i,i+8).map(async entry=>{
 const response=await fetch(preview+new URL(entry.url).pathname);const html=await response.text();
 const links=[...html.matchAll(/<link\b[^>]*>/gi)].map(([tag])=>attributes(tag));
 const canonical=links.filter(link=>link.rel==='canonical').map(link=>link.href);
 const alternates=links.filter(link=>link.rel==='alternate'&&link.hreflang).map(link=>({lang:link.hreflang,url:link.href}));
 const lang=html.match(/<html[^>]*\blang="([^"]+)"/i)?.[1];
 records.push({...entry,status:response.status,canonical,alternates,lang,sitemapAlternates:entry.alternates});
}));
const byUrl=new Map(records.map(record=>[normalize(record.url),record]));const errors=[];
const primary=lang=>lang?.toLowerCase().split('-')[0];
for(const record of records){
 if(record.status!==200||record.canonical.length!==1||normalize(record.canonical[0])!==normalize(record.url))errors.push({source:record.url,type:'canonical_or_status'});
 const langs=new Set();
 for(const alt of record.alternates){
  if(langs.has(alt.lang))errors.push({source:record.url,type:'duplicate_language',lang:alt.lang});langs.add(alt.lang);
  const target=byUrl.get(normalize(alt.url));
  if(!target){errors.push({source:record.url,type:'target_not_in_sitemap',target:alt.url});continue;}
  if(alt.lang!=='x-default'&&primary(target.lang)!==primary(alt.lang))errors.push({source:record.url,type:'target_language_mismatch',target:alt.url,lang:alt.lang,htmlLang:target.lang});
  if(alt.lang!=='x-default'&&!target.alternates.some(back=>primary(back.lang)===primary(record.lang)&&normalize(back.url)===normalize(record.url)))errors.push({source:record.url,type:'missing_reciprocal',target:alt.url});
 }
 for(const alt of record.sitemapAlternates)if(!record.alternates.some(html=>html.lang===alt.hreflang&&normalize(html.url)===normalize(alt.href)))errors.push({source:record.url,type:'sitemap_html_mismatch',lang:alt.hreflang,target:alt.href});
}
const report={total:records.length,withAlternates:records.filter(record=>record.alternates.length).length,checkedAt:new Date().toISOString(),errors,scope:'Preview HTTP status; exact normalized canonical; language targets; reciprocal HTML hreflang; sitemap/HTML consistency. Content equivalence still requires editorial review.'};
await fs.mkdir(new URL('../qa',import.meta.url),{recursive:true});await fs.writeFile(new URL('../qa/hreflang-review.json',import.meta.url),JSON.stringify(report,null,2));console.log(JSON.stringify(report));if(errors.length)process.exitCode=1;
