import {locationSchema} from '../location-schema';
import company from '../company-data.json';
import {companyLocation,locationDetails,locationHref,locationIds} from '../location-pages';

export function LocationDirectory({en=false}:{en?:boolean}){
 const t=(tr:string,eng:string)=>en?eng:tr;
 return <section id="showrooms" className="rn-container rn-section" aria-labelledby="location-directory-heading"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(locationSchema).replace(/</g,'\\u003c')}}/><h2 id="location-directory-heading">{t('Ofis, fabrika ve showroom adresleri','Office, factory and showroom locations')}</h2><p>{t(company.visitingHours.tr,company.visitingHours.en)}</p><div className="rn-document-grid">{locationIds.map(id=>{const location=companyLocation(id);return <article key={id}><h3><a href={locationHref(id,en)}>{en?locationDetails[id].en:locationDetails[id].tr} ↗</a></h3><address lang="tr" dir="ltr">{location.address.streetAddress}<br/>{location.address.addressLocality} / {location.address.addressRegion}, Türkiye</address><p><a href={`tel:${location.telephone.replaceAll(' ','')}`}>{location.telephone}</a></p><p><a className="rn-link" href={locationHref(id,en)}>{t('Adres, yol tarifi ve ziyaret ayrıntıları','Address, directions and visit details')} →</a></p></article>;})}</div></section>;
}
