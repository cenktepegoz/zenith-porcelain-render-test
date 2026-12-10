import company from './company-data.json' with {type:'json'};
export const locationSchema = {
  '@context':'https://schema.org',
  '@graph':company.locations.map(({id,typeTr,cityLabel,...location}) => ({
    ...location,
    openingHoursSpecification:[{
      "@type":"OpeningHoursSpecification",
      dayOfWeek:company.visitingHours.days.map(day=>`https://schema.org/${day}`),
      opens:company.visitingHours.opens,closes:company.visitingHours.closes,
    }],
    url:`${company.organization.url}iletisim#${id}`,
    hasMap:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.address.streetAddress} ${location.address.addressLocality} ${location.address.addressRegion}`)}`,
  })),
};
