import type {Surface} from '../../lib/catalog';
export default function ManufacturerSelector({surface:s,en=false}:{surface:Surface;en?:boolean}){
 const rows=s.evidence.selectorOptions;if(!rows?.length)return null;
 const t=(tr:string,eng:string)=>en?eng:tr;
 return <section aria-labelledby="manufacturer-selector-options"><h3 id="manufacturer-selector-options">{t('Üretici sayfasında listelenen plaka seçenekleri','Slab options listed on the manufacturer page')}</h3>
 <p>{t('Satırlar ebat, üretici seri adı ve yüzey eşleşmesini birlikte gösterir. Seri adları fiziksel milimetre değeri değildir. Güncel tedarik ve uygulama uygunluğu ayrıca teyit edilir.','Each row keeps size, manufacturer grade and finish together. Grade designations are not physical millimetre values. Confirm current supply and application suitability separately.')}</p>
 {(en?s.evidence.sourceScopeEn:s.evidence.sourceScopeTr)&&<p className="rn-fine">{en?s.evidence.sourceScopeEn:s.evidence.sourceScopeTr}</p>}
 <p className="rn-fine">{t('Dar ekranda tüm sütunları görmek için tabloyu yatay kaydırın.','On a narrow screen, scroll the table horizontally to see all columns.')}</p>
 <div className="rn-tech-scroll" role="region" aria-label={t('Üretici sayfa seçenekleri, yatay kaydırılabilir','Manufacturer page options, horizontally scrollable')} tabIndex={0} style={{overflowX:'auto'}}><table className="rn-tech-table" style={{minWidth:'600px'}}><caption>{s.brand} {s.model}</caption><thead><tr>{[t('Ebat ve kenar tanımı','Size and edge description'),t('Üretici seri tanımı','Manufacturer grade'),t('Yüzey','Finish')].map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead><tbody>{rows.map((row,index)=><tr key={index}><th scope="row">{row.sizeDescription}</th><td>{row.designation}</td><td>{row.finish}</td></tr>)}</tbody></table></div>
 <p><a href={s.source} target="_blank" rel="noopener noreferrer">{t('Üreticinin model sayfasını aç','Open manufacturer model page')} ↗</a></p></section>;
}
