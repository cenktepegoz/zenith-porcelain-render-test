import evidenceData from './surface-evidence.json' with {type:'json'};
import { collections } from '../../data/collections';
export type Surface = { id: string; brand: string; brandId: string; model: string; image: string; source: string; finishLabel: string; finishes: string[]; thicknesses: number[]; sizes: string[]; colors: string[]; applications: string[]; pattern: string; evidence:SurfaceEvidence };
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export type TechnicalGroup={colors?:string[];page:number;finishes:string[];sizeDescription:string;sizeDescriptionTr?:string;sizes:string[];thicknessLabels:string[]};
export type ManufacturerVariant={sku:string;brand:string;name:string;widthMm:number;heightMm:number;thicknessMm:number;finishLabel:string;source:string};
export type SelectorOption={finish:string;widthMm:number;heightMm:number;designation:string;sizeDescription:string;sourceText:string};
export type SurfaceEvidence = {selectorOptions?:SelectorOption[];sourceScopeTr?:string;sourceScopeEn?:string;sourceMarket?:string;variants?:ManufacturerVariant[];source:string;checkedAt:string;sourceStatus:'product-page'|'generic-page'|'unavailable';verifiedFields:string[];sizes?:string[];thicknesses?:number[];finishLabel?:string;thicknessLabels?:string[];technicalGroups?:TechnicalGroup[];technicalDocument?:{url:string;title:string;sha256:string}};
const evidenceRecords = evidenceData as Record<string,SurfaceEvidence>;
export const surfaces: Surface[] = collections.flatMap(c => c.surfaces.map(s => {
 const id = `${c.id}-${slug(s.name)}`;
 const evidence=evidenceRecords[id];
 const finishLabel=evidence?.finishLabel||s.finish;
 const finishes: string[] = [];
 if (/matte|mat\b|natural/i.test(finishLabel)) finishes.push('matte');
 if (/polish|parlak|xgloss|lucidato/i.test(finishLabel)) finishes.push('polished');
 if (/honed|honlu|velvet|satin/i.test(finishLabel)) finishes.push('satin');
 if (/grip|textur|bocciard|struttur/i.test(finishLabel)) finishes.push('textured');
 return {id,brand:c.name,brandId:c.id,model:s.name,image:s.texture,source:evidence?.source||s.detailUrl,finishLabel,finishes,thicknesses:[...s.thickness.matchAll(/\d+(?:[.,]\d+)?/g)].map(m=>Number(m[0].replace(',','.'))),sizes:[],colors:[],applications:[],pattern:s.pattern,evidence,...(evidence?.sizes?{sizes:evidence.sizes}:{}),...(evidence?.thicknesses?{thicknesses:evidence.thicknesses}:{}),...(id==='anatolia-ariel-bianco'?{colors:['white']}:id==='dekton-laurent'?{colors:['brown']}:{})};
}));
export const surfaceHref = (id:string, en=false) => `${en?'/en/products':'/urunler'}/${id}`;
export function enquiryHref(en=false, intent='quote', product?:string) {
 const params = new URLSearchParams({intent}); if(product) params.set('product',product);
 return `${en?'/en/enquiry':'/talep'}?${params}`;
}
export const facetLabels: Record<string, {tr:string;en:string}> = {
 brand:{tr:'Marka',en:'Brand'}, thickness:{tr:'Kalınlık',en:'Thickness'}, finish:{tr:'Yüzey dokusu',en:'Finish'}, size:{tr:'Plaka ebadı',en:'Slab size'}, color:{tr:'Renk',en:'Colour'}, application:{tr:'Uygulama alanı',en:'Application'},
 matte:{tr:'Mat',en:'Matte'},polished:{tr:'Parlak',en:'Polished'},satin:{tr:'Honlu / saten',en:'Honed / satin'},textured:{tr:'Dokulu',en:'Textured'},white:{tr:'Beyaz',en:'White'},brown:{tr:'Kahverengi',en:'Brown'},black:{tr:'Siyah',en:'Black'},'kitchen-countertop':{tr:'Mutfak tezgâhı',en:'Kitchen countertop'},outdoor:{tr:'Dış mekân',en:'Outdoor'}
};

export function surfaceFinishLabel(s:Surface,en=false){
 return en?s.finishLabel.replace(/Parlak/g,'Polished').replace(/Mat\b/g,'Matte').replace(/Honlu/g,'Honed').replace(/Organik mat/g,'Organic matte'):s.finishLabel;
}
export function surfaceProductSchema(s:Surface,en=false){
 const url=`https://zenithporcelain.com${surfaceHref(s.id,en)}`;
 const properties=[];
 if(s.evidence.verifiedFields.includes('thicknesses'))properties.push({'@type':'PropertyValue',name:hasThicknessDesignation(s)?(en?'Manufacturer thickness designation':'Üretici kalınlık seri tanımı'):(en?'Thickness options':'Kalınlık seçenekleri'),value:surfaceThicknessLabel(s),...(!hasThicknessDesignation(s)?{unitText:'mm'}:{})});
 if(s.evidence.verifiedFields.includes('sizes'))properties.push({'@type':'PropertyValue',name:en?'Slab size options':'Plaka ebat seçenekleri',value:s.sizes.map(x=>x.replace('x',' × ')).join(' / '),unitText:'mm'});
 if(s.evidence.verifiedFields.includes('finishLabel'))properties.push({'@type':'PropertyValue',name:en?'Finish options':'Yüzey seçenekleri',value:surfaceFinishLabel(s,en)});
 const primarySource={'@type':s.evidence.technicalDocument?'DigitalDocument':'WebPage',url:s.evidence.technicalDocument?.url||s.evidence.source,name:s.evidence.technicalDocument?.title||(en?'Manufacturer product information':'Üretici ürün bilgileri'),...(s.evidence.technicalDocument?{encodingFormat:'application/pdf'}:{})};
 const sources=s.evidence.technicalDocument&&s.evidence.selectorOptions?[primarySource,{'@type':'WebPage',url:s.source,name:en?'Manufacturer model page':'Üretici model sayfası'}]:primarySource;
 const product={'@context':'https://schema.org','@type':'Product','@id':`${url}#product`,name:`${s.brand} ${s.model}`,image:`https://zenithporcelain.com${s.image}`,brand:{'@type':'Brand',name:s.brand},url,...(properties.length?{additionalProperty:properties,subjectOf:sources}:{})};
 if(s.evidence.variants?.length)return {'@context':'https://schema.org','@type':'CollectionPage','@id':`${url}#product-options`,name:`${s.brand} ${s.model}`,url,image:`https://zenithporcelain.com${s.image}`,mainEntity:{'@type':'ItemList',numberOfItems:s.evidence.variants.length,itemListElement:s.evidence.variants.map((row,index)=>({'@type':'ListItem',position:index+1,item:{'@type':'Product','@id':`${url}#sku-${row.sku}`,url:`${url}#sku-${row.sku}`,name:row.name,sku:row.sku,brand:{'@type':'Brand',name:row.brand},size:`${row.widthMm} × ${row.heightMm} mm`,depth:{'@type':'QuantitativeValue',value:row.thicknessMm,unitText:'mm'},additionalProperty:[{'@type':'PropertyValue',name:en?'Finish':'Yüzey',value:en?row.finishLabel.replace(/Parlak/g,'Polished').replace(/Mat\b/g,'Matte'):row.finishLabel}],subjectOf:{'@type':'WebPage',url:row.source}}}))}};
 return product;
}

export function hasThicknessDesignation(s:Surface){
 return s.brandId==='laminam'&&!!s.evidence.thicknessLabels?.length;
}
export function surfaceThicknessLabel(s:Surface){
 const labels=s.evidence.thicknessLabels||s.thicknesses.map(String);
 return labels.map(label=>hasThicknessDesignation(s)?`Laminam ${label}`:label).join(' / ');
}
export function surfaceThicknessDisplay(s:Surface){
 return surfaceThicknessLabel(s)+(hasThicknessDesignation(s)?'':' mm');
}
export function thicknessFacetLabel(value:string){
 return value.startsWith('laminam-')?`Laminam ${value.slice(8)}`:`${value} mm`;
}
