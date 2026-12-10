import MediaAttribution from "../../components/media-attribution";
import type { Metadata } from "next";
import SubpageShell from "../../components/subpage-shell";
import ResilientImage from "../../components/resilient-image";
import { breadcrumbSchema } from "../../seo";
import "../horeca-project.css";

const path = "/projeler/otel-cafe-restoran-porselen-projesi";
const image = "/images/projects/otel-cafe-restoran-porselen-projesi.jpg";

export const metadata: Metadata = {
  title: "Otel, Kafe ve Restoran Porselen Projeleri",
  description:
    "Otel, kafe ve restoran projelerinde porselen masa, servis bankosu, bar, duvar ve özel mobilya yüzeyleri için Zenith Porcelain yaklaşımı.",
  alternates: { canonical: path },
  openGraph: {
    title: "Otel, Kafe ve Restoran Porselen Projeleri",
    description:
      "Yoğun kullanıma uygun porselen yüzeyleri tasarım, üretim ve uygulama bütünlüğüyle ele alan Zenith Porcelain proje yaklaşımı.",
    type: "article",
    url: path,
    images: [
      {
        url: image,
        width: 1333,
        height: 2000,
        alt: "Otel, kafe ve restoran projesinde servis bankosu ve çağdaş iç mekân",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Otel, Kafe ve Restoran Porselen Projeleri",
    description: "HORECA projeleri için ölçüye özel porselen yüzey çözümleri.",
    images: [image],
  },
};

const decisions = [
  ["01", "Yoğun kullanım", "Servis temposu, darbe riski, sıcak ekipman ve günlük temizlik döngüsü yüzey ve detay seçiminde birlikte değerlendirilir."],
  ["02", "Hijyen ve bakım", "Birleşim, kenar ve ekipman çevresi detayları; hızlı, erişilebilir ve düzenli temizlik hedefiyle projelendirilir."],
  ["03", "Tekrarlanabilir üretim", "Masa, banko ve mobilya yüzeylerinde ölçü, desen yönü ve kenar standardı adetli üretim için tanımlanır."],
  ["04", "Fazlı uygulama", "Ölçüm, üretim, kodlu paketleme ve montaj; işletmenin açılış veya yenileme programıyla uyumlu planlanır."],
] as const;

const process = [
  "Mimari brief, plan ve kullanım senaryosunun incelenmesi",
  "Malzeme, ölçü, kenar, birleşim ve ekipman detaylarının belirlenmesi",
  "Numune, mock-up veya shopdrawing onayı",
  "CNC ve su jeti destekli kontrollü üretim",
  "Kodlu sevkiyat, saha koordinasyonu ve profesyonel montaj",
];

const faq = [
  {
    q: "Otel, kafe ve restoran projelerinde hangi porselen uygulamalar yapılabilir?",
    a: "Masa ve sehpa tablaları, servis ve bar bankoları, resepsiyon yüzeyleri, duvar kaplamaları, banyo tezgâhları ve ölçüye özel mobilya yüzeyleri üretilebilir.",
  },
  {
    q: "Adetli masa ve mobilya yüzeyi üretimi yapılabilir mi?",
    a: "Evet. Prototip veya numune onayından sonra ölçü, kenar, bağlantı ve kalite standardı tanımlanarak tekrarlanabilir üretim planlanabilir.",
  },
  {
    q: "Yenileme projelerinde işletme programına göre çalışılabilir mi?",
    a: "Proje kapsamı, saha erişimi ve termin koşulları birlikte değerlendirilerek fazlı ölçüm, üretim, sevkiyat ve montaj planı oluşturulabilir.",
  },
];

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Otel, Kafe ve Restoran Projelerinde Porselen Yüzeyler",
    description: metadata.description,
    image: `https://zenithporcelain.com${image}`,
    datePublished: "2026-08-25",
    dateModified: "2026-12-10",
    mainEntityOfPage: `https://zenithporcelain.com${path}`,
    author: { "@id": "https://zenithporcelain.com/#organization" },
    publisher: { "@id": "https://zenithporcelain.com/#organization" },
    about: ["Otel projeleri", "Kafe projeleri", "Restoran projeleri", "Porselen yüzeyler"],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  const breadcrumb = breadcrumbSchema([
    { name: "Ana Sayfa", path: "/" },
    { name: "Projeler", path: "/projeler" },
    { name: "Otel, Kafe ve Restoran Projeleri", path },
  ]);

  return (
    <SubpageShell>
      <article className="hospitality-project">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([articleSchema, faqSchema, breadcrumb]) }}
        />

        <section className="hospitality-project-hero section-shell">
          <div className="hospitality-project-copy">
            <p className="eyebrow">Otel · Kafe · Restoran</p>
            <h1>Yoğun kullanıma göre tasarlanan porselen yüzeyler.</h1>
            <p>
              HORECA projelerinde estetik, günlük operasyon ve uygulama detayı aynı sistemin parçalarıdır. Zenith Porcelain; masa, servis bankosu, bar, resepsiyon ve özel mobilya yüzeylerini ölçümden üretime, sevkiyattan montaja kadar tek teknik akışta ele alır.
            </p>
            <div className="hospitality-project-actions">
              <a className="button button-dark" href="/#quote">Projenizi değerlendirelim</a>
              <a className="text-link" href="/cozumler/mimari-ve-ozel-projeler">Mimari çözümleri inceleyin</a>
            </div>
          </div>
          <figure>
            <ResilientImage
              src={image}
              alt="Otel, kafe ve restoran projesinde servis bankosu ve çağdaş iç mekân"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption>Servis akışı, yüzey detayı ve iç mimarinin birlikte değerlendirildiği HORECA proje yaklaşımı.<MediaAttribution src={image}/></figcaption>
          </figure>
        </section>

        <section className="detail-section section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Proje kararları</p>
              <h2>Tasarım kadar işletme koşulları da belirleyici.</h2>
            </div>
            <p>Doğru çözüm; yalnızca renk ve doku seçimiyle değil, yoğun kullanımın üretim ve montaj detaylarına doğru aktarılmasıyla oluşur.</p>
          </div>
          <div className="decision-grid">
            {decisions.map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="application-band">
          <div className="section-shell two-col">
            <div>
              <p className="eyebrow light">Uygulama alanları</p>
              <h2>Teknik olarak uyumlu, görsel olarak bütüncül.</h2>
            </div>
            <ul>
              <li>Kafe ve restoran masa tablaları</li>
              <li>Servis, bar ve karşılama bankoları</li>
              <li>Otel resepsiyon ve lobi yüzeyleri</li>
              <li>Otel banyo tezgâhları ve lavaboları</li>
              <li>Duvar, niş ve dekoratif kaplamalar</li>
              <li>Ölçüye özel mobilya yüzeyleri</li>
            </ul>
          </div>
        </section>

        <section className="detail-section section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Kontrollü üretim yolu</p>
              <h2>Projeden sahaya beş net adım.</h2>
            </div>
            <p>Mimar, yüklenici ve işletme ekibi için tek teknik muhatap; kararların kaybolmadığı, izlenebilir bir üretim akışı sağlar.</p>
          </div>
          <ol className="detail-process">
            {process.map((item, index) => (
              <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></li>
            ))}
          </ol>
          <div className="hospitality-related-links">
            <a href="/cozumler/porselen-masa-ve-sehpalar">Porselen masa çözümleri</a>
            <a href="/cozumler/banyo-tezgahlari-ve-lavabolar">Otel banyo çözümleri</a>
            <a href="/profesyoneller">Profesyonel proje desteği</a>
          </div>
        </section>

        <section className="faq section-shell">
          <div><p className="eyebrow">Sık sorulanlar</p><h2>Proje başlamadan önce.</h2></div>
          <div>{faq.map((item) => <details key={item.q}><summary>{item.q}<span>+</span></summary><p>{item.a}</p></details>)}</div>
        </section>

        <section className="sub-cta">
          <div><p className="eyebrow light">Yeni proje veya yenileme</p><h2>Planınızı paylaşın; yüzey, üretim ve uygulama modelini birlikte kuralım.</h2></div>
          <a className="button button-light" href="/#quote">Projenizi gönderin</a>
        </section>
      </article>
    </SubpageShell>
  );
}
