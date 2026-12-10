import {publishedLocalesForPage} from './localized-routes';
import { trTableEnhancement } from './porcelain-table-content';
import { inspirationSolutions } from './inspiration-solutions';

export type Solution = {
  slug: string; title: string; eyebrow: string; intro: string; image: string;
  benefits: { title: string; text: string }[]; applications: string[];
  process: string[]; faqs: { q: string; a: string }[];
  card?: { title: string; description: string };
  primaryCta?: string;
  why?: { heading: [string, string]; text: string };
  applicationsHeading?: [string, string];
  designPossibilities?: {
    eyebrow: string;
    heading: [string, string];
    items: { title: string; text: string }[];
  };
  featureMedia?: {
    eyebrow: string;
    heading: [string, string];
    description: string;
    items: { src: string; title: string; description: string; alt: string }[];
  };
  internalLinks?: { before: string; label: string; href: string; after?: string }[];
  gallery?: { title: string; description: string };
  finalCta?: { eyebrow: string; heading: [string, string]; button: string };
  availableLocales?: ("en" | "es" | "de" | "ar" | "it")[];
  video?: { src: string; poster: string; captions: string; title: string; description: string };
  imageAlt?: string;
  seo?: { title: string; description: string; keywords?: string[] };
  sections?: {
    eyebrow?: string;
    title: string;
    paragraphs: string[];
    items?: string[];
  }[];
  relatedLinks?: { title: string; href: string; description: string }[];
  decisions?: { number: string; title: string; text: string }[];
  references?: { label: string; url: string }[];
  comparisonTable?: {
    columns: [string, string, string];
    rows: { criterion: string; alternatives: string; porcelain: string }[];
    note: string;
  };
};

export const solutions: Solution[] = [
  ...inspirationSolutions,
{slug:"mutfak-tezgahlari",title:"Porselen mutfak tezgâhları",eyebrow:"Özel ölçü üretim ve montaj",image:"/images/zenith-hero-kitchen-1800.jpg",intro:"Mutfağı yalnızca bir yüzey olarak değil; dolap, evye, ocak, armatür, duvar ve kullanım alışkanlıklarının birlikte çalıştığı teknik bir bütün olarak ele alıyoruz. Dijital ölçümden profesyonel montaja kadar tüm süreci tek ekip yönetiyor.",benefits:[{title:"Leica iCON iCS50 ile doğru başlangıç",text:"Duvar, gönye, kot, dolap ve sabit elemanları milimetrik 3D saha verisine dönüştürür; üretim çizimini gerçek mekân geometrisine göre hazırlarız."},{title:"Evye ve ankastre detayları",text:"Alttan veya üstten evye, ocak kesimi, armatür, priz ve süpürgelik ilişkisini üretim çiziminde çözeriz."},{title:"Kontrollü kenar ve birleşim",text:"Pah, rodaj, kalınlaştırılmış ön alın ve köşe birleşimlerini tasarım beklentisine göre üretiriz."}],applications:["Mutfak tezgâhı","Ada ve yarımada","Tezgâh arası yüzey","Süpürgelik ve duvar dönüşü","Evye ve ocak kesimleri","Özel kenar detayları"],process:["Ön bilgi ve proje değerlendirmesi","Leica iCON iCS50 ile 3D dijital saha ölçümü","Üretim çizimi ve müşteri onayı","Kesim, CNC ve kenar işleme","Kalite kontrol, sevkiyat ve montaj"],faqs:[{"q":"Hangi şehirlerde ölçü ve montaj hizmeti veriyorsunuz?","a":"Eskişehir, Ankara, Bursa, Kütahya, Bilecik, Yalova ve Afyonkarahisar’da yerinde ölçü ve montaj hizmeti veriyoruz. Üretim, teslimat ve montaj kapsamı her proje için yazılı teklifte netleştirilir."},{q:"Mevcut mutfağa porselen tezgâh uygulanabilir mi?",a:"Evet. Mevcut dolapların taşıma, terazi ve ölçü durumu keşifte değerlendirilir; uygun detay buna göre projelendirilir."},{q:"Montaj sırasında evde kesim yapılır mı?",a:"Leica iCON iCS50 ölçüm verisi ve onaylanmış üretim çizimiyle parçaları tesiste tamamlayarak, uygun saha koşullarında montaj sırasında kesim ihtiyacını ortadan kaldırmayı hedefliyoruz."}]},
  {slug:"banyo-tezgahlari-ve-lavabolar",title:"Banyo tezgâhları ve lavabo yüzeyleri",eyebrow:"Hijyenik ve bütünleşik çözümler",image:"/images/zenith-porcelain-bathroom-1400.jpg",intro:"Banyo tezgâhını lavabo, armatür, gider, mobilya ve su akışıyla birlikte projelendiriyoruz. Böylece estetik kadar kullanım konforu ve mobilya güvenliği de üretimin parçası oluyor.",benefits:[{title:"Gözeneksiz ve kolay temizlenen yüzey",text:"Porselen yüzeyler su ve neme karşı kararlı yapısıyla banyo kullanımında hijyenik bir çözüm sunar."},{title:"Lavaboyla bütünleşen tasarım",text:"Lavabo formu, eğim, gider ve armatür konumunu tezgâh ve mobilyayla birlikte çözeriz."},{title:"Teknik ekip kontrolü",text:"Su akışını ve kullanım ergonomisini etkileyen kritik detaylar üretimden önce teknik çizimde doğrulanır."}],applications:["Banyo tezgâhı","Bütünleşik porselen lavabo","Çift lavabolu tezgâh","Duvardan duvara yüzey","Niş ve raf","Otel ve toplu konut banyoları"],process:["Mobilya ve armatür bilgilerinin alınması","Ölçü ve kullanım senaryosu","Lavabo, eğim ve gider detayının çizimi","Üretim ve su akış kontrolü","Sevkiyat ve profesyonel montaj"],faqs:[{q:"Porselen lavabo ölçüye özel üretilebilir mi?",a:"Evet. Genişlik, derinlik, lavabo formu ve armatür konumu proje koşullarına göre belirlenebilir."},{q:"Armatür konumu neden üretimden önce netleşmeli?",a:"Armatürün suyu doğru noktaya vermesi, sıçramayı azaltması ve mobilyayı koruması için lavabo geometrisiyle birlikte değerlendirilmesi gerekir."}]},
  {slug:"porselen-masa-ve-sehpalar",title:"Porselen masalar ve masa tablaları",eyebrow:"Cam-porselen laminasyon teknolojisi",image:"/images/zenith-porcelain-table-1400.jpg",intro:"İnce porseleni camla lamine ederek hafif, güçlü ve modern masa tablaları üretiyoruz. Mobilya markalarına prototipten seri üretime; mimari projelere ise ölçü ve forma özel çözümler sunuyoruz.",benefits:[{title:"İnce ve güçlü yapı",text:"Cam laminasyon, ince porselenin taşıma ve kullanım güvenliğini artırırken zarif görünümü korur."},{title:"Forma ve mekanizmaya uyum",text:"Dikdörtgen, oval, yuvarlak ve özel formlar; ayak ve açılır mekanizma detaylarına göre hazırlanır."},{title:"Seri üretimde tekrarlanabilirlik",text:"Model, ölçü, kenar ve bağlantı detaylarını standardize ederek mobilya markalarına düzenli üretim sağlarız."}],applications:["Yemek masası","Kafe ve restoran masası","Orta ve yan sehpa","Açılır-kapanır masa","Toplantı masası","Özel marka / OEM tabla"],process:["Model, ölçü ve adet briefi","Ayak veya mekanizma kontrolü","Numune ve üretim standardı","Laminasyon, kesim ve rodaj","Kalite, paketleme ve sevkiyat"],faqs:[{"q":"Tamamlanmış masa mı, yalnızca masa tablası mı satıyorsunuz?","a":"Her ikisini de sunuyoruz. Tamamlanmış porselen masa veya yalnızca porselen masa tablası için ölçü, model ve adet bilgileriyle teklif alabilirsiniz."},{"q":"Açılır-kapanır porselen masa seçenekleriniz var mı?","a":"Evet, açılır-kapanır masa seçeneklerimiz bulunuyor. Ölçü, model ve mekanizma seçimi sipariş öncesinde birlikte netleştirilir."},{"q":"Üretim süresi ne kadar?","a":"Ortalama üretim süresi yaklaşık üç haftadır. Kesin üretim ve teslimat takvimi, seçilen model, ölçü ve adet üzerinden sipariş sırasında teyit edilir."},{"q":"Türkiye geneline teslimat yapıyor musunuz?","a":"Evet. Türkiye geneline teslimat yapıyoruz. Nakliye bedeli ve teslimat organizasyonu, varış yeri ve sipariş adedine göre belirlenir."},{"q":"Mobilya üreticileri ve toplu projeler için üretim yapıyor musunuz?","a":"Mobilya ve masa üreticileri, mimarlar, otel, kafe ve restoran projeleri için çalışıyoruz. Ölçü, adet ve teknik ihtiyaçlara göre projeye özel teklif hazırlıyoruz."},{q:"Kendi masa ayağımıza uygun tabla üretebilir misiniz?",a:"Evet. Ayak, mekanizma ve bağlantı detayları teknik ekip tarafından incelenerek uygun ölçü ve bağlantı çözümü hazırlanır."},{q:"Mobilya markaları için adetli üretim yapıyor musunuz?",a:"Evet. Numune onayı sonrasında tekrarlanabilir model ve kalite standardıyla seri üretim planlanabilir."}]},
  {slug:"porselen-lavabo-cozumleri",title:"Projeye özel porselen lavabolar",eyebrow:"Form, eğim ve gider mühendisliği",image:"/images/zenith-porcelain-bathroom-1400.jpg",intro:"Tezgâhla bütünleşen veya bağımsız tasarlanan porselen lavaboları, yalnızca estetik bir obje olarak değil; doğru su akışı ve uzun süreli kullanım gerektiren teknik bir ürün olarak üretiyoruz.",benefits:[{title:"Tek parça görünüm",text:"Tezgâh ve lavabo aynı yüzey diliyle bütünleşir; mimari sadelik ve kolay bakım sağlanır."},{title:"Projeye özel geometri",text:"Lavabo ölçüsü, derinliği, taban eğimi ve gider noktası kullanım senaryosuna göre düzenlenir."},{title:"Mobilyayı koruyan detay",text:"Armatür menzili, taşma riski ve su akışı birlikte değerlendirilerek dolap üzerindeki risk azaltılır."}],applications:["Banyo dolabı lavabosu","Otel banyosu","Misafir WC","Çift lavabo","Duvar tipi lavabo","Özel tasarım lavabo"],process:["Tasarım ve armatür verileri","Teknik çizim ve su akışı çözümü","Numune veya mock-up değerlendirmesi","Kesim, birleştirme ve kalite kontrol","Paketleme ve uygulama"],faqs:[{"q":"Tek adet porselen lavabo sipariş edebilir miyim?","a":"Evet. Tek adet porselen lavabo siparişi kabul ediyoruz. Ölçü ve uygulama detaylarını paylaşarak projenize uygun teklif alabilirsiniz."},{"q":"Porselen lavabo üretimi ne kadar sürer?","a":"Ortalama üretim süresi yaklaşık iki haftadır. Üretim ve sevkiyat tarihleri, ürünün ölçüleri ve teknik özellikleri değerlendirilerek sipariş sırasında teyit edilir."},{"q":"Türkiye geneline gönderim yapıyor musunuz?","a":"Evet, Türkiye geneline sevkiyat yapıyoruz. Yerleştirme ve bağlantı koşulları sipariş öncesinde netleştirilir. Gerekli tesisat bağlantıları için uygun uzman desteği alınmalıdır."},{"q":"Lavaboyla birlikte banyo dolabı da geliyor mu?","a":"Hayır. Porselen lavabo teklifi yalnızca lavabo içindir; banyo dolabı dahil değildir. Ürün kapsamı, nakliye ve diğer teslimat koşulları yazılı teklifte belirtilir."},{q:"Her porselen deseninden lavabo yapılabilir mi?",a:"Plaka kalınlığı, desen yönü, ebat ve üretim detayı birlikte değerlendirilir; teknik olarak uygun yüzeyler önerilir."},{q:"Lavaboda su birikmemesi nasıl sağlanır?",a:"Taban eğimi, gider konumu ve armatür akışı üretim çiziminde birlikte hesaplanır ve üretimde kontrol edilir."}]},
  {slug:"marmox-destekli-porselen-lavabo-ve-tezgahlar",title:"Marmox destekli porselen lavabo ve tezgâhlar",eyebrow:"Hafif, rijit ve sürekli taşıyıcı altyapı",image:"/images/marmox-porselen-lavabo-tezgah-video.jpg",intro:"Porselen lavabo ve tezgâhların altında Marmox ile sürekli bir taşıyıcı gövde oluşturuyoruz. Boşlukları azaltan bu uygulama; yükün daha dengeli dağılmasına, yüzeydeki esnemenin sınırlanmasına ve sistemin darbelere karşı daha güvenli çalışmasına yardımcı olur.",video:{src:"/videos/marmox-porselen-lavabo-tezgah-guclendirme.mp4",poster:"/images/marmox-porselen-lavabo-tezgah-video.jpg",captions:"/videos/marmox-porselen-lavabo-tezgah-guclendirme-tr.vtt",title:"Marmox ile porselen lavabo ve tezgâh altyapısı",description:"Marmox tam dolgu ve taşıyıcı altyapının porselen lavabo ile tezgâh sistemlerinde yük dağılımı, rijitlik, yapışma, ağırlık ve ıslak hacim performansına katkısını anlatan uygulama videosu."},benefits:[{title:"Sürekli alt destek",text:"Porselenin altında mümkün olduğunca kesintisiz bir taşıyıcı yüzey oluşturularak noktasal yük ve boşluk kaynaklı gerilimlerin azaltılması hedeflenir."},{title:"Dengeli yük ve darbe dağılımı",text:"Rijit altyapı, kullanım yüklerinin ve darbelerin daha geniş bir alana aktarılmasına yardımcı olarak bütün sistemin dayanımını destekler."},{title:"Islak hacme uygun hafif gövde",text:"XPS çekirdekli Marmox levha, düşük ağırlıkla taşıyıcı bir gövde kurmaya imkân verir. Nihai su dayanımı; doğru yapıştırıcı, birleşim ve kenar yalıtımıyla birlikte sağlanır."}],applications:["Bütünleşik porselen lavabo","Banyo tezgâhı","Mutfak tezgâhı ve ada","Otel ve toplu konut banyoları","Özel ölçü lavabo gövdesi","Hafifletilmiş mobilya üstü yüzey"],process:["Proje, kullanım ve taşıyıcı mobilya analizi","Lavabo, gider ve donanım geometrisinin hazırlanması","Marmox gövde ve sürekli destek detayının oluşturulması","Uygun yapıştırıcıyla porselen kaplama ve birleşimlerin işlenmesi","Kenar, su yalıtımı ve nihai kalite kontrolü"],faqs:[{q:"Marmox porseleni kırılmaz hâle getirir mi?",a:"Hayır. Hiçbir altyapı porseleni kırılmaz yapmaz. Marmox ile oluşturulan sürekli ve rijit destek; esnemeyi, boşlukları ve noktasal gerilimleri azaltarak sistemin dayanımını artırmaya yardımcı olur."},{q:"Marmox kullanılan lavabo ve tezgâh tamamen su geçirmez midir?",a:"Levhanın XPS çekirdeği suya dayanıklıdır; ancak bitmiş sistemin su güvenliği, birleşimlerin, vida veya donanım geçişlerinin, kenarların ve yapıştırıcıların doğru detaylandırılmasına bağlıdır."}]},
  {slug:"mimari-ve-ozel-projeler",title:"Mimari yüzeyler ve özel projeler",eyebrow:"Tasarımdan uygulamaya teknik eşlik",image:"/images/cafe-restoran-projesi.jpeg",intro:"Standart ürünlerin yetmediği projelerde mimarın fikrini üretilebilir, sevk edilebilir ve uygulanabilir parçalar haline getiriyoruz. Detay çözümünden saha koordinasyonuna kadar teknik sorumluluk üstleniyoruz.",benefits:[{title:"Üretilebilirlik danışmanlığı",text:"Tasarım niyetini koruyarak plaka ölçüsü, birleşim, taşıyıcı ve montaj detaylarını optimize ederiz."},{title:"Hassas özel kesimler",text:"Su jeti ve CNC kabiliyetleriyle desen, delik, yazı, form ve birleşim gerektiren parçalar üretebiliriz."},{title:"Proje ve saha koordinasyonu",text:"Ölçüm, üretim sırası, paketleme ve montajı şantiye programıyla uyumlu planlarız."}],applications:["Duvar ve zemin","Merdiven ve basamak","Resepsiyon bankosu","Özel mobilya yüzeyi","Cosmati ve su jeti desen","Otel ve ticari alan"],process:["Mimari brief ve dosya inceleme","Malzeme, detay ve metraj analizi","Numune / mock-up / shopdrawing","Fazlı üretim ve kalite kontrol","Kodlu paketleme ve saha uygulaması"],faqs:[{q:"Mimarın çizimini üretim detayına dönüştürüyor musunuz?",a:"Evet. Uygulama ve üretim risklerini değerlendirerek shopdrawing ve detay önerileriyle proje ekibine destek veriyoruz."},{q:"Türkiye dışındaki projelere üretim yapılabilir mi?",a:"Proje, ebat, ambalaj ve teslim koşullarına göre ihracata uygun üretim ve paketleme modeli oluşturulabilir."}]},
  {
    slug: "yeni-nesil-mutfak-tezgahi-detaylari",
    title: "Yeni nesil mutfak tezgâhı detayları",
    eyebrow: "Mimar ve müteahhitler için",
    image: "/images/projects/invisible-induction-island-hero.jpg",
    imageAlt: "Görünmez ocaklı porselen şelale ada uygulaması",
    intro: "Tezgâh, mutfak projesinde en son düşünülen ama en son teslim edilen parçadır; anlaşmazlıkların çoğu buradan çıkar. Görünmez ocak, tam gövde plaka, entegre evye ve büyük formatla artık çizilen detay ile teslim edilen detay aynıdır. Dijital ölçümden montaja tüm süreci tek ekip yönetir.",
    card: {
      title: "Yeni Nesil Tezgâh Detayları",
      description: "Görünmez ocak, entegre evye ve tam gövde kenarlarla kesintisiz mutfak yüzeyi.",
    },
    primaryCta: "Projenizi teknik ekiple değerlendirin",
    availableLocales: [...publishedLocalesForPage("cozumler/yeni-nesil-mutfak-tezgahi-detaylari")],
    seo: {
      title: "Yeni nesil mutfak tezgâhı detayları | Zenith Porcelain",
      description: "Görünmez ocak, tam gövde 20 mm plaka, entegre evye ve şelale ada. Mimar ve müteahhitlerin tezgâh sorunlarını dijital ölçüm ve CNC üretimle çözüyoruz.",
      keywords: ["yeni nesil mutfak tezgâhı", "görünmez ocak", "porselen şelale ada", "entegre porselen evye", "tam gövde porselen"],
    },
    why: {
      heading: ["Çizim ile şantiye arasında", "tek muhatap."],
      text: "Mimar ile müteahhit arasındaki beş klasik tezgâh sorununu; numune-plaka farkı, ek yeri, kenar kırılması, ölçü uyumsuzluğu, ısı ve leke şikâyetini malzeme kadar süreçle çözüyoruz.",
    },
    benefits: [
      { title: "Görünmez ocak ve kesintisiz yüzey", text: "İndüksiyon ocağı uyumlu porselen plakanın altına gizleriz. Ada; tezgâh-ocak-tezgâh diye bölünmez, tek yüzey olarak yemek masasına dönüşür." },
      { title: "Tam gövde 20 mm ve gönyeli kenar", text: "Kenar görünümü seçilen plakanın gövde ve desen teknolojisine bağlıdır; 20 mm kalınlık tek başına damarların tüm kesitte devam ettiğini göstermez. Uygun plakada gönyeli birleşimle daha kalın bir görünüm tasarlanabilir; kesit numune ve çizimle onaylanır." },
      { title: "Entegre evye ve damlalık", text: "Uygun plaka ve onaylı sistemle hazne ve damlalık detayları tasarlanabilir. Birleşim, yapıştırma, sızdırmazlık ve destekler ayrıca çözülür. Çelik evyede sıfır (flush) montaj, ilgili evye ve plaka üreticilerinin detayları uygunsa değerlendirilir." },
    ],
    featureMedia: {
      eyebrow: "Görünmez ocak ve sıfır montaj",
      heading: ["Ocak görünmezken yüzey,", "çalışırken mutfak."],
      description: "Görünmez indüksiyon sistemi porselenin altında çalışır; kullanılmadığında ada kesintisiz bir hazırlık ve yemek yüzeyi olarak kalır. Projeye göre sıfır montajlı klasik ocak da aynı kotta çözülebilir.",
      items: [
        { src: "/images/projects/invisible-induction-before-after.jpg", title: "Tek yüzey, iki kullanım", description: "Kapalıyken kesintisiz çalışma yüzeyi; çalışırken doğrudan porselen üzerinde kontrollü indüksiyon alanı.", alt: "Görünmez indüksiyon ocağının kapalı ve çalışır durumunu yan yana gösteren porselen tezgâh" },
        { src: "/images/projects/invisible-induction-detail.jpg", title: "Porselen üzerinde doğrudan pişirme", description: "Ocak donanımı plakanın altında kalır; kontrol ünitesi erişilebilir, yüzey ise görsel bütünlüğünü korur.", alt: "Porselen tezgâhın altında çalışan görünmez indüksiyon ocağı ve üzerindeki tava" },
        { src: "/images/projects/flush-mount-cooktop.jpg", title: "Sıfır montaj ocak alternatifi", description: "Görünmez sistem tercih edilmediğinde ocak çerçevesi tezgâhla aynı kotta, temiz bir birleşimle uygulanabilir.", alt: "Porselen mutfak adasına yüzeyle aynı kotta sıfır montaj uygulanmış ocak" },
      ],
    },
    applicationsHeading: ["Tek malzeme,", "tavandan tezgâha."],
    applications: [
      "Şelale (waterfall) ada ve yarımada",
      "Görünmez ocaklı ada-masa",
      "Entegre evye ve damlalıklı tezgâh",
      "Tezgâhtan duvara kesintisiz arka panel",
      "6 mm plaka ile dolap kapağı ve açık raf kaplaması",
      "İç mutfaktan dış mutfağa devam eden tezgâh",
    ],
    designPossibilities: {
      eyebrow: "Mimar için tasarım olanakları",
      heading: ["Sorun \"olur mu?\" değil,", "\"ne kadar ileri gidebilirim?\""],
      items: [
        { title: "Yekpare ada", text: "İki yanı şelale, üstü görünmez ocak, ortası entegre evye; tek taş bloğu hissi." },
        { title: "Ocak yerine masa", text: "Görünmez ocaklı adayı yemek masası olarak planlayın; küçük dairede yemek odası serbest kalır." },
        { title: "Açık porselen raflar", text: "Raflarda tezgâhla aynı malzeme dili sürdürülebilir. Açıklık, yük, bağlantı ve destekler birlikte projelendirilir; 20 mm plaka kalınlığı tek başına konsol taşıma kapasitesini belirlemez." },
        { title: "Kitap eşlemeli ek", text: "Ek gerektiğinde damarlar aynada karşılaşır; ek yeri tasarımın parçası olur." },
        { title: "İç–dış devamlılık", text: "Servis penceresinden terasa aynı plaka, aynı kalınlık, aynı detay." },
        { title: "Banyoyla ortak dil", text: "Aynı plaka lavabo tezgâhında entegre lavabo ile tekrar eder." },
        { title: "Kaplama mobilya", text: "Yemek masası, konsol ve TV ünitesi aynı desenle salona uzar." },
        { title: "Düşük silika şartnamesi", text: "Düşük silika koşulu varsa, seçilen ürünün güncel güvenlik bilgi formu (SDS) ve şartnamedeki eşik birlikte kontrol edilir. Porselen adı tek başına bu koşula uygunluk kanıtı değildir; işleme güvenliği ayrıca değerlendirilir." },
      ],
    },
    internalLinks: [
      { before: "Malzeme ve ana uygulama yaklaşımını ", label: "porselen mutfak tezgâhları", href: "/cozumler/mutfak-tezgahlari", after: " bölümünde inceleyebilirsiniz." },
      { before: "Hazne, eğim ve gider seçenekleri için ", label: "porselen lavabo çözümlerine", href: "/cozumler/porselen-lavabo-cozumleri", after: " bakın." },
      { before: "Kesit ve DWG detaylarını proje bazında istemek için ", label: "Profesyoneller", href: "/profesyoneller", after: " sayfasını kullanın." },
      { before: "Laminam 12+/20+ ürünlerinin işlenmesine ilişkin ", label: "üretici güvenlik notlarını (EN, s. 74)", href: "https://www.laminam.com/usa/wp-content/uploads/sites/12/2025/10/Guida-tecnica-per-arredo-e-complementi_ENG_2025-02.pdf#page=76", after: " inceleyin. Kılavuz silika oranı veya her proje için uygunluk belgesi yerine geçmez." },
    ],
    gallery: {
      title: "Detayın mekândaki karşılığı.",
      description: "Görünmez ocak, gönye, tam gövde, entegre evye, kitap eşleme ve mobilya kaplama kararlarının mutfaktaki etkisi.",
    },
    decisions: [
      { number: "01", title: "Plaka ve ocak uyumu", text: "Görünmez ocak her plaka ile çalışmaz; kalınlık, gövde yapısı ve ocak üreticisinin onay listesi proje aşamasında birlikte kontrol edilir." },
      { number: "02", title: "Damar planı ve ek yeri", text: "Plaka ebadı, damar yönü, kitap eşleme ihtiyacı ve ek konumu numune onayından önce üretim çizimine işlenir; 10x10 numune ile plaka farkı böyle kapanır." },
      { number: "03", title: "Kenar ve kalınlık kararı", text: "Tam gövde 20 mm düz kenar veya 12 mm gönyeli kalın görünüm tercihi; taşıyıcı sistem, evye açıklığı ve raf yükü ile birlikte belirlenir." },
      { number: "04", title: "Ölçü, sevkiyat ve montaj", text: "Leica iCON iCS50 saha verisiyle parça ölçüsü; giriş, asansör ve montaj sırasına göre planlanır. Onaylı ölçü ve değişmeyen saha koşullarıyla montaj sırasında ek kesim ihtiyacını azaltmayı hedefleriz." },
    ],
    process: [
      "Ön bilgi ve proje değerlendirmesi",
      "Leica iCON iCS50 ile 3D dijital saha ölçümü",
      "Üretim çizimi, damar planı ve müşteri onayı",
      "Kesim, CNC, kenar işleme ve görünmez ocak altlığı",
      "Kalite kontrol, sevkiyat ve montaj",
    ],
    faqs: [
      { q: "Görünmez ocak hangi porselen plakalarla çalışır?", a: "Uygunluk, ocak üreticisinin güncel onay listesi ve montaj talimatlarıyla seçilen plakanın teknik koşullarına göre kontrol edilir. Kalınlık tek başına uyumluluk kanıtı değildir. Destek, havalandırma, kontrol ünitesi ve gerekiyorsa üreticinin belirttiği koruyucu aksesuarlar proje detayında birlikte değerlendirilir." },
      { q: "Porselen tezgâh kenarı 40 mm görünebilir mi?", a: "Seçilen plaka ve taşıyıcı detay uygunsa gönyeli birleşimle 40 mm görünümlü kenar tasarlanabilir. Plaka kalınlığı, birleşim, yapıştırıcı ve destekler kesit çiziminde onaylanır; gövde rengi ve damar devamlılığı ürüne bağlıdır." },
      { q: "Ek yeri görünür mü?", a: "Tek parça yapılabilirlik; plaka ebadı, tezgâh geometrisi, boşaltmalar, taşıma güzergâhı ve montaj koşullarına bağlıdır. Gerekli ekler çizimde belirlenir. Damar uyumu ve kitap eşleme, seçilen plakanın desenine ve eşleşen parça bulunurluğuna göre onaylanır; ek çizgisi görünür kalabilir." },
      { q: "Entegre porselen evye mi, çelik evye mi?", a: "Seçim; ilgili porselen ve evye ürününün teknik verileri, darbe ihtimali, temizlik kimyasalları, bakım, gider ve destek detaylarıyla birlikte yapılır. Yoğun ticari kullanım veya konut olması tek başına seçim ölçütü değildir; kullanım senaryosu ve onaylı evye sistemi üzerinden seçenekleri karşılaştırırız." },
      { q: "Mimar için detay çizimi sağlanıyor mu?", a: "Kenar profili, gönye, evye açıklığı, şelale birleşimi ve görünmez ocak altlığı için kesit ve DWG detayları Profesyoneller sayfası üzerinden proje bazında paylaşılır." },
    ],
    finalCta: {
      eyebrow: "Projeniz için ilk adım",
      heading: ["Yeni nesil tezgâh detaylarını", "projenizde birlikte çözelim."],
      button: "Projenizi Gönderin",
    },
  },
  {slug:"cnc-su-jeti-fason-uretim",title:"CNC, su jeti ve fason üretim",eyebrow:"Teknik dosyadan tekrarlanabilir ürüne",image:"/images/waterjet-cutting-service.jpeg",intro:"Porselen, cam ve uygun yüzey malzemelerinde kesim, delik, kanal, rodaj ve özel form işlemlerini; müşteri malzemesi veya Zenith tedarikli modelle gerçekleştiriyoruz.",benefits:[{title:"Teknik dosyayla hızlı başlangıç",text:"DWG, DXF, PDF veya ölçü listesi üzerinden üretilebilirlik ve işleme kapsamını değerlendiririz."},{title:"Emanet malzemede izlenebilirlik",text:"Müşteriye ait malzemeyi kabul, üretim ve teslim adımlarında ayrıştırılmış şekilde yönetiriz."},{title:"Tekil parçadan seriye",text:"Prototip, yenileme parçası veya tekrar eden üretim ihtiyaçlarına uygun planlama yaparız."}],applications:["Su jeti kesim","CNC kenar işleme","Rodaj ve pah","Delik ve kanal","Özel geometrik kesim","Fason ve OEM üretim"],process:["Dosya ve malzeme kabulü","Üretilebilirlik / nesting kontrolü","İş emri ve parça kodlama","Kesim, işleme ve ölçü kontrolü","Paketleme ve teslim"],faqs:[{q:"Müşterinin kendi plakasını işliyor musunuz?",a:"Evet. Malzeme kabul koşulları ve işleme riski önceden değerlendirilerek müşteri malzemeli fason üretim yapılabilir."},{q:"Tek parça iş kabul ediyor musunuz?",a:"Makine ve operasyon uygunluğuna göre tekil parçalar da değerlendirilebilir; minimum hizmet bedeli teklif aşamasında belirtilir."}]},
  {slug:"cam-porselen-laminasyonu",title:"Cam-porselen laminasyonu",eyebrow:"İnce yüzeyde yüksek performans",image:"/images/zenith-porcelain-table-1400.jpg",intro:"İnce porselen ile camı kontrollü proses altında birleştirerek masa, sehpa, mobilya ve mimari panel uygulamalarına uygun kompozit yüzeyler üretiyoruz.",benefits:[{title:"Hafiflik ve mukavemet",text:"Doğru cam ve porselen kombinasyonu, ince görünümü korurken taşıma ve kullanım performansını güçlendirir."},{title:"Kontrollü endüstriyel proses",text:"Temizlik, EVA katmanı, kenar bandı, ısı ve çevrim parametreleri üretim standardı içinde yönetilir."},{title:"Tasarım esnekliği",text:"Farklı ölçü, form ve kenar çözümleriyle mobilya ve mimari ürün geliştirmeye imkân verir."}],applications:["Masa ve sehpa tablası","Mobilya paneli","Mimari cam panel","Özel ebatlı yüzey","Mekanizmalı masa","OEM ürün geliştirme"],decisions:[{"number":"01","title":"Kullanım alanı ve ölçüler","text":"Masa, sehpa veya mobilya yüzeyinin kullanım amacı, yerleşimi ve parça ölçüleri birlikte değerlendirilir."},{"number":"02","title":"Malzeme ve katman yapısı","text":"Porselen marka/modeli, cam ve ara katman seçimi projenin teknik ihtiyaçlarına göre netleştirilir."},{"number":"03","title":"Kenar, taşıyıcı ve bağlantılar","text":"Kenar bitişleri, özel kesimler, alt yapı, destek noktaları ve bağlantı detayları üretim öncesinde değerlendirilir."},{"number":"04","title":"Adet ve teslimat","text":"Üretim adedi, teslimat yeri ve sevkiyat organizasyonu teklif aşamasında belirlenir."}],process:["Cam ve porselen kombinasyonunun seçimi","Kesim ve yüzey hazırlığı","Yıkama ve katman yerleşimi","Kontrollü laminasyon çevrimi","Kenar işleme ve kalite kontrol"],faqs:[{"q":"Teklif için hangi bilgileri paylaşmalıyım?","a":"Kullanım alanını, ölçüleri, porselen marka ve modelini, adedi, taşıyıcı ve bağlantı detaylarını ve teslimat yerini paylaşın. Katman yapısı ve üretilebilirlik teknik değerlendirmeyle netleştirilir."},{"q":"Hangi markaların porselenlerini işliyorsunuz?","a":"Laminam, Kale, NG Kütahya, Anatolia ve Neolith dahil farklı üreticilerin porselenlerini işliyoruz. Seçilen marka ve modelin projeye uygunluğu teknik değerlendirmeyle belirlenir."},{q:"Laminasyon yalnızca masa için mi kullanılır?",a:"Hayır. Teknik uygunluğa göre mobilya paneli, dekoratif yüzey ve mimari cam uygulamalarında da değerlendirilebilir."},{q:"Farklı EVA katmanları uygulanabilir mi?",a:"Ürün yapısı ve performans beklentisine göre katman sayısı teknik ekip tarafından belirlenir."}]},
  {
    slug: "3-mm-porselen-mobilya-kaplama",
    title: "3 mm porselenden mobilyaya",
    eyebrow: "Porselen mobilya kaplama ve cam laminasyon",
    image: "/images/projects/3mm-porselen-mobilya-saloni.jpg",
    imageAlt: "Porselen yüzeyli TV ünitesi ve sehpalara sahip çağdaş Saloni yaşam alanı",
    intro: "3 mm porseleni projeye uygun camla lamine ederek masa, sehpa, TV ünitesi, konsol, komodin ve özel tasarım mobilyalar için ince görünümlü, dengeli ve üretilebilir yüzey bileşenlerine dönüştürüyoruz.",
    seo: {
      title: "3 mm Porselen Mobilya Kaplama",
      description: "3 mm porselenin camla laminasyonu ile masa, sehpa, TV ünitesi ve özel mobilyalara ince, güvenli ve projeye özel yüzey çözümleri.",
      keywords: [
        "3 mm porselen",
        "porselen mobilya kaplama",
        "cam porselen laminasyonu",
        "porselen TV ünitesi",
        "porselen masa tablası",
        "özel mobilya yüzeyi",
      ],
    },
    benefits: [
      {
        title: "İnce ve rafine oranlar",
        text: "3 mm kesit, geleneksel kalın plakaların ağır görüntüsü olmadan doğal taş, mermer veya beton etkisini mobilyaya taşır; zarif kenarlar ve kesintisiz yüzeyler oluşturur.",
      },
      {
        title: "Cam destekli dengeli yapı",
        text: "Projeye uygun camla kontrollü laminasyon, porselenin estetik yüzünü korurken yüzeye rijitlik ve ölçü kararlılığı kazandırmaya yardımcı olur.",
      },
      {
        title: "Tek üründen seri üretime",
        text: "Ölçü, damar yönü, kesim, delik ve bağlantı detayları dijital olarak planlanarak özel üretimden adetli mobilya koleksiyonlarına kadar tekrarlanabilir kalite hedeflenir.",
      },
    ],
    applications: [
      "Orta sehpa ve yan sehpa tablaları",
      "Yemek ve toplantı masaları",
      "TV ünitesi ve medya konsolu üstleri",
      "Konsol, şifonyer ve komodin yüzeyleri",
      "Dolap kapakları ve dekoratif paneller",
      "Otel, restoran ve mağaza sabit mobilyaları",
    ],
    sections: [
      {
        eyebrow: "Tasarım özgürlüğü",
        title: "3 mm porselen neden mobilya için önemli?",
        paragraphs: [
          "Mobilyada yüzey kalınlığı yalnızca teknik bir ölçü değildir; ürünün oranını ve görsel ağırlığını doğrudan belirler. 3 mm porselen, doğal taş karakterini çağdaş mobilyanın hafif çizgisiyle bir araya getirir.",
          "Geniş desen ve renk seçenekleri; ahşap, metal, cam ve lake yüzeylerle dengeli kombinasyonlar kurulmasına imkân verir. Aynı sistem, özel bir konut mobilyasında da yoğun kullanılan ticari mekân projelerinde de uygulanabilir.",
        ],
        items: [
          "İnce kenar ve yalın gövde detayları",
          "Damar yönü planlanmış kesintisiz yüzeyler",
          "Mobilya mekanizması ve bağlantılarına özel işleme",
          "Prototipten koleksiyon üretimine ölçeklenebilir süreç",
        ],
      },
      {
        eyebrow: "Taşıyıcı sistem",
        title: "Cam laminasyonu ne kazandırır?",
        paragraphs: [
          "3 mm porselenin mobilyada doğru performans göstermesi, yüzey seçimi kadar arkasındaki taşıyıcı sistemin de doğru tasarlanmasına bağlıdır. Zenith Porcelain’in çözümünde ince porselen, kullanım senaryosuna uygun camla kontrollü biçimde birleştirilir.",
          "Bağlantı noktaları, kenarlar ve taşıyıcı konstrüksiyon birlikte planlandığında daha güvenli ve dengeli bir mobilya bileşeni elde edilir. Bu mühendislik yaklaşımı özellikle geniş tablalar, ince kenar görünümü ve yoğun kullanım beklenen yüzeylerde belirleyicidir.",
          "Dijital olarak planlanan ölçü, kesim, delik ve bağlantı detayları; porselen yüzeyin mobilyanın diğer parçalarıyla daha kontrollü birleşmesini ve üretimde tekrarlanabilirliği destekler.",
        ],
      },
      {
        eyebrow: "Günlük performans",
        title: "Estetik kadar kullanım koşulları da önemli",
        paragraphs: [
          "Bir mobilya yalnızca ilk gün iyi görünmemeli; günlük yaşama da uyum sağlamalıdır. Seçilen porselenin teknik verileri ve kullanım koşullarına bağlı olarak yüzey; leke, ısı, UV ışığı ve günlük çizilme etkilerine karşı yüksek direnç sunabilir. Düşük bakım ihtiyacı ve kolay temizlenebilir yapı, masa ve sehpa gibi sık temas edilen mobilyalarda önemli bir avantajdır.",
          "Uzun ömürlü sonuç yalnızca malzemeye bağlı değildir. Doğru porselen seçimi, laminasyon tekniği, taşıyıcı tasarımı, kenar işçiliği ve montajın birlikte ele alınması gerekir.",
        ],
      },
      {
        eyebrow: "Saloni ürünleri",
        title: "Tasarımlarıyla sektöre yön veren bir mobilya dili",
        paragraphs: [
          "Bu sayfadaki yaşam alanı, TV ünitesi, konsol, sehpa ve yüzey detayı görsellerinde Saloni ürünleri yer alıyor. Tasarımlarıyla mobilya sektörüne yön veren Saloni; porseleni sonradan eklenmiş dekoratif bir parça olarak değil, ürünün çizgisine, oranına ve malzeme diline katılan bütüncül bir tasarım öğesi olarak kullanıyor.",
          "Saloni ürünlerindeki uzun yatay yüzeyler, ince kenar detayları ve birbiriyle uyumlu mobilya bileşenleri aynı malzeme dilini yaşam alanının tamamına taşıyor. Ortaya tek tek dikkat çekmeye çalışan parçalar yerine, birbiriyle konuşan ve çağdaş yaşam alanına dengeli biçimde yerleşen bir kompozisyon çıkıyor.",
        ],
      },
      {
        eyebrow: "Projeye özel üretim",
        title: "Zenith Porcelain ile fikirden bitmiş bileşene",
        paragraphs: [
          "Zenith Porcelain; 3 mm porseleni camla lamine ederek mobilya üreticileri, mimarlar ve tasarımcılar için projeye özel yüzey bileşenleri üretir. Süreç; malzeme seçimi, ölçülendirme, damar yönü, kesim, kenar işlemleri, delik ve bağlantı detayları ile laminasyonun birlikte değerlendirilmesini kapsar.",
          "İster tek bir özel üretim sehpa ister adetli bir mobilya koleksiyonu olsun, hedefimiz porselenin estetik gücünü kullanım senaryosuna uygun, güvenilir ve üretilebilir bir çözüme dönüştürmektir.",
        ],
      },
    ],
    process: [
      "Mobilya modeli, ölçü, adet ve kullanım senaryosunun değerlendirilmesi",
      "Porselen, cam, taşıyıcı ve bağlantı sisteminin birlikte seçilmesi",
      "Damar yönü, kesim, delik ve kenar detaylarının dijital planlanması",
      "Kesim, kenar işleme ve kontrollü cam-porselen laminasyonu",
      "Ölçü ve yüzey kontrolü, koruyucu paketleme ve teslim",
    ],
    decisions: [
      { number: "01", title: "Mobilya gövdesi ve kullanım", text: "Ürünün ölçüsü, hareketli parçaları, taşıma biçimi, kullanım yoğunluğu ve mevcut konstrüksiyonu birlikte değerlendirilir." },
      { number: "02", title: "Porselen ve cam seçimi", text: "Desen, plaka yönü, cam tipi ve toplam bileşen kalınlığı tasarım hedefi ile teknik gereksinimlere göre belirlenir." },
      { number: "03", title: "Kenar ve bağlantılar", text: "Delikler, metal bağlantılar, menteşeler, mekanizmalar ve kenar bitişleri üretim dosyasında ölçülendirilir." },
      { number: "04", title: "Paketleme ve montaj", text: "Parçanın ağırlığı, taşıma rotası, koruyucu ambalajı ve sahadaki montaj sırası üretimden önce planlanır." },
    ],
    faqs: [
      { q: "3 mm porselen doğrudan mobilyaya uygulanabilir mi?", a: "Uygulama; mobilyanın ölçüsü, taşıyıcı yapısı, bağlantıları ve kullanım senaryosuna göre değerlendirilmelidir. Geniş veya yoğun kullanılan yüzeylerde projeye uygun cam laminasyonu ve doğru konstrüksiyon önem taşır." },
      { q: "Hangi mobilyalara porselen kaplama yapılabilir?", a: "Masa ve sehpa tablaları, TV üniteleri, konsollar, komodinler, dolap kapakları ve sabit ticari mobilyalar teknik uygunluk değerlendirmesinin ardından üretilebilir." },
      { q: "Mobilya markaları için adetli üretim yapıyor musunuz?", a: "Evet. Prototip ve numune onayından sonra ölçü, kenar, delik ve bağlantı standartları tanımlanarak adetli veya OEM üretim planlanabilir." },
      { q: "Porselen deseninin yönü nasıl belirlenir?", a: "Damar yönü; mobilyanın formu, parça yerleşimi, devamlılık beklentisi ve plaka verimi birlikte değerlendirilerek üretim çiziminde onaya sunulur." },
    ],
    relatedLinks: [
      { title: "Cam-porselen laminasyonu", href: "/cozumler/cam-porselen-laminasyonu", description: "İnce porselen ile camı birleştirdiğimiz kontrollü üretim sürecini inceleyin." },
      { title: "Porselen masa ve sehpalar", href: "/cozumler/porselen-masa-ve-sehpalar", description: "Özel form, mekanizma ve adetli tabla üretimi olanaklarını keşfedin." },
      { title: "CNC, su jeti ve fason üretim", href: "/cozumler/cnc-su-jeti-fason-uretim", description: "Kesim, delik, kanal ve özel form işlemlerine yönelik üretim altyapımızı görün." },
    ],
  },
  {
    slug: "otel-restorasyonunda-porselen-plaka",
    availableLocales: [],
    title: "Otel restorasyonunda porselen plaka: 15 yıllık servis ömrü nasıl hedeflenir?",
    eyebrow: "Fazlı otel yenileme ve yüzey mühendisliği",
    image: "/images/projects/horeca-hijyenik-siklik.jpg",
    imageAlt: "Otel lobisinde porselen yüzeyli masa ve sabit mobilyaların üstten görünümü",
    intro: "Bir otelin en pahalı günü, satışa kapalı kaldığı gündür. Porselen plaka; doğru ürün, doğru altyapı ve kontrollü uygulamayla banyo, lobi, restoran ve oda mobilyalarında bakım ile yenileme aralığını uzatmayı hedefleyen otel projeleri için güçlü bir yüzey sistemidir.",
    seo: {
      title: "Otel Restorasyonunda Porselen Plaka",
      description: "Otel banyosu, lobi, bar ve mobilyalarda porselen plaka; fazlı üretim, dijital ölçüm ve kontrollü montajla yenileme süresini yönetin.",
      keywords: [
        "otel restorasyonunda porselen plaka",
        "otel banyo tezgahı",
        "otel lobi bankosu",
        "otel yenileme malzemeleri",
        "porselen otel yüzeyleri",
        "büyük ebat porselen plaka",
        "fazlı otel renovasyonu",
      ],
    },
    benefits: [
      {
        title: "Yenileme döngüsünü uzatma hedefi",
        text: "Düşük su emme, leke, kimyasal, ısı ve UV dayanımı seçilen ürünün teknik föyüyle doğrulandığında; yüzeyin görünümünü ve işlevini daha uzun süre korumaya yardımcı olur.",
      },
      {
        title: "Daha az saha müdahalesi",
        text: "Leica iCON iCS50 ölçümü ve fabrikada tamamlanan CNC ile su jeti işlemleri, oteldeki kesim, toz, gürültü ve yeniden işleme ihtiyacını azaltmayı hedefler.",
      },
      {
        title: "Tek yüzey dili, çok alan",
        text: "Banyo tezgâhından resepsiyona, bar bankosundan oda mobilyasına kadar uyumlu desen ve renk aileleriyle bütüncül bir iç mekân dili kurulabilir.",
      },
    ],
    applications: [
      "Otel banyo tezgâhı ve bütünleşik lavabo",
      "Lobi ve resepsiyon bankosu",
      "Restoran, bar ve kahvaltı tezgâhları",
      "Oda mobilyası, TV ünitesi, konsol ve komodin",
      "İç mekân duvar ve zemin kaplamaları",
      "Teras, havuz barı ve dış restoran yüzeyleri",
    ],
    sections: [
      {
        eyebrow: "Yaşam döngüsü maliyeti",
        title: "Otel restorasyonunda yalnız ilk yatırım hesaplanmaz",
        paragraphs: [
          "Malzeme ve işçilik, otel yenileme bütçesinin görünen bölümüdür. Satılamayan oda, kapalı restoran, misafir deneyimindeki kesinti ve bir sonraki yenilemenin ne zaman gerekeceği ise toplam sahip olma maliyetini belirler.",
          "Bu nedenle doğru soru yalnız “metrekare maliyeti nedir?” değildir. Yüzeyin kullanım yoğunluğu, bakım rutini, servis verilebilirliği ve planlanan işletme ömrü birlikte değerlendirilmelidir. Porselen plaka burada tek başına bir garanti değil; doğru detaylandırıldığında yenileme aralığını uzatmaya yardımcı olan bir sistem bileşenidir.",
        ],
      },
      {
        eyebrow: "Yoğun kullanım",
        title: "Otel yüzeyi, ev yüzeyinden farklı koşullarda çalışır",
        paragraphs: [
          "Banyo tezgâhları sık temizlik, sürekli nem ve kozmetik ürünlerle; resepsiyon bankoları valiz, anahtar ve çantalarla; restoran ve bar yüzeyleri ise sıcak servis ekipmanı, kahve, şarap ve asitli gıdalarla tekrar tekrar temas eder.",
          "Teras ve havuz çevresinde UV, sıcaklık değişimi, klor ve dış ortam koşulları devreye girer. Bu nedenle malzeme seçimi görsel beğeninin ötesinde, her alan için üreticinin güncel teknik föyü ve uygun kullanım sınıfı üzerinden yapılmalıdır.",
        ],
        items: [
          "Islak hacimde düşük su emme ve doğru birleşim detayı",
          "Bar ve restoranda leke, ısı ve kimyasal dayanımı",
          "Lobide çizilme, aşınma ve kenar darbesi yönetimi",
          "Dış mekânda UV, donma-çözülme ve kayma sınıfı kontrolü",
        ],
      },
      {
        eyebrow: "15 yıllık hedef",
        title: "Uzun servis ömrü malzeme kadar sistem tasarımıdır",
        paragraphs: [
          "Projede 15 yıllık veya daha uzun bir servis ömrü hedeflenebilir; ancak bu süre her ürün ve her uygulama için otomatik bir garanti değildir. Sonuç; seçilen plakanın teknik sınıfına, taşıyıcı altyapıya, kenar geometrisine, birleşimlere, montaja, kullanım yoğunluğuna ve bakım disiplinine bağlıdır.",
          "Zenith Porcelain, hedef servis ömrünü tasarım ve üretim kararlarına dönüştürür: numune ve teknik föy kontrolü, damar yönü ve plaka planı, kritik kenarların çözümü, hareket derzleri, ekipman boşlukları, taşıma ve montaj sırası aynı dosyada ele alınır.",
        ],
      },
      {
        eyebrow: "Uygulama riski",
        title: "Restorasyonun asıl sınavı sahada başlar",
        paragraphs: [
          "Otel restorasyonu yeni inşaata benzemez. Mevcut duvarlar, sabit tesisat, dar taşıma rotaları ve çalışmaya devam eden işletme aynı takvim içinde yönetilmelidir. Büyük ebat ve ince porselenin avantajı, ölçüm ve fabrikasyon doğru yapılmadığında sahada kaybolabilir.",
          "Leica iCON iCS50 ile mevcut mekân 3D olarak ölçülür. Lavabo boşlukları, kenar profilleri, delikler ve özel geometriler GMM İtalyan beş eksen CNC ile su jeti altyapısında tesiste hazırlanır. Amaç; otele tamamlanmış, kodlanmış ve montaj sırasına göre paketlenmiş parçalar ulaştırmaktır.",
        ],
      },
      {
        eyebrow: "İşletme devamlılığı",
        title: "Kat ve blok bazlı fazlama kapalı süreyi yönetir",
        paragraphs: [
          "İşletme açıkken yapılacak yenilemelerde ölçüm, üretim, sevkiyat ve montaj tek bir alan yerine kat veya blok bazında planlanabilir. Bir bölüm teslim edilirken sıradaki bölümün parçaları fabrikada hazırlanır.",
          "Fazlı plan, her projede aynı sonucu garanti etmez; erişim, gürültü saatleri, yangın ve iş güvenliği kuralları, depolama alanı ve otel operasyonu birlikte incelenir. Doğru planlandığında saha yoğunluğunu ve beklemeyi azaltır, yönetimin doluluk takvimini daha öngörülebilir biçimde korumasına yardımcı olur.",
        ],
      },
      {
        eyebrow: "Tek teknik muhatap",
        title: "Malzeme seçiminden montaja tek kontrol zinciri",
        paragraphs: [
          "Zenith Porcelain; Dekton, Laminam, Neolith, Techlam, Lamar, Anatolia, Infinity, NG Kütahya, BiqStone ve Xtone gibi farklı üreticilerin plakalarını proje ihtiyacına göre değerlendirir. Her marka ve seri aynı performansa sahip olmadığından nihai seçim güncel teknik dokümana göre yapılır.",
          "Banyo tezgâhı ve lavabo, lobi ve bar bankosu, duvar-zemin yüzeyleri, mobilya kaplaması ve porselen masa kapsamları aynı ölçüm, üretim ve kalite kontrol akışında yönetilebilir. Böylece mimar, yüklenici ve işletme ekibi kararlarını tek teknik dosya üzerinden izler.",
        ],
      },
    ],
    comparisonTable: {
      columns: ["Otel koşulu", "Alternatif yüzeylerde kontrol noktası", "Porselen plaka yaklaşımı"],
      rows: [
        { criterion: "Sık temizlik", alternatives: "Reçine, cila veya koruyucu bakım ihtiyacı ürüne göre değişebilir.", porcelain: "Uygun seri seçildiğinde düşük su emme ve kimyasal dayanım, düzenli temizliği destekler." },
        { criterion: "Sıcak servis ekipmanı", alternatives: "Isı toleransı malzeme ve reçine sistemine göre ayrıca doğrulanmalıdır.", porcelain: "Isı ve termal şok performansı ürünün güncel teknik föyünden kontrol edilir." },
        { criterion: "Kozmetik, kahve ve şarap", alternatives: "Gözeneklilik ve yüzey koruyucu uygulamalar leke davranışını etkiler.", porcelain: "Düşük gözeneklilik ve leke dayanımı, doğru birleşimlerle birlikte bakım kolaylığı sağlar." },
        { criterion: "Valiz ve anahtar teması", alternatives: "Cila ve yumuşak yüzeylerde kullanım izi daha görünür olabilir.", porcelain: "Çizilme ve aşınma sınıfı alanın trafik yoğunluğuna göre seçilir; kenarlar darbe açısından detaylandırılır." },
        { criterion: "Güneş ve dış ortam", alternatives: "UV ve donma-çözülme uygunluğu her üründe bulunmayabilir.", porcelain: "Yalnız dış mekân için belgelenmiş UV, don ve kayma sınıfına sahip ürünler kullanılır." },
        { criterion: "Uzun dönem bakım", alternatives: "Yeniden cila, yüzey onarımı veya değişim ihtiyacı sisteme göre artabilir.", porcelain: "Düşük bakım hedeflenir; ancak derz, silikon, kenar ve montaj noktaları periyodik olarak kontrol edilir." },
      ],
      note: "Performans; marka, seri, yüzey bitişi, kalınlık, altyapı, kullanım ve bakım koşullarına göre değişir. Nihai seçim üreticinin güncel teknik föyü ve proje özelindeki numune/onay süreciyle yapılmalıdır.",
    },
    decisions: [
      { number: "01", title: "İşletme ve faz planı", text: "Doluluk, kapalı alan, gürültü saatleri, taşıma rotası ve kat/blok teslim sırası birlikte planlanır." },
      { number: "02", title: "Ürün ve kullanım sınıfı", text: "Her alan için su emme, leke, kimyasal, aşınma, UV, don ve kayma performansı teknik föy üzerinden doğrulanır." },
      { number: "03", title: "Mevcut altyapı", text: "Duvar, zemin, mobilya, tesisat ve taşıyıcıların uygunluğu; söküm veya yüzey üstü uygulama kararından önce incelenir." },
      { number: "04", title: "Numune ve bakım", text: "Renk, yüzey, kenar ve birleşim mock-up ile onaylanır; housekeeping ekibine ürüne uygun bakım planı teslim edilir." },
    ],
    process: [
      "Dijital keşif, kullanım ve kapalı gün hedeflerinin belirlenmesi",
      "Ürün teknik föyleri, numune ve mock-up onayı",
      "Shopdrawing, plaka planı ve fazlı üretim programı",
      "CNC ve su jeti işleme, ölçü ve yüzey kalite kontrolü",
      "Kodlu sevkiyat, kat/blok bazlı montaj ve bakım teslimi",
    ],
    faqs: [
      { q: "Porselen plaka otel yenileme maliyetini düşürür mü?", a: "İlk yatırım tek başına yeterli karşılaştırma değildir. Ürün, işçilik, kapalı gün, bakım ve olası yeniden uygulama birlikte hesaplanmalıdır. Porselenin düşük bakım ve uzun servis ömrü potansiyeli toplam sahip olma maliyetini azaltabilir; sonuç proje kapsamı ve seçilen ürüne göre hesaplanır." },
      { q: "Otel açıkken porselen uygulaması yapılabilir mi?", a: "Proje koşulları uygunsa kat veya blok bazlı fazlama yapılabilir. Parçaların tesiste hazırlanması saha kesimini azaltır; çalışma saatleri, erişim, toz-gürültü kontrolü ve iş güvenliği otel yönetimiyle birlikte planlanır." },
      { q: "Otel banyosu için porselen tezgâh hijyenik midir?", a: "Düşük su emmeli porselen yüzeyler kolay temizlenebilir bir çözüm sunar. Hijyen performansı yalnız plakaya değil; birleşim, silikon, gider, armatür ve temizlik prosedürüne de bağlıdır." },
      { q: "Mevcut zemin ve duvar sökülmeden porselen uygulanabilir mi?", a: "Bazı ince plaka sistemleri uygun ve sağlam altyapı üzerine uygulanabilir. Mevcut yüzeyin aderansı, düzlüğü, nemi, hareket derzleri ve taşıma kapasitesi keşifte doğrulanmadan karar verilmez." },
      { q: "Porselen plaka havuz kenarı ve terasta kullanılabilir mi?", a: "Yalnız dış mekân için uygunluğu belgelenmiş; gerekli UV, donma-çözülme ve kayma sınıfını sağlayan ürünler doğru altyapı ve drenaj detayıyla kullanılmalıdır." },
      { q: "Zenith Porcelain otel projesinde hangi yüzeyleri tek elden yönetir?", a: "Banyo tezgâhı ve lavabo, lobi ve resepsiyon bankosu, iç mekân duvar-zemin yüzeyleri, restoran/bar tezgâhı, oda mobilyası kaplaması ve porselen masa kapsamları proje uygunluğuna göre tek üretim akışında planlanabilir." },
    ],
    relatedLinks: [
      { title: "Otel, kafe ve restoran projeleri", href: "/projeler/otel-cafe-restoran-porselen-projesi", description: "HORECA projelerinde ölçüm, adetli üretim, fazlama ve uygulama modelimizi inceleyin." },
      { title: "Banyo tezgâhları ve lavabolar", href: "/cozumler/banyo-tezgahlari-ve-lavabolar", description: "Otel banyoları için tezgâh, lavabo, gider ve armatür detaylarını birlikte değerlendirin." },
      { title: "Mimari yüzeyler ve özel projeler", href: "/cozumler/mimari-ve-ozel-projeler", description: "Banko, duvar, zemin ve sabit mobilya yüzeylerinde proje odaklı üretim sürecini görün." },
    ],
    references: [
      { label: "Cosentino: Dekton teknik özellikleri ve test sınıfları", url: "https://content.cosentino.com/dekton/documents/technical/Technical%20Manual/dekton-technical-manual-EN.pdf" },
      { label: "Laminam: Furnishing & Design teknik uygulama rehberi", url: "https://www.laminam.com/wp-content/uploads/2023/09/technical-guide-for-furnishing-and-design-EN.pdf" },
      { label: "Seranit: Turizm yapılarında porselen kullanım rehberi", url: "https://www.seranit.com.tr/catalog/turizm.pdf" },
    ],
  },
];

export const nextGenerationKitchenEn: Solution = {
  slug: "yeni-nesil-mutfak-tezgahi-detaylari",
  title: "Next-generation kitchen countertop details",
  eyebrow: "For architects and contractors",
  image: "/images/projects/invisible-induction-island-hero.jpg",
  imageAlt: "Porcelain waterfall island with an invisible induction hob",
  intro: "The countertop is the last element considered in a kitchen project, yet often the last one delivered and the source of many disputes. With an invisible induction hob, full-body slabs, an integrated sink and large-format surfaces, the detail drawn is now the detail delivered. One team manages the entire process from digital measurement to installation.",
  card: {
    title: "Next-Generation Countertop Details",
    description: "An uninterrupted kitchen surface with an invisible induction hob, integrated sink and full-body edges.",
  },
  primaryCta: "Review your project with our technical team",
  seo: {
    title: "Next-generation kitchen countertop details | Zenith Porcelain",
    description: "Invisible induction hob, 20 mm full-body slab, integrated sink and waterfall island, engineered through digital measurement and CNC production.",
    keywords: ["next-generation kitchen countertop", "invisible induction hob", "porcelain waterfall island", "integrated porcelain sink", "full-body porcelain slab"],
  },
  why: {
    heading: ["One technical contact from", "drawing to site."],
    text: "We solve five recurring countertop issues between architect and contractor: sample-to-slab variation, joint location, edge damage, measurement mismatch, and heat or stain complaints. Process matters as much as material.",
  },
  benefits: [
    { title: "Invisible hob and uninterrupted surface", text: "We conceal the induction hob beneath a compatible porcelain slab. The island is no longer divided into countertop–hob–countertop; it becomes one surface that can also serve as a dining table." },
    { title: "20 mm full-body slab and mitred edge", text: "The edge appearance depends on the selected slab’s body and pattern technology; 20 mm thickness alone does not establish through-body veining. A thicker visual edge can be designed with a suitable mitred assembly and approved in a sample and section drawing." },
    { title: "Integrated sink and drainboard", text: "A basin and drainboard can be designed with a suitable slab and approved system. Joints, bonding, waterproofing and supports require their own details. Flush-mount stainless-steel installation is considered where the sink and slab manufacturers’ details allow it." },
  ],
  featureMedia: {
    eyebrow: "Invisible induction and flush mounting",
    heading: ["A clear surface when idle,", "a kitchen when active."],
    description: "The invisible induction system operates beneath the porcelain. When it is not in use, the island remains an uninterrupted preparation and dining surface. A conventional hob can also be detailed flush with the countertop where required.",
    items: [
      { src: "/images/projects/invisible-induction-before-after.jpg", title: "One surface, two uses", description: "An uninterrupted worktop when idle; a controlled induction zone directly through the porcelain when active.", alt: "Side-by-side view of an invisible induction hob below a porcelain countertop, switched off and in use" },
      { src: "/images/projects/invisible-induction-detail.jpg", title: "Cooking directly on porcelain", description: "The hob equipment remains below the slab, the controls stay accessible and the surface keeps its visual continuity.", alt: "Invisible induction hob operating beneath a porcelain countertop with a pan above" },
      { src: "/images/projects/flush-mount-cooktop.jpg", title: "Flush-mount hob alternative", description: "Where an invisible system is not selected, a conventional hob can be installed level with the countertop in a clean junction.", alt: "Cooktop installed flush with the porcelain surface of a kitchen island" },
    ],
  },
  applicationsHeading: ["One material,", "from ceiling to countertop."],
  applications: [
    "Waterfall island and peninsula",
    "Island-table with invisible induction hob",
    "Countertop with integrated sink and drainboard",
    "Continuous countertop-to-wall backsplash",
    "6 mm slab cladding for cabinet doors and open shelves",
    "A countertop continuing from the indoor to the outdoor kitchen",
  ],
  designPossibilities: {
    eyebrow: "Design possibilities for architects",
    heading: ["The question is not “can it be done?”,", "but “how far can I take it?”"],
    items: [
      { title: "Monolithic island", text: "Waterfall sides, an invisible hob above and an integrated sink at the centre create the impression of one stone block." },
      { title: "A table instead of a hob", text: "Plan the island with an invisible hob as a dining table and release the dining room in a compact apartment." },
      { title: "Open porcelain shelves", text: "Shelves can continue the countertop’s material language. Span, load, fixing and supports must be designed together; 20 mm slab thickness alone does not establish a safe cantilever capacity." },
      { title: "Book-matched joint", text: "Where a joint is required, the veins meet as a mirror image and the joint becomes part of the design." },
      { title: "Indoor–outdoor continuity", text: "Carry the same slab, thickness and detail through a serving window to the terrace." },
      { title: "A shared language with the bathroom", text: "Repeat the same slab on the vanity with an integrated porcelain basin." },
      { title: "Clad furniture", text: "Extend the same pattern into the living space on the dining table, console and TV unit." },
      { title: "Low-silica specification", text: "Where a low-silica requirement applies, check the selected product’s current safety data sheet (SDS) against the specified threshold. The porcelain label alone does not establish compliance; processing safety requires separate assessment." },
    ],
  },
  internalLinks: [
    { before: "Explore the core material and application approach in our ", label: "porcelain kitchen countertops", href: "/en/solutions/kitchen-countertops", after: " solution." },
    { before: "For basin, slope and waste details, review our ", label: "porcelain basin solutions", href: "/en/solutions/bespoke-porcelain-basins", after: "." },
    { before: "Request project-specific sections and DWG details through our ", label: "Professionals", href: "/en/professionals", after: " page." },
    { before: "For processing Laminam 12+/20+ slabs, review the ", label: "manufacturer’s safety notes (EN, p. 74)", href: "https://www.laminam.com/usa/wp-content/uploads/sites/12/2025/10/Guida-tecnica-per-arredo-e-complementi_ENG_2025-02.pdf#page=76", after: ". The guide does not establish a silica percentage or project-specific approval." },
  ],
  gallery: {
    title: "How the detail reads in the space.",
    description: "The spatial impact of invisible hobs, mitred edges, full-body slabs, integrated sinks, book-matching and furniture cladding.",
  },
  decisions: [
    { number: "01", title: "Slab and hob compatibility", text: "An invisible induction hob does not work with every slab. Thickness, body composition and the hob manufacturer's approved material list are checked together at the project stage." },
    { number: "02", title: "Vein plan and joint position", text: "Slab size, vein direction, book-match requirements and joint position are placed on the production drawing before sample approval, closing the gap between a 10 × 10 cm sample and the full slab." },
    { number: "03", title: "Edge and thickness decision", text: "A straight edge on a 20 mm full-body slab or a thicker mitred look on a 12 mm slab is selected together with the support system, sink opening and shelf load." },
    { number: "04", title: "Measurement, delivery and installation", text: "Leica iCON iCS50 site data supports part planning around the entrance, lift and installation sequence. Approved measurements and unchanged site conditions help reduce the need for additional cutting during installation." },
  ],
  process: [
    "Initial information and project review",
    "3D digital site measurement with Leica iCON iCS50",
    "Production drawing, vein plan and client approval",
    "Cutting, CNC machining, edge finishing and invisible hob substrate",
    "Quality control, delivery and installation",
  ],
  faqs: [
    { q: "Which porcelain slabs work with an invisible induction hob?", a: "Check the hob manufacturer’s current approved-material list and installation instructions against the selected slab’s technical requirements. Thickness alone does not establish compatibility. Supports, ventilation, controls and any specified protective accessories are reviewed together in the project detail." },
    { q: "Can a porcelain countertop edge look 40 mm thick?", a: "A 40 mm visual edge can be designed with a mitred assembly where the selected slab and support detail allow it. Slab thickness, joints, adhesive and supports are approved in the section drawing; body colour and through-body veining depend on the actual product." },
    { q: "Will the joint be visible?", a: "One-piece feasibility depends on slab format, countertop geometry, openings, the transport route and installation conditions. Required joints are defined in the drawing. Vein alignment and book-matching depend on the selected pattern and matching pieces and require approval; a joint line can remain visible." },
    { q: "Integrated porcelain sink or stainless-steel sink?", a: "Compare the selected slab and sink specifications with likely impacts, cleaning chemicals, maintenance, drainage and support details. Commercial or residential use alone does not determine the choice; we assess the proposed workflow and approved sink system together." },
    { q: "Do you provide detail drawings for architects?", a: "Project-specific sections and DWG details are available for edge profiles, mitres, sink openings, waterfall joints and invisible hob substrates through the Professionals page." },
  ],
  finalCta: {
    eyebrow: "The first step for your project",
    heading: ["Let’s resolve next-generation countertop details", "together in your project."],
    button: "Send Your Project",
  },
};

export const professionalGroups = [
  {title:"Mimarlar ve proje ofisleri",promise:"Tasarım fikrinizi üretilebilir ve uygulanabilir detaya dönüştüren teknik ekip.",points:["Malzeme ve numune desteği","Shopdrawing ve detay çözümü","Özel ölçü ve mock-up","Proje dosyasıyla hızlı değerlendirme"]},
  {title:"Müteahhitler ve proje firmaları",promise:"Ölçümden üretim ve montaja kadar tek teknik sorumluluk.",points:["Metraj ve faz planlama","Termin ve saha koordinasyonu","Toplu konut, otel ve ticari proje","Hakedişe uygun iş takibi"]},
  {title:"Mobilya, mutfak ve banyo üreticileri",promise:"Markanız için ölçeklenebilir porselen işleme ve ürünleştirme kapasitesi.",points:["Prototip ve numune","Seri masa tablası","Porselen lavabo ve tezgâh","OEM / özel marka üretim"]},
  {title:"Otel, restoran ve kafeler",promise:"Yoğun kullanım için tasarım, üretim ve uygulama bütünlüğü.",points:["Adetli masa ve sehpa","Servis ve bar tezgâhı","Otel banyo çözümleri","Yenileme ve özel proje"]},
  {title:"Ev sahipleri",promise:"Seçimden montaja kadar anlaşılır ve profesyonel süreç.",points:["Mutfak ve banyo keşfi","Yüzey ve renk yönlendirmesi","Özel ölçü üretim","Montaj ve kullanım desteği"]},
  {title:"İhracat ve OEM",promise:"Türkiye’de entegre üretim; uluslararası projeler için kontrollü teslimat.",points:["Teknik İngilizce iletişim","İhracat ambalajı","Özel marka üretim","Proje ve seri üretim"]},
];

// Verified table production content ; 2026-10-12
Object.assign(solutions.find(s => s.slug === 'porselen-masa-ve-sehpalar')!, trTableEnhancement);
