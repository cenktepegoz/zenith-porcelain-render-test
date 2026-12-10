import ResilientImage from '../resilient-image';
import variants from '../../lib/image-variants.json';
type VariantRecord={source:string;intrinsicWidth?:number;intrinsicHeight?:number;avif:{url:string;width:number}[];widths:{url:string;width:number}[]};
const records:VariantRecord[]=variants;
export default function SurfaceImage({src,alt,priority=false,sizes='(max-width: 640px) 44vw, (max-width: 1100px) 34vw, 24vw'}:{src:string;alt:string;priority?:boolean;sizes?:string}) {
 const row=records.find(v=>v.source===src);
 return <picture>{row&&<><source type="image/avif" srcSet={row.avif.map(v=>`${v.url} ${v.width}w`).join(', ')} sizes={sizes}/><source type="image/webp" srcSet={row.widths.map(v=>`${v.url} ${v.width}w`).join(', ')} sizes={sizes}/></>}<ResilientImage src={src} fallback={src} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} width={row?.intrinsicWidth||480} height={row?.intrinsicHeight||600}/></picture>;
}
