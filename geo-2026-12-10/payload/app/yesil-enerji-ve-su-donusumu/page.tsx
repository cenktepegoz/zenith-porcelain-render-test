import type { Metadata } from "next";
import SubpageShell from "../components/subpage-shell";
import { localizedAlternates } from "../seo";

export const metadata: Metadata = {
  title: "Su Geri Kazanımı ve Üretim Yaklaşımı",
  description: "Zenith Porcelain’in üretimde su arıtma ve yeniden kullanım yaklaşımı: reverse ozmoz, proses suyu geri kazanımı ve projeye özel veri talepleri.",
  alternates: localizedAlternates("/yesil-enerji-ve-su-donusumu"),
  openGraph: {
    title: "Su Geri Kazanımı ve Üretim Yaklaşımı | Zenith Porcelain",
    description: "Üretim suyunun arıtılması ve uygun proseslerde yeniden kullanılması için yürüttüğümüz yaklaşımı keşfedin.",
    images: ["/images/reverse-osmoz-endustriyel-aritma.jpg"],
  },
};

const cycle = [
  ["01", "Toplama", "Kesim, işleme ve temizlik süreçlerinde geri kazanıma uygun su kontrollü biçimde geri kazanım hattına alınır."],
  ["02", "Ön arıtma", "Partiküller, tortu ve proses kalıntıları ayrıştırılarak su reverse ozmoz aşamasına hazırlanır."],
  ["03", "Reverse ozmoz", "Membran arıtımı, düşük mineralli arıtılmış su ile daha yoğun bir konsantre akımı ayırır. Her akımın yönetimi proses koşullarına göre değerlendirilir."],
  ["04", "Yeniden kullanım", "Arıtılan su, niteliğine uygun üretim ve temizlik noktalarında yeniden kullanılır; taze su ihtiyacı ve sistemden çıkan akımlar ayrıca izlenmelidir."],
];

export default function Page() {
  return (
    <SubpageShell>
      <section className="green-hero">
        <div className="green-hero-copy">
          <p className="eyebrow">Sorumlu üretim yaklaşımı</p>
          <h1>Suyu arıtıyor,<br />yeniden kullanıyoruz.</h1>
          <p>Su arıtma ve geri kazanım sistemlerimizle, uygun proses suyunu yeniden kullanıma hazırlıyoruz. Reverse ozmozla arıtılan suyu makine ve ürün temizliğinde mineral izi riskini azaltmak amacıyla kullanıyoruz.</p>
          <a className="button button-dark" href="/#contact">Sürdürülebilir üretim hakkında bilgi alın</a>
        </div>
        <div className="green-hero-visual">
          <span className="green-orbit" aria-hidden="true" />
          <img src="/images/reverse-osmoz-endustriyel-aritma.jpg" alt="Zenith Porcelain endüstriyel reverse ozmoz su arıtma sistemi" />
          <div className="green-hero-note"><strong>Geri kazanım</strong><span>Arıt · Kullan · Geri kazan · Yeniden kullan</span></div>
        </div>
      </section>

      <section className="green-principles section-shell">
        <div className="section-heading">
          <div><p className="eyebrow">Temiz yüzey, temiz gelecek</p><h2>Üretim kalitesiyle çevresel sorumluluk aynı sistemde.</h2></div>
          <p>Su arıtma ve uygun proses suyunun yeniden kullanılmasıyla temizlik kalitesini desteklemeyi ve yeni su ihtiyacını azaltmayı hedefliyoruz. Sonuçlar suyun niteliğine, proses koşullarına ve işletme ayarlarına bağlıdır.</p>
        </div>
        <div className="green-benefits">
          <article><span>01</span><h3>Mineral izi riskini azaltma</h3><p>Reverse ozmozla çözünmüş mineral miktarının azaltılması, son temizlikte mineral izi riskini azaltmaya yardımcı olabilir. Yüzeyin niteliği, kullanılan temizlik yöntemi ve kurutma koşulları da sonucu etkiler.</p></article>
          <article><span>02</span><h3>Suyun yeniden kullanımı</h3><p>Geri kazanıma uygun proses suyu toplanır, arıtılır ve uygun kullanım noktalarına geri beslenir. Geri kazanım, taze su ihtiyacının veya atık suyun tamamen ortadan kalktığı anlamına gelmez.</p></article>
          <article><span>03</span><h3>Daha düşük çevresel yük</h3><p>Kontrollü geri kazanım; su tüketimini, atık su miktarını ve doğal kaynaklar üzerindeki baskıyı azaltmayı hedefler.</p></article>
        </div>
      </section>

      <section className="green-cycle">
        <div className="green-cycle-media">
          <img src="/images/kapali-devre-su-geri-kazanim.jpg" alt="Endüstriyel kapalı devre su geri kazanım ve arıtma ünitesi" />
        </div>
        <div className="green-cycle-copy">
          <p className="eyebrow light">Suyun yolculuğu</p>
          <h2>Toplamadan arıtmaya,<br />yeniden kullanım adımları.</h2>
          <div className="green-cycle-list">{cycle.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </div>
      </section>

      <section className="green-impact section-shell">
        <div><p className="eyebrow">Zenith yaklaşımı</p><h2>Kaynağı koruyan teknoloji, kaliteyi yükselten proses.</h2></div>
        <blockquote>“Sürdürülebilirlik bizim için üretimden sonra eklenen bir söylem değil; suyun tesise girişinden yeniden kullanıma kadar tasarlanan teknik bir disiplindir.”</blockquote>
        <p>Projeniz için su tüketimi veya geri kazanım verisi gerekiyorsa dönem ve kapsamı belirtin. Sayısal tasarruf oranı; taze su girişi, yeniden kullanılan su ve sistemden çıkan akımların aynı dönem için ölçülmesini gerektirir.</p>
      </section>

      <section className="sub-cta green-cta"><div><p className="eyebrow light">Geleceğe uyumlu üretim</p><h2>Projelerinizi çevresel sorumlulukla üretelim.</h2></div><a className="button button-light" href="/#contact">Projenizi Anlatın</a></section>
    </SubpageShell>
  );
}
