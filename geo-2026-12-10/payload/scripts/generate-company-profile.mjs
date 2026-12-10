import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
import company from '../app/company-data.json' with {type:'json'};
import {organizationSchema} from '../app/company-schema.ts';
import {locationSchema} from '../app/location-schema.ts';

const base=company.organization.url.replace(/\/$/,'');
const org=company.organization;
const bullets=values=>values.map(value=>`- ${value}`).join('\n');
const sources=[['Company profile','/kurumsal-profil'],['About','/hakkimizda'],['Capabilities','/uretim-teknolojileri'],['Application and inspiration archive','/projeler'],['Completed Zenith applications with mixed slab brands','/projeler/laminam-porselen-uygulamalari'],['Professionals','/profesyoneller'],['Contact and locations','/iletisim'],['Service regions','/bolge'],['Export and OEM enquiries','/en/export-oem'],['English company profile','/en/company-profile'],['Technical resources','/teknik-kaynaklar']];
const official=bullets(org.sameAs);
const references=bullets(org.subjectOf.map(item=>`${item.publisher.name}: ${item.url}`));
const scope=company.scope.en;
const locations=company.locations.map(location=>`### ${location.name}\n\n${location.address.streetAddress}, ${location.address.addressLocality}, ${location.address.addressRegion}, Türkiye\nCanonical location: ${location.url}\nVisiting hours: ${company.visitingHours.en}`).join('\n\n');
const contact=bullets([`Telephone: ${org.telephone}`,`WhatsApp: ${company.whatsapp}`,`Email: ${org.email}`]);
const authority=bullets(sources.map(([label,path])=>`${label}: ${base}${path}`));
const accuracy='The canonical HTML pages and current manufacturer documents govern product and project information. Zenith purchases and fabricates slabs; it is not a raw slab manufacturer. Application references do not establish a completed Zenith project unless the fabrication or installation role is explicitly stated. The completed application selection includes Laminam and other slab brands; the collection label does not assign a manufacturer or model to each photograph. Product availability, dimensions, performance, certification, warranty, prices and lead times are confirmed for the actual product and written scope. The website does not publish prices. Zenith does not offer facade systems. No award, dealer status, certification or destination installation coverage is implied.';
const short=`# ${org.name}\n\n> ${company.descriptionEn}\n\n## Authoritative sources\n\n${authority}\n\n## Fabrication capabilities\n\n${bullets(company.services.map(item=>item.en))}\n\n## Service scope\n\n${scope}\n\n## Official profiles\n\n${official}\n\n## Published company references\n\n${references}\n\n## Visiting hours\n\n${company.visitingHours.en}\n\n## Contact\n\n${contact}\n\n## Machine-readable profile\n\n- ${base}/llms-full.txt\n- ${base}/zenith-porcelain-company-profile.json\n\n${accuracy}\n`;
const full=`# ${org.name}: company and service profile\n\nProfile content reviewed: ${company.reviewed}\nCanonical website: ${org.url}\n\n## Company identity\n\n${company.descriptionEn}\n\n${bullets([`Legal name: ${org.legalName}`,...org.identifier.map(item=>`${item.propertyID}: ${item.value}`),`Initial registration: ${org.foundingDate}`])}\n\n## Fabrication capabilities\n\n${bullets(company.services.map(item=>item.en))}\n\n## Production infrastructure\n\n${bullets(company.equipment)}\n\nFacility: ${company.facility.indoorSquareMetres} m² indoor and ${company.facility.outdoorSquareMetres} m² outdoor space. Floor area is not production capacity.\n\n## Service scope\n\n${scope}\n\n## Locations\n\n${locations}\n\nThe former Teksan / Adahisar factory address is closed. The current factory is at Osmangazi Caddesi No:48. Confirm sample availability before travel.\n\n## Authoritative HTML sources\n\n${authority}\n\n## Official profiles\n\n${official}\n\n## Published company references\n\n${references}\n\n## Contact\n\n${contact}\n\n## Accuracy and scope\n\n${accuracy}\n`;
const outputs={'public/llms.txt':short,'public/llms-full.txt':full,'public/zenith-porcelain-company-profile.json':JSON.stringify({'@context':'https://schema.org','@graph':[organizationSchema,...locationSchema['@graph']]},null,2)+'\n'};
for(const [file,text] of Object.entries(outputs)) {
 if(process.argv.includes('--check')) {if(fs.readFileSync(path.join(root,file),'utf8')!==text)throw new Error(`Generated profile out of date: ${file}`);}
 else fs.writeFileSync(path.join(root,file),text);
}
console.log(`${process.argv.includes('--check')?'Verified':'Generated'} company JSON and AI profiles from app/company-data.json`);
