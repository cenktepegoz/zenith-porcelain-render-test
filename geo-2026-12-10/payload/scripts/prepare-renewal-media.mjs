import sharp from 'sharp';
import {createHash} from 'node:crypto';
import {collections} from '../data/collections.js';
import localizedHeroImages from '../app/lib/localized-hero-images.json' with {type:'json'};
import {mkdir,readFile,writeFile} from 'node:fs/promises';

const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const mediaDir='public/media/renewal';
await mkdir(mediaDir,{recursive:true});
let previous=[];
try{previous=JSON.parse(await readFile('app/lib/image-variants.json','utf8'));}catch{}
const cached=new Map(previous.map(row=>[row.source,row]));
const sources=collections.flatMap(collection=>collection.surfaces.map(surface=>({source:surface.texture,base:`${collection.id}-${surface.texture.split('/').at(-1).replace(/\.[^.]+$/,'')}`,widths:[400,800],maxHeight:960})));
sources.push({source:'/images/zenith-hero-kitchen-1800.jpg',base:'hero',widths:[800,1600]},...[
 '/images/legacy/magellano-kitchen-island.webp',
 '/images/legacy/magellano-integrated-sink.webp',
 '/images/legacy/calacatta-hermitage-table.webp',
 '/images/legacy/waterjet-cutting-action.webp',
 '/images/inspiration/kahve-kosesi-bordo-damar-ahsap-1200.webp',
 '/images/inspiration/kitaplik-aydinlatmali-sergileme-1200.webp',
].map(source=>({source,base:'editorial-'+source.split('/').at(-1).replace(/\.[^.]+$/,''),widths:[400,800,1200]})));

const seen=new Set(sources.map(row=>row.source));
for(const source of [...Object.values(localizedHeroImages),'/images/zenith-laminam/zenith-laminam-banyo-genel.jpg']){
 if(seen.has(source))continue;
 seen.add(source);sources.push({source,base:'localized-'+source.split('/').at(-1).replace(/\.[^.]+$/,''),widths:[800,1600]});
}

async function validCached(row,fingerprint){
 if(row?.fingerprint!==fingerprint||!row.intrinsicWidth||!row.intrinsicHeight)return false;
 try{
  for(const variant of [...row.widths,...row.avif]){
   const expected=variant.url.match(/^\/media\/renewal\/([a-f0-9]{12})\/[^/]+$/)?.[1];
   if(!expected||digest(await readFile('public'+variant.url)).slice(0,12)!==expected)return false;
  }
  return row.widths.length>0&&row.avif.length>0;
 }catch{return false;}
}
const records=[];let generated=0;
for(const config of sources){
 const original=await readFile('public'+config.source);
 const recipe={widths:config.widths,maxHeight:config.maxHeight||null,webpQuality:80,avifQuality:55,avifEffort:3,versions:sharp.versions};
 const fingerprint=digest(Buffer.concat([original,Buffer.from(JSON.stringify(recipe))]));
 const old=cached.get(config.source);
 if(await validCached(old,fingerprint)){records.push(old);continue;}
 const metadata=await sharp(original).metadata();
 const row={source:config.source,base:mediaDir.slice(6)+'/'+config.base,intrinsicWidth:metadata.autoOrient?.width||metadata.width,intrinsicHeight:metadata.autoOrient?.height||metadata.height,fingerprint,widths:[],avif:[]};
 for(const format of ['webp','avif'])for(const width of config.widths){
  let pipeline=sharp(original).rotate().resize({width,...(config.maxHeight?{height:config.maxHeight,fit:'inside'}:{}),withoutEnlargement:true});
  pipeline=format==='avif'?pipeline.avif({quality:55,effort:3}):pipeline.webp({quality:80});
  const {data,info}=await pipeline.toBuffer({resolveWithObject:true});
  const list=format==='avif'?row.avif:row.widths;
  if(list.some(variant=>variant.width===info.width))continue;
  const hash=digest(data).slice(0,12),folder=`${mediaDir}/${hash}`;
  await mkdir(folder,{recursive:true});
  const url=`/media/renewal/${hash}/${config.base}-${info.width}.${format}`;
  await writeFile('public'+url,data);list.push({url,width:info.width});
 }
 records.push(row);generated++;
 if(generated%25===0)console.log('Prepared',generated,'responsive image sets');
}
await writeFile('app/lib/image-variants.json',JSON.stringify(records,null,2)+'\n');
console.log('Responsive media:',records.length,'sources;',generated,'generated;',records.length-generated,'verified cache hits. Original files retained.');
