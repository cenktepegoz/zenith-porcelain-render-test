import company from "../company-data.json";
import type { Metadata } from "next";
import SubpageShell from "../components/subpage-shell";
import { locationSchema } from "../location-schema";
import { localizedAlternates } from "../seo";

export const metadata: Metadata = {
  title: "İletişim, Merkez, Fabrika ve Showroomlar",
  description: "Zenith Porcelain İstanbul merkez ofis, Eskişehir fabrika, Ankara ve Eskişehir showroom adresleri; telefon, WhatsApp ve proje iletişimi.",
  alternates: localizedAlternates("/iletisim"),
};



export default function Page() {
  return <SubpageShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(locationSchema) }} />
    <section className="sub-hero section-shell"><p className="eyebrow">İletişim & lokasyonlar</p><h1>Projenizi doğru<br />ekiple başlatın.</h1><p>Merkez ofisimiz, üretim tesisimiz ve showroomlarımız; numune inceleme, teknik değerlendirme, keşif ve proje görüşmeleri için hizmet verir.</p></section>
    <section id="showrooms" aria-label="Showroomlar ve lokasyonlar" className="contact-grid section-shell">
      {company.locations.map(location => <div id={location.id} key={location.id}><p className="eyebrow">{location.typeTr}</p><h2>{location.cityLabel}</h2><p>{location.address.streetAddress}<br />{location.address.addressLocality} / {location.address.addressRegion}</p><p>{company.visitingHours.tr}</p>{location.id===company.formerFactory.currentLocationId && <p>Teksan / Adahisar’daki eski adresimiz kapalıdır. Üretim tesisimiz Osmangazi Caddesi No:48 adresinde hizmet verir.</p>}<p>Görmek istediğiniz numunenin bulunurluğunu ziyaret öncesinde teyit edin.</p><a className="text-link" href={locationSchema['@graph'].find(item => item['@id']===location['@id'])?.hasMap} target="_blank" rel="noreferrer">Haritada açın</a><p><a className="text-link" href={new URL(location.url).pathname}>Adres ve ziyaret ayrıntıları →</a></p></div>)}
      <div><p className="eyebrow">Doğrudan iletişim</p><h2><a href="tel:+902222555400">+90 222 255 54 00</a></h2><p><a href="mailto:info@zenithporcelain.com">info@zenithporcelain.com</a><br /><a href="https://wa.me/908502425900">WhatsApp: +90 850 242 59 00</a><br /><a href="https://instagram.com/zenith_porcelain">Instagram: @zenith_porcelain</a></p><a className="button button-dark" href="/#contact">Projenizi Gönderin</a></div>
    </section>
    <section className="detail-section section-shell"><h2>Ölçü, montaj ve sevkiyat kapsamı</h2><p>{company.scope.tr}</p></section>
    <section className="appointment-band"><div><p className="eyebrow light">Showroom ve keşif randevusu</p><h2>Yüzeyi görün, teknik koşulları birlikte doğrulayalım.</h2><p>Showroom ziyareti veya saha keşfi için proje konumu, ürün türü ve tercih ettiğiniz zaman aralığını paylaşın.</p></div><a className="button button-light" href="/#contact">Randevu Talebi Oluşturun</a></section>
  </SubpageShell>;
}
