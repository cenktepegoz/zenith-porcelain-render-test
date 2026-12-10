export const keys = ['brand', 'size', 'thickness', 'finish', 'color', 'application'];
export const fields = {brand:'brandId',size:'sizes',thickness:'thicknesses',finish:'finishes',color:'colors',application:'applications'};
export function readFilters(search='') {
 const p=new URLSearchParams(search);
 return Object.fromEntries(keys.map(k=>[k,[...new Set(p.getAll(k))].slice(0,30)]));
}
export function thicknessFilterValues(product) {
 if(product.brandId==='laminam'&&product.evidence?.thicknessLabels?.length)return product.evidence.thicknessLabels.map(label=>'laminam-'+label);
 return (product.thicknesses||[]).map(String);
}
export function matchSurface(product,filters,query='') {
 const haystack=`${product.brand} ${product.model}`.toLocaleLowerCase('tr');
 return (!query.trim()||haystack.includes(query.trim().toLocaleLowerCase('tr'))) && keys.every(k=>{
  const selected=filters[k]||[];const raw=k==='thickness'?thicknessFilterValues(product):product[fields[k]];const values=Array.isArray(raw)?raw.map(String):[String(raw)];
  return !selected.length||selected.some(value=>values.includes(value));
 });
}
export function writeFilters(search,filters,query,selection=[]) {
 const p=new URLSearchParams(search);
 for(const k of keys){p.delete(k);for(const v of [...new Set(filters[k]||[])].sort())p.append(k,v);}
 p.delete('q');if(query.trim())p.set('q',query.trim().slice(0,100));
 p.delete('selected');for(const id of selection)p.append('selected',id);
 return p.toString();
}
