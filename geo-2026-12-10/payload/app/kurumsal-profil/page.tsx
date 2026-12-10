import {locationSchema} from "../location-schema";
import company from "../company-data.json";
import type { Metadata } from "next";
import SubpageShell from "../components/subpage-shell";
import { breadcrumbSchema, localizedAlternates } from "../seo";

export const metadata: Metadata = {
  title: "Kurumsal Profil ve Üretim Yetkinlikleri",
  description: "Zenith Porcelain şirket bilgileri, üretim altyapısı, uygulama alanları, lokasyonları ve uluslararası proje yetkinlikleri.",
  alternates: localizedAlternates("/kurumsal-profil"),
  openGraph: {
    title: "Zenith Porcelain Kurumsal Profil",
    description: "Dijital ölçümden ileri üretim ve montaja Zenith Porcelain'in doğrulanmış kurumsal ve teknik yetkinlikleri.",
    type: "profile",
    url: "https://zenithporcelain.com/kurumsal-profil",
    images: ["/images/legacy/eskisehir-factory.webp"],
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://zenithporcelain.com/kurumsal-profil#profile",
  url: "https://zenithporcelain.com/kurumsal-profil",
  name: "Zenith Porcelain Kurumsal Profil ve Üretim Yetkinlikleri",
  dateModified: company.reviewed,
  mainEntity: { "@id": "https://zenithporcelain.com/#organization" },
};

export default function CompanyProfilePage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Ana Sayfa", path: "/" },
    { name: "Kurumsal Profil", path: "/kurumsal-profil" },
  ]);

  return (
    <SubpageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(locationSchema).replace(/</g,'\\u003c')}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([profileSchema, breadcrumb]) }} />

      <section className="sub-hero section-shell">
        <p className="eyebrow">Doğrulanmış şirket ve yetkinlik profili</p>
        <h1>Porseleni yüzeyden ürüne dönüştüren mühendislik.</h1>
        <p>Zenith Porcelain, büyük ebat porselen, mermer ve kuvars plakaları projeye göre ölçen, teknik olarak çözen, işleyen ve uygulayan Türkiye merkezli bir uygulamacı üreticidir. Bu sayfa şirketin resmî bilgileri ile üretim ve hizmet kapsamı için temel kaynaktır.</p>
      </section>

      <section className="about-feature">
        <img src="/images/legacy/eskisehir-factory.webp" alt="Zenith Porcelain Eskişehir entegre üretim tesisi" />
        <div>
          <p className="eyebrow light">Türkiye'den dünyaya</p>
          <h2>Ölçümden montaja tek teknik sorumluluk.</h2>
          <p>Leica iCON iCS50 3D dijital ölçüm, GMM İtalyan 5 eksen CNC, Dry Cut CNC cam kesim, su jeti ve cam-porselen laminasyon altyapısını teknik projelendirme, kalite kontrol ve profesyonel montajla bir araya getiriyoruz. Mimarlar, müteahhitler, mutfak ve banyo üreticileri, mobilya üreticileri, HORECA işletmeleri ve uluslararası alıcılarla çalışıyoruz.</p>
        </div>
      </section>

      <section className="detail-section section-shell">
        <div className="section-heading"><div><p className="eyebrow">Temel yetkinlikler</p><h2>Zenith Porcelain ne yapar?</h2></div><p>Hazır plakayı yalnızca kesmiyor, saha verisini üretilebilir detaya ve kullanıma hazır ürüne dönüştürüyoruz.</p></div>
        <div className="benefit-grid">
          <div><span>01</span><h2>Proje ve ölçüm</h2><p>Leica iCON iCS50 ile üç boyutlu saha ölçümü, teknik çizim, birleşim, kenar, boşluk ve damar yönü planlaması.</p></div>
          <div><span>02</span><h2>İleri üretim</h2><p>5 eksen CNC, su jeti, Dry Cut CNC cam kesim, hassas delik ve boşluk işleme, cam-porselen laminasyonu.</p></div>
          <div><span>03</span><h2>Uygulama ve teslim</h2><p>Kalite kontrol, parça kodlama, sevkiyat planı ve profesyonel montajla sahada kontrollü tamamlanma.</p></div>
        </div>
      </section>

      <section className="application-band">
        <div className="section-shell two-col">
          <div><p className="eyebrow light">Ürün ve proje kapsamı</p><h2>Teknik yüzeyden<br />bitmiş ürüne.</h2></div>
          <ul>
            <li>Mutfak ve banyo tezgâhları</li>
            <li>Entegre porselen lavabolar</li>
            <li>Porselen masa ve sehpalar</li>
            <li>3 mm porselen mobilya yüzeyleri</li>
            <li>Duvar, zemin ve merdiven kaplamaları</li>
            <li>Otel, restoran, mağaza ve özel mimari projeler</li>
            <li>CNC ve su jeti fason üretim</li>
            <li>OEM ve ihracat üretimi</li>
          </ul>
        </div>
      </section>

      <section className="detail-section section-shell">
        <div className="two-col">
          <div><p className="eyebrow">Tesis ve lokasyonlar</p><h2>İstanbul, Eskişehir ve Ankara'da doğrudan temas.</h2></div>
          <div>
            {company.locations.map(location => <p key={location.id}><strong>{location.name}:</strong> {location.address.streetAddress}, {location.address.addressLocality} / {location.address.addressRegion} · <a href={new URL(location.url).pathname}>Ziyaret ayrıntıları →</a></p>)}
            <p><strong>Üretim alanı:</strong> {company.facility.indoorSquareMetres.toLocaleString('tr-TR')} m² kapalı ve {company.facility.outdoorSquareMetres.toLocaleString('tr-TR')} m² açık alan</p>
            <p><strong>Ziyaret saatleri:</strong> {company.visitingHours.tr}</p>
            <p><strong>Hizmet kapsamı:</strong> {company.scope.tr}</p>
          </div>
        </div>
      </section>

      <section className="values section-shell">
        <article><span>01</span><h2>Resmî kimlik</h2><p>{company.organization.legalName}. {company.organization.identifier.map(item => `${item.propertyID} ${item.value}`).join(". ")}. İlk tescil {new Intl.DateTimeFormat("tr-TR", {timeZone:"UTC"}).format(new Date(`${company.organization.foundingDate}T00:00:00Z`))}.</p></article>
        <article><span>02</span><h2>Bağımsız görünürlük</h2><p>Eskişehir Sanayi Odası ve Ekonomim, Zenith Porcelain'in entegre üretim yatırımı ile Avrupa ve MENA pazarlarına yönelik büyüme yaklaşımını bağımsız haberlerinde yayımladı.</p><a className="text-link" href="https://www.eso.org.tr/zenith-porcelain-avrupa-pazarinda-buyumeyi-hedefliyor" target="_blank" rel="noreferrer">ESO haberini okuyun</a><br /><a className="text-link" href="https://www.ekonomim.com/sehirler/zenith-porcelaincenk-tepegoz-avrupa-pazarinda-buyumeyi-hedefliyoruz-haberi-900744" target="_blank" rel="noreferrer">Ekonomim haberini okuyun</a></article>
        <article><span>03</span><h2>Tamamlayıcı ürünler</h2><p>Evye ve Marmox ürün gruplarındaki distribütörlük faaliyetleri, yüzey üretiminin tamamlayıcı ihtiyaçlarını tek teknik temas altında değerlendirmeyi sağlar.</p></article>
      </section>

      <section className="detail-section section-shell">
        <div className="two-col">
          <div><p className="eyebrow">Makine tarafından okunabilir kaynaklar</p><h2>Tek ve tutarlı şirket bilgisi.</h2></div>
          <div><p>Arama motorları, yapay zekâ sistemleri, basın ve iş ortakları için bu sayfa ile aşağıdaki dosyalar aynı doğrulanmış şirket bilgisini sunar.</p><p><a className="text-link" href="/llms.txt">Kısa AI kaynak özeti</a><br /><a className="text-link" href="/llms-full.txt">Ayrıntılı AI kaynak dosyası</a><br /><a className="text-link" href="/zenith-porcelain-company-profile.json">JSON şirket profili</a></p></div>
        </div>
      </section>

      <section className="sub-cta"><div><p className="eyebrow light">Proje ve iş ortaklığı</p><h2>Teknik çiziminizi veya proje kapsamınızı paylaşın.</h2></div><a className="button button-light" href="https://wa.me/908502425900?text=Merhaba%20Zenith%20Porcelain%2C%20projemi%20veya%20i%C5%9F%20ortakl%C4%B1%C4%9F%C4%B1%20talebimi%20payla%C5%9Fmak%20istiyorum.">WhatsApp ile Görüşün</a></section>
    </SubpageShell>
  );
}
