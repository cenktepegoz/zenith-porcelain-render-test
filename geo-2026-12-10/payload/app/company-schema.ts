import company from './company-data.json' with {type:'json'};

const orgId = company.organization['@id'];
export function serviceArea(slug: string) {
  if (['mutfak-tezgahlari', 'yeni-nesil-mutfak-tezgahi-detaylari'].includes(slug)) {
    return company.countertopServiceCities.map(name => ({'@type':'City', name}));
  }
  if (['porselen-masa-ve-sehpalar', 'porselen-lavabo-cozumleri'].includes(slug)) {
    return [{'@type':'Country', name:'Türkiye'}];
  }
  // Do not turn export enquiries into a blanket local installation claim.
  return undefined;
}
export const organizationSchema = {
  ...company.organization,
  location: company.locations.map(location => ({'@id':location['@id']})),
  hasOfferCatalog: {
    '@type':'OfferCatalog',
    name:'Zenith Porcelain üretim ve uygulama yetkinlikleri',
    itemListElement:company.services.map(service => ({
      '@type':'Offer', itemOffered:{'@type':'Service', name:service.name, provider:{'@id':orgId},
        ...(service.id==='countertops' ? {description:company.scope.tr} : {}),
        ...(service.id==='basins'||service.id==='tables' ? {areaServed:[{'@type':'Country',name:'Türkiye'}]} : {}),
      },
    })),
  },
};
