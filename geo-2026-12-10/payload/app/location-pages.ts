import company from './company-data.json' with {type:'json'};
import type {Metadata} from 'next';

const details={
 'istanbul-office':{trSlug:'istanbul-merkez-ofis',enSlug:'istanbul-office',tr:'İstanbul merkez ofis',en:'İstanbul head office',trIntro:'Zenith Porcelain’in İstanbul merkez ofisi Şişli, Esentepe’de bulunur. Ziyaretinizi planlarken ofis adresini fabrika ve showroom adreslerinden ayrı değerlendirin.',enIntro:'Zenith Porcelain’s İstanbul head office is in Esentepe, Şişli. Use the office address when planning an office visit; the factory and showrooms have separate addresses.'},
 'eskisehir-factory':{trSlug:'eskisehir-fabrika',enSlug:'eskisehir-factory',tr:'Eskişehir fabrika',en:'Eskişehir factory',trIntro:'Eskişehir’deki güncel üretim tesisi Odunpazarı, 75. Yıl OSB’de Osmangazi Caddesi No:48 adresindedir. Teksan / Adahisar’daki eski fabrika adresi tamamen kapalıdır.',enIntro:'The current Eskişehir production facility is at Osmangazi Caddesi No:48 in 75. Yıl OSB, Odunpazarı. The former Teksan / Adahisar factory location is permanently closed.'},
 'ankara-showroom':{trSlug:'ankara-showroom',enSlug:'ankara-showroom',tr:'Ankara showroom',en:'Ankara showroom',trIntro:'Ankara showroom adresimiz Altındağ, Siteler’dedir. Görmek istediğiniz marka, model ve yüzey numunesinin burada bulunup bulunmadığını gelmeden önce teyit edin.',enIntro:'The Ankara showroom is in Siteler, Altındağ. Before travelling, confirm whether the brand, model and finish sample you wish to see is available at this location.'},
 'eskisehir-showroom':{trSlug:'eskisehir-showroom',enSlug:'eskisehir-showroom',tr:'Eskişehir showroom',en:'Eskişehir showroom',trIntro:'Eskişehir showroom Tepebaşı, Batıkent’te Bülent Ecevit Bulvarı üzerindedir. Showroom ile Odunpazarı’ndaki fabrika ayrı lokasyonlardır; ziyaret adresini buna göre seçin.',enIntro:'The Eskişehir showroom is on Bülent Ecevit Bulvarı in Batıkent, Tepebaşı. It is separate from the factory in Odunpazarı; choose the address that matches your visit.'},
} as const;
export type LocationId=keyof typeof details;
export const locationIds=Object.keys(details) as LocationId[];
export const locationDetails=details;
export const locationHref=(id:LocationId,en=false)=>`${en?'/en/locations':'/lokasyonlar'}/${en?details[id].enSlug:details[id].trSlug}`;
export function locationIdFromSlug(slug:string,en=false){return locationIds.find(id=>(en?details[id].enSlug:details[id].trSlug)===slug);}
export function companyLocation(id:LocationId){return company.locations.find(location=>location.id===id)!;}
export function locationAlternates(id:LocationId){return {'tr-TR':'https://zenithporcelain.com'+locationHref(id),en:'https://zenithporcelain.com'+locationHref(id,true),'x-default':'https://zenithporcelain.com'+locationHref(id)};}
export function locationMetadata(id:LocationId,en=false):Metadata{
 const title=`${en?details[id].en:details[id].tr} | Zenith Porcelain`;
 const description=en?details[id].enIntro:details[id].trIntro;
 return {title:{absolute:title},description,alternates:{canonical:locationHref(id,en),languages:locationAlternates(id)},openGraph:{title,description,url:locationHref(id,en),type:'website',locale:en?'en_GB':'tr_TR',images:[]},twitter:{card:'summary',title,description,images:[]}};
}
