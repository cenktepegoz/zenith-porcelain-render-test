import { handbookArticle } from "./handbook-article";

export type HandbookDownload = {
  url: string;
  filename: string;
  title: string;
  pages: number;
  bytes: number;
  version: string;
  cover: string;
};

export type KnowledgeArticle = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  eyebrow: string;
  intro: string;
  published: string;
  updated: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  gallery?: { src: string; alt: string; caption: string }[];
  keywords?: string[];
  download?: HandbookDownload;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    image?: { src: string; alt: string; caption: string };
  }[];
  comparison?: { criterion: string; glass: string; wood: string }[];
  decisionComparison?: {
    columns: string[];
    rows: { criterion: string; values: string[] }[];
    note: string;
  };
  references?: { label: string; url: string }[];
  relatedLinks?: { label: string; url: string }[];
  faqs: { question: string; answer: string }[];
};

export const knowledgeArticles: KnowledgeArticle[] = [
  handbookArticle,
  {
    slug: "cam-laminasyonlu-dusakabin-guvenligi",
    title: "Cam Laminasyonlu Duşakabin Neden Daha Güvenlidir?",
    description: "Cam laminasyonlu duşakabinde kırılma sonrası parça tutma avantajını, temperli cam farkını ve yarı transparan mesh tasarımını keşfedin.",
    eyebrow: "Duşakabin güvenlik rehberi",
    intro: "Duş alanında güvenlik yalnız camın ne kadar güçlü olduğuyla değil, kırıldığında nasıl davrandığıyla ölçülür. Laminasyon, kırılmayı imkânsız kılmaz; kırılma sonrasında parçaların dağılıp yaralanmaya yol açma riskini azaltmaya ve süreci daha kontrollü hâle getirmeye yardımcı olur. Bu nedenle cam laminasyonu, duşakabinlerde standart olarak değerlendirilmesi gereken önemli bir güvenlik yaklaşımıdır.",
    published: "2026-08-27",
    updated: "2026-08-27",
    image: "/images/cam-laminasyonlu-mesh-dusakabin-guvenligi.png",
    imageAlt: "Yarı transparan bronz mesh ara katmanlı cam laminasyonlu modern duşakabin",
    keywords: ["cam laminasyonlu duşakabin", "lamine güvenlik camı", "temperli lamine cam", "mesh laminasyonlu cam", "güvenli duşakabin camı"],
    sections: [
      {
        heading: "Önce doğru bilgi: Temperli cam güvenlik camıdır",
        paragraphs: [
          "Temperli camı tehlikeli veya güvensiz bir ürün olarak tanımlamak doğru değildir. Temperleme işlemi camın mekanik ve ısıl dayanımını artırır. Cam kırıldığında çok sayıda küçük, taneli parçaya ayrılacak şekilde tasarlanır; böylece sıradan tavlı camda görülebilen büyük ve keskin parçaların oluşturduğu kesilme ve saplanma riski azaltılır.",
          "Bununla birlikte temperli cam kırıldığında panel bütünlüğünü kaybeder. Küçük parçalar duş teknesine veya ıslak zemine dökülebilir; çıplak ayakla temas, düşme, tahliye ve temizlik sırasında yaralanma riski tamamen ortadan kalkmaz. Bu nedenle duşakabin güvenliğinde yalnız ‘cam ne kadar güçlü?’ değil, ‘kırılırsa ne olur?’ sorusu da değerlendirilmelidir.",
        ],
      },
      {
        heading: "Cam laminasyonu kırılma sonrasında neyi değiştirir?",
        paragraphs: [
          "Lamine güvenlik camı, iki veya daha fazla cam katmanının uyumlu bir ara katmanla kalıcı biçimde birleştirilmesiyle üretilir. Kırılma gerçekleştiğinde ara katman, cam parçalarının önemli bölümünü yüzeyde tutmaya ve panelin dağılmasını sınırlandırmaya yardımcı olur.",
          "Bu davranış duş alanında değerlidir: parçaların aniden kullanıcıya ve zemine yayılması azaltılabilir, kırık panel belirli bir süre bariyer etkisini koruyabilir ve alan daha kontrollü biçimde boşaltılabilir. Sonuç; cam kalınlığına, ara katmana, panel ölçüsüne, kenar kalitesine ve bağlantı sistemine bağlıdır. Lamine cam da kırılabilir ve hiçbir sistem ‘kırılmaz’ olarak sunulmamalıdır.",
        ],
      },
      {
        heading: "Temperli ve lamine özellikler birlikte kullanılabilir",
        paragraphs: [
          "Projeye uygun olduğunda temperlenmiş cam katmanları lamine edilerek iki farklı güvenlik yaklaşımı aynı panelde bir araya getirilebilir: temperleme günlük kullanım ve darbe dayanımına katkı sağlarken, laminasyon kırılma sonrası parçaların tutulmasına yardımcı olur.",
          "Ancak ‘temperli + lamine’ ifadesi tek başına yeterli bir teknik şartname değildir. Toplam kalınlık, cam katmanlarının yapısı, delik ve menteşe konumları, ara katman tipi, panelin sabitlenmesi ve istenen darbe sınıfı proje özelinde belirlenmelidir. Nihai ürün, kullanım ülkesinin mevzuatı ve ilgili test sınıflarıyla doğrulanmalıdır.",
        ],
      },
      {
        heading: "Mesh laminasyon: Mahremiyet ile ışık arasında mimari denge",
        paragraphs: [
          "Dekoratif metal mesh, uygun laminasyon yapısı içinde cam katmanlarının arasına yerleştirilebilir. İnce dokuma; görüşü tamamen kapatmadan yumuşatır, ışığı süzer ve cam yüzeye derinlik kazandırır. Böylece duş alanı gün ışığını kaybetmeden daha mahrem, sıcak ve özgün bir karakter kazanabilir.",
          "Bronz, bakır, şampanya, siyah veya paslanmaz çelik tonlarındaki farklı örgü açıklıkları; otel, spa, konut ve özel banyo projelerine göre seçilebilir. Mesh yüzeyde olmadığı için doğrudan su ve temizlik temasından korunur. Bununla birlikte dekoratif mesh kendi başına güvenlik sınıfı oluşturmaz; mesh, ara katman ve cam kombinasyonunun uyumu numune ve test üzerinden değerlendirilmelidir.",
        ],
      },
      {
        heading: "Duşakabinde güvenliği belirleyen yalnızca cam değildir",
        paragraphs: [
          "En iyi cam bile yanlış ölçü, zayıf kenar, hatalı delik, uygunsuz menteşe veya yetersiz sabitlemeyle güvenli bir duşakabin oluşturmaz. Panel ve donanım tek bir sistem olarak ele alınmalıdır.",
        ],
        bullets: [
          "Panel ölçüsü, toplam kalınlık ve destek aralıklarının birlikte hesaplanması",
          "Delik, çentik ve menteşe bölgelerinin temperleme ve laminasyondan önce planlanması",
          "Kenarların hassas işlenmesi ve hasara karşı üretim boyunca korunması",
          "Ara katmanın ıslak hacim, sıcaklık ve kenar koşullarıyla uyumlu seçilmesi",
          "Kapı ağırlığına uygun menteşe, profil, conta ve sabitleme kullanılması",
          "Ürünün ilgili darbe ve güvenlik sınıfının belge veya testle doğrulanması",
          "Montajın yetkin ekip tarafından, üretici talimatlarına uygun yapılması",
        ],
      },
      {
        heading: "Zenith Porcelain bu çözümü nasıl geliştirir?",
        paragraphs: [
          "Zenith Porcelain; cam işleme ve kontrollü laminasyon bilgisini mimari yüzey üretimiyle bir araya getirir. Proje; duş alanının ölçüsü, kapı tipi, sabit panel düzeni, menteşe ve profil sistemi, cam rengi, mesh dokusu ve mahremiyet beklentisi üzerinden teknik olarak değerlendirilir.",
          "Kesim, delik, kanal ve kenar işlemleri üretim sırasına göre planlanır; yüzey temizliği, katman yerleşimi, kontrollü laminasyon çevrimi ve kenar kontrolü standart bir iş akışı içinde yönetilir. Özel mesh seçeneklerinde önce görünüm ve malzeme uyumu için numune hazırlanması önerilir. Amaç; yalnız etkileyici bir cam panel değil, ölçüsü, bağlantısı, ışık geçirgenliği ve kullanım senaryosu birlikte çözülmüş bir duşakabin sistemi oluşturmaktır.",
        ],
      },
      {
        heading: "Teknik şartnamede hangi standartlar aranmalıdır?",
        paragraphs: [
          "Temperli güvenlik camının ürün ve kırılma özellikleri ISO 12540 ve EN 12150 ailesinde; lamine güvenlik camının performans gereklilikleri ISO 12543-2 / EN ISO 12543-2 kapsamında ele alınır. EN 12600 ise düz camı sarkaç darbesi altındaki performansı ve kırılma biçimine göre sınıflandırır. Duş kapıları ve kabinleri ayrıca kullanılacağı ülkenin yapı, ürün ve montaj mevzuatına tabidir.",
          "Şartnamede yalnız ‘temperli’ veya ‘lamine’ yazılması yerine cam bileşimi, toplam kalınlık, ara katman, darbe sınıfı, panel ölçüsü, donanım ve montaj koşulları birlikte tanımlanmalıdır. Bu sayfa genel bilgilendirmedir; nihai güvenlik kararı yetkili tasarımcı, üretici, test kuruluşu ve montaj ekibi tarafından proje özelinde verilmelidir.",
        ],
      },
    ],
    references: [
      { label: "CPSC: 16 CFR Part 1201, duş kapıları ve kabinlerinde güvenlik camı kapsamı", url: "https://www.cpsc.gov/Newsroom/News-Releases/2016/CPSC-Amends-Mandatory-Safety-Standard-for-Architectural-Glazing-Materials" },
      { label: "ISO 12540:2017: Temperli soda-kireç-silikat güvenlik camı", url: "https://www.iso.org/standard/62574.html" },
      { label: "ISO 12543-2:2021: Lamine güvenlik camı performans gerekleri", url: "https://www.iso.org/standard/75497.html" },
      { label: "BSI: EN 12600 sarkaç darbe testi ve sınıflandırma", url: "https://knowledge.bsigroup.com/products/glass-in-building-pendulum-test-impact-test-method-and-classification-for-flat-glass" },
      { label: "NIST: Temperli ve lamine güvenlik camının kırılma davranışı", url: "https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir5779.pdf" },
      { label: "NPSA: Lamine cam, ara katman ve kırılma sonrası tutunma", url: "https://www.npsa.gov.uk/building-protection/windows-glazed-facades/laminated-glass" },
    ],
    relatedLinks: [
      { label: "Cam-porselen laminasyonu çözümümüzü inceleyin", url: "/cozumler/cam-porselen-laminasyonu" },
      { label: "CNC, su jeti ve cam işleme kapasitemizi inceleyin", url: "/cozumler/cnc-su-jeti-fason-uretim" },
      { label: "Üretim teknolojilerimizi keşfedin", url: "/uretim-teknolojileri" },
    ],
    faqs: [
      { question: "Temperli duşakabin camı güvensiz midir?", answer: "Hayır. Temperli cam, büyük ve sivri parçalar yerine çoğunlukla küçük taneli parçalar oluşturacak şekilde tasarlanan bir güvenlik camıdır. Laminasyonun ek avantajı, kırılma sonrasında parçaların ara katmanda tutulmasına yardımcı olmasıdır." },
      { question: "Cam laminasyonlu duşakabin kırılmaz mı?", answer: "Hayır. Lamine cam da yeterli darbe veya hatalı uygulama sonucunda kırılabilir. Güvenlik avantajı, kırık parçaların dağılmasını sınırlandırması ve panelin bir süre bir arada kalmasına yardımcı olmasıdır." },
      { question: "Mesh ara katman camı otomatik olarak daha güvenli yapar mı?", answer: "Hayır. Mesh öncelikle dekoratif bir katmandır. Güvenlik performansı; cam, ara katman, mesh, kenar ve bağlantı sisteminin birlikte test edilmesiyle doğrulanmalıdır." },
      { question: "Mesh laminasyon duş alanını tamamen kapatır mı?", answer: "Örgü açıklığına göre değişir. İnce ve açık dokular yarı transparan bir görünüm sunarken daha sık dokular mahremiyeti artırır. Işık, renk ve görüş etkisi numune üzerinde değerlendirilmelidir." },
      { question: "Lamine duşakabin çerçevesiz yapılabilir mi?", answer: "Panel ölçüsü, toplam kalınlık, kapı ağırlığı, menteşe ve sabitleme sistemi uygunsa değerlendirilebilir. Çerçevesiz görünüm tek başına karar ölçütü değildir; tüm sistem mühendislik ve montaj açısından kontrol edilmelidir." },
    ],
  },
  {
    slug: "cam-laminasyonlu-porselen-ve-ahsap-altlik-farklari",
    title: "Porselen Masalarda Cam Laminasyon Neden Önemlidir?",
    description: "Cam laminasyonun porselen masa tablasında rijitlik, düzlemsellik, güvenli bağlantı ve ince kenar görünümüne nasıl katkı sağladığını öğrenin.",
    eyebrow: "Cam laminasyon rehberi",
    intro: "Porselen masa tablası güzel ve dayanıklı bir yüzey sunar. Ancak özellikle ince ve büyük tablalarda, porselenin altında onu sürekli destekleyen doğru bir sistem gerekir. Cam laminasyonda porselen, uygun bir ara katmanla cam yüzeye birleştirilir. Böylece masa daha dengeli, daha düz ve daha güvenli kullanılabilen bütün bir yapıya dönüşür.",
    published: "2026-08-26",
    updated: "2026-08-26",
    image: "/images/cam-laminasyonlu-porselen-masa-01.jpg",
    imageAlt: "Cam laminasyonlu oval porselen masa tablasında ince kenar ve bütünleşik yüzey görünümü",
    gallery: [
      {
        src: "/images/cam-laminasyonlu-porselen-masa-detay.jpg",
        alt: "Cam laminasyonlu porselen masa tablasının ince kesitini gösteren yandan görünüm",
        caption: "Cam laminasyonun desteklediği ince ve bütünleşik tabla kesiti.",
      },
      {
        src: "/images/cam-laminasyonlu-porselen-masa-mekan.jpg",
        alt: "Cam laminasyonlu oval porselen masa tablasının iç mekândaki kullanımı",
        caption: "Geniş ebatlı porselen masada düzlemsellik ve zarif kenar görünümü.",
      },
    ],
    keywords: ["cam laminasyonlu porselen masa", "porselen masa altlığı", "cam porselen laminasyon", "ahşap altlık", "porselen masa sehim"],
    sections: [
      {
        heading: "Cam laminasyon nedir?",
        paragraphs: [
          "Cam laminasyon, porselen tabla ile cam altlığın özel bir ara katman kullanılarak birbirine bağlanmasıdır. Bu ara katman iki yüzeyi yalnızca yapıştırmaz; yükün küçük bir noktada toplanmak yerine daha geniş bir alana yayılmasına yardımcı olur.",
          "Basitçe anlatmak gerekirse, porselen güzel ve güçlü üst yüzeyi oluşturur; cam ise alttan sürekli destek verir. İki malzeme doğru biçimde birleştirildiğinde tek parça gibi çalışan daha dengeli bir masa tablası elde edilir.",
        ],
      },
      {
        heading: "Masayı neden daha sağlam ve kullanışlı hâle getirir?",
        paragraphs: [
          "İnce ve büyük bir porselen tabla, altında yeterli destek olmadığında esneyebilir veya darbeyi küçük bir bölgede hissedebilir. Cam altlık porseleni geniş bir yüzey boyunca destekler. Bu destek, tablanın daha tok ve dengeli hissetmesine katkı sağlar.",
          "Cam laminasyon masayı ‘kırılmaz’ yapmaz. Fakat doğru cam kalınlığı, doğru ara katman ve doğru ayak yerleşimiyle hazırlanan sistem; tek başına bırakılmış ince porselene göre günlük kullanım ve taşıma sırasında daha güvenli davranabilir.",
        ],
      },
      {
        heading: "Ayak bağlantısı neden daha güvenli kurulabilir?",
        paragraphs: [
          "Masa ayağı doğrudan porselene vidalanmamalıdır. Çünkü küçük bir vida veya bağlantı noktası, yükü porselenin dar bir bölgesine bindirebilir.",
          "Cam destekli tablaya uygun bir metal plaka veya bağlantı parçası eklenebilir. Böylece ayağın taşıdığı yük daha geniş bir yüzeye yayılır. Sonuçta bağlantı daha dengeli olur ve porselen üzerindeki noktasal baskı azalır.",
        ],
      },
      {
        heading: "Masanın daha düz kalmasına nasıl yardımcı olur?",
        paragraphs: [
          "Büyük porselen levhalarda üretimden gelen küçük eğrilikler olabilir. Düz bir cam üzerinde kontrollü laminasyon yapılması, tablanın düzlüğünü iyileştirmeye ve formunu korumasına yardımcı olabilir.",
          "Burada masa ölçüsü ve ayakların yeri yine önemlidir. Çok uzun açıklık veya yanlış yerleştirilmiş ayaklar varsa cam tek başına bütün sorunları çözmez. En iyi sonuç, tabla ve ayak sistemi birlikte tasarlandığında alınır.",
        ],
      },
      {
        heading: "Neden daha ince ve şık görünür?",
        paragraphs: [
          "Cam ve porselen birlikte birleştirildikten sonra kenarları aynı hizada işlenebilir. Böylece iki ayrı parça yerine tek ve düzenli bir tabla görünümü oluşur.",
          "Cam altlık ince tutulabildiği için masa gereğinden kalın ve ağır görünmez. Özellikle modern mobilyalarda aranan zarif kenar çizgisi bu yöntemle daha kolay elde edilir.",
        ],
      },
      {
        heading: "Ahşap altlıktan farkı nedir?",
        paragraphs: [
          "Ahşap, havadaki neme göre az da olsa genişleyip daralabilen bir malzemedir. Porselen ise aynı şekilde hareket etmez. Bu iki farklı malzeme yanlış yapıştırıldığında zamanla kenarlarda açıklık veya bağlantılarda gevşeme görülebilir.",
          "Ahşap altlık bazı projelerde doğru malzeme ve doğru bağlantıyla kullanılabilir. Ancak cam; neme bağlı şişme yapmaması, sürekli ve düz bir destek yüzeyi oluşturması ve porselenle birlikte ince işlenebilmesi sayesinde cam laminasyonlu masalarda önemli avantajlar sağlar.",
        ],
      },
      {
        heading: "İyi bir cam laminasyon için neler doğru yapılmalıdır?",
        paragraphs: [
          "Başarılı sonuç yalnızca porseleni cama yapıştırmakla elde edilmez. Porselen ve camın kalınlığı, ara katmanın türü, masa ölçüsü, ayakların yeri ve kenar işlemi birbiriyle uyumlu olmalıdır.",
          "Bu ayrıntılar doğru çözüldüğünde cam laminasyon; ince porselen masayı daha dengeli, daha düzgün ve daha kullanışlı bir ürüne dönüştüren güçlü bir üretim yöntemidir.",
        ],
        bullets: [
          "Masanın ölçüsü ve taşıyacağı yük",
          "Porselen ile camın kalınlığı",
          "Kullanıma uygun ara katman veya yapıştırıcı",
          "Ayakların yeri ve bağlantı plakası",
          "Kenarların birlikte ve aynı hizada işlenmesi",
          "Taşıma, paketleme ve montaj şekli",
        ],
      },
    ],
    comparison: [
      { criterion: "Tabla desteği", glass: "Porseleni geniş ve sürekli bir yüzey boyunca destekler.", wood: "Sonuç, kullanılan ahşabın türüne ve kalitesine daha çok bağlıdır." },
      { criterion: "Düz görünüm", glass: "Doğru laminasyon, tablanın düzlüğünü iyileştirebilir.", wood: "Ahşabın kendi eğriliği veya nem hareketi tablaya yansıyabilir." },
      { criterion: "Ayak bağlantısı", glass: "Uygun metal plaka ile yük daha geniş alana yayılabilir.", wood: "Vida ve bağlantılar zamanla gevşemeye karşı doğru tasarlanmalıdır." },
      { criterion: "Kenar görünümü", glass: "Cam ve porselen birlikte işlenerek ince ve düzgün görünebilir.", wood: "Ayrı işleme gerektiği için altlık daha kalın veya uyumsuz görünebilir." },
      { criterion: "Nem", glass: "Nem alarak şişmez veya daralmaz.", wood: "Ortam nemine göre boyut değiştirebilir." },
      { criterion: "Genel görünüm", glass: "Porselenin desenini öne çıkaran sade bir bütünlük sağlar.", wood: "Renk ve kalınlık farkı kenardan görülebilir." },
    ],
    references: [
      { label: "USDA Forest Service: Wood Handbook, Moisture Relations and Physical Properties of Wood", url: "https://research.fs.usda.gov/treesearch/62243" },
      { label: "3M: Joint Design with Structural Adhesives", url: "https://multimedia.3m.com/mws/media/1586280O/iatd-joining-and-bonding-structural-adhesives-white-paper.pdf" },
      { label: "Kuraray: Advanced Interlayers for Laminated Glass", url: "https://www.kuraray.com/global-en/products/interlayers/" },
    ],
    relatedLinks: [
      { label: "Cam-porselen laminasyonu çözümünü inceleyin", url: "/cozumler/cam-porselen-laminasyonu" },
      { label: "Porselen masa ve sehpa üretimini inceleyin", url: "/cozumler/porselen-masa-ve-sehpalar" },
      { label: "Porselen kalınlık seçim rehberini okuyun", url: "/bilgi-merkezi/porselen-kalinlik-secimi" },
    ],
    faqs: [
      { question: "Cam laminasyonlu porselen masa kırılmaz mı?", answer: "Hayır. Cam destek masayı daha dengeli ve dayanıklı bir sisteme dönüştürmeye yardımcı olur; ancak yanlış taşıma, sert kenar darbesi veya hatalı bağlantı yine hasara yol açabilir." },
      { question: "Ara katman ne işe yarar?", answer: "Ara katman cam ile porseleni birbirine bağlar ve oluşan yükün daha geniş bir yüzeye yayılmasına yardımcı olur. Kullanılacak ürün masa ölçüsüne ve kullanım yerine uygun seçilmelidir." },
      { question: "Masa ayağı doğrudan porselene vidalanabilir mi?", answer: "Önerilmez. Ayak bağlantısı uygun bir metal plaka veya bağlantı parçasıyla yapılmalı ve yük geniş bir alana aktarılmalıdır." },
      { question: "Cam laminasyon masayı tamamen düz yapar mı?", answer: "Doğru uygulama tablanın düzlüğünü önemli ölçüde iyileştirebilir. Ancak masa ölçüsü, ayak aralığı ve katman kalınlıkları da sonucu etkiler." },
      { question: "Ahşap altlık her zaman yanlış mıdır?", answer: "Hayır. Doğru ahşap ve doğru bağlantıyla kullanılabilir. Fakat nem hareketi, kalınlık ve kenar uyumu açısından cam destek çoğu ince porselen masa projesinde daha kontrollü bir çözüm sunar." },
    ],
  },
  {
    "slug": "porselen-tezgah-mi-kuvars-mi",
    "title": "Porselen Tezgâh mı Kuvars mı? Kaynaklı Seçim Rehberi",
    "seoTitle": "Porselen mi Kuvars mı? Kaynaklı Tezgâh Rehberi",
    "description": "Porselen ve kuvars tezgâhları ısı, dış mekân, bakım, kenar ve montaj koşullarıyla değerlendirin. Üretici kaynakları ve teklif kontrol listesi.",
    "eyebrow": "Malzeme seçimi ve uygulama",
    "intro": "Porselen veya kuvars tezgâh seçimi, yalnız malzemenin adıyla yapılmaz. Seçilen ürünün kullanım kılavuzu, yüzey bitişi, kenar detayı, taşıyıcı sistemi ve montaj koşulları birlikte değerlendirilmelidir. Bu rehber, tüm ürünlere tek bir dayanım puanı vermek yerine karşılaştırılabilir belgeleri ve karar noktalarını gösterir.",
    "published": "2026-08-24",
    "updated": "2026-12-10",
    "keywords": [
      "porselen tezgâh mı kuvars mı",
      "porselen kuvars karşılaştırması",
      "mutfak tezgâhı seçimi",
      "porselen tezgâh bakımı"
    ],
    "decisionComparison": {
      "columns": [
        "Karar noktası",
        "Porselen / seramik yüzey",
        "Kuvars / mineral kompozit yüzey",
        "Tekliften önce doğrulayın"
      ],
      "rows": [
        {
          "criterion": "Ürünün kimliği",
          "values": [
            "Marka, seri, kalınlık ve bitişi birlikte tanımlayın.",
            "Marka, seri, bileşim ve bitişi birlikte tanımlayın.",
            "Seçilen ürünün güncel teknik föyü; yalnız malzeme grubu adı yeterli değildir."
          ]
        },
        {
          "criterion": "Sıcak ekipman",
          "values": [
            "Doğrudan ısı, alev ve cihaz temasını ürün kılavuzundan kontrol edin.",
            "Sıcak cisim ve ani sıcaklık değişimi için bakım talimatını kontrol edin.",
            "Cosentino, Silestone için nihale önerir. Bu talimat bütün ürünler adına bir test sonucu değildir."
          ]
        },
        {
          "criterion": "Dış mekân",
          "values": [
            "Seçilen ürünün dış mekân onayını ve kurulum sistemini inceleyin.",
            "Seçilen ürün için açık dış mekân uygunluğu arayın.",
            "Silestone bakım sayfası UV nedeniyle dış mekân kullanımını önermez; başka ürünlerin kapsamı ayrıca doğrulanır."
          ]
        },
        {
          "criterion": "Kenar ve boşaltmalar",
          "values": [
            "Köşe, evye ve ocak boşlukları ile destek detayını çizimde çözün.",
            "İzin verilen kenar, boşaltma ve açıklıkları üretici kılavuzuyla eşleştirin.",
            "Plakanın test değeri, işlenmiş ve monte edilmiş tezgâhın bütününü tek başına tanımlamaz."
          ]
        },
        {
          "criterion": "Temizlik ve leke",
          "values": [
            "Bitişe ve kir türüne uygun temizlik yöntemini seçin.",
            "Kimyasal türü ve temas süresi sınırlarını bakım kılavuzundan okuyun.",
            "Günlük bakım, inatçı leke ve uygun olmayan ürünleri ayrı inceleyin."
          ]
        },
        {
          "criterion": "Darbe ve çizik",
          "values": [
            "Kenar darbesini ve yüzey aşınmasını ayrı değerlendirin.",
            "Yüzey, bitiş ve kullanım talimatına göre değerlendirin.",
            "“Çizilmez” veya “kırılmaz” kabulüyle karar vermeyin; kesme tahtası kullanın."
          ]
        },
        {
          "criterion": "Toplam maliyet",
          "values": [
            "Plaka yerleşimi, fire, kesimler, kenar, destek ve montajı birlikte hesaplatın.",
            "Aynı ölçü, boşaltma, kenar ve teslim kapsamıyla teklif alın.",
            "Malzeme fiyatını bitmiş tezgâh teklifinden ayırın; dahil ve hariç işleri yazılı karşılaştırın."
          ]
        }
      ],
      "note": "Bu tablo bir laboratuvar testi, sertifika veya marka sıralaması değildir. Kaynaklar belirli üretici ürünlerine aittir; tüm porselenlere veya tüm kuvars yüzeylere genellenmez. Proje kararında seçilen ürünün güncel belgesi ve üretim çizimi esas alınır."
    },
    "sections": [
      {
        "heading": "Kısa cevap: Seçilen ürünü ve bitmiş tezgâhı birlikte karşılaştırın",
        "paragraphs": [
          "İki tezgâhı aynı çizim, aynı evye ve ocak, aynı kenar beklentisi ve aynı montaj kapsamıyla değerlendirin. Böylece malzeme farkı ile üretim ve uygulama farkını birbirine karıştırmazsınız. Numune, güncel teknik föy ve yazılı iş kapsamı kararın birlikte okunması gereken parçalarıdır."
        ]
      },
      {
        "heading": "Isı ve dış mekân konusunda üretici talimatı belirleyicidir",
        "paragraphs": [
          "Cosentino, Silestone bakım sayfasında ani sıcaklık değişimleri için nihale kullanılmasını önerir ve UV etkisi nedeniyle dış mekân kullanımını önermez. Bu, o ürünün talimatıdır; bütün kuvars veya mineral kompozit ürünlerin aynı koşullara sahip olduğu anlamına gelmez.",
          "Porselen ve diğer sert yüzeylerde de doğrudan ısı, cihaz teması ve dış mekân uygunluğu ürün bazında kontrol edilmelidir. Plaka, yapıştırıcı, destek ve birleşimlerin aynı kullanım ortamına uygun olması gerekir."
        ]
      },
      {
        "heading": "Kenar, evye ve taşıyıcı detayını ayrı kontrol edin",
        "paragraphs": [
          "Laminam’ın mobilya ve tasarım teknik rehberi; köşeler, kenarlar, entegre evyeler ve işlenmiş alanlarda darbe ve yük konusunda dikkat ister. Bu nedenle sert bir yüzey seçmek, hatalı destek veya uygunsuz boşaltma detayını güvenli hale getirmez.",
          "Üretim öncesinde köşe yarıçapları, destek noktaları, evye ve ocak şablonları, birleşim yerleri ve taşıma güzergâhı netleştirilmelidir. Evrensel bir açıklık veya kalınlık değeri yerine seçilen sistemin kılavuzu kullanılmalıdır."
        ]
      },
      {
        "heading": "Mat ve parlak yüzeyi aynı bakım kuralıyla değerlendirmeyin",
        "paragraphs": [
          "Laminam’ın temizlik kaynakları yüzey bitişine ve kir türüne göre yöntem tarif eder. Parlak veya mat etiketi tek başına bir performans sıralaması değildir. Numunenin görünümüyle birlikte seçilen ürünün temizlik talimatını ve kullanılmaması gereken kimyasalları inceleyin.",
          "Kesme tahtası kullanın; kenarlara sert darbelerden kaçının. Üreticinin izin vermediği aşındırıcı veya kimyasal ürünlerle deneme yapmayın."
        ]
      },
      {
        "heading": "Doğal taş, laminat, ahşap, solid surface ve çelik ayrı seçeneklerdir",
        "paragraphs": [
          "Mermer, granit ve kuvarsit tek bir doğal taş puanıyla temsil edilemez. Seçilen taşın bakım ve uygulama belgeleri ayrıca değerlendirilmelidir. Laminat ile masif ahşap da farklı ürün sistemleridir; aynı performans sütununda birleştirilmemelidir.",
          "Solid surface, çelik veya diğer yüzeyleri değerlendirirken aynı yöntemi kullanın: ürün kimliği, üretici talimatı, birleşim ve bağlantı detayı, bakım ihtiyacı ve iş kapsamı. Bu rehber, belgeleri incelenmemiş ürünler arasında kazanan ilan etmez."
        ]
      },
      {
        "heading": "Karşılaştırılabilir teklif için kontrol listesi",
        "paragraphs": [
          "Zenith Porcelain hazır plakaları projeye göre işleyen uygulamacı üreticidir. Malzeme seçimi, teknik çizim ve üretim kapsamı birlikte değerlendirilir. Plaka üreticisinin ürün garantisi ile Zenith’in yazılı üretim ve montaj kapsamı ayrı okunmalıdır."
        ],
        "bullets": [
          "Marka, model, yüzey bitişi ve gerçek plaka kalınlığı",
          "Ölçülü plan, parça yerleşimi ve damar yönü",
          "Evye ve ocak modeli ile güncel montaj şablonları",
          "Kenar, birleşim, destek ve bağlantı detayları",
          "Ölçüm, nakliye, montaj, söküm ve tesisat işlerinin dahil/hariç durumu",
          "Ürünün teknik föyü, bakım talimatı ve yazılı garanti koşulları"
        ]
      }
    ],
    "references": [
      {
        "label": "Cosentino — Silestone bakım, sıcaklık ve dış mekân talimatları",
        "url": "https://www.cosentino.com/usa/silestone/maintenance/"
      },
      {
        "label": "Laminam — Mobilya ve tasarım teknik rehberi (İngilizce PDF, bakım ve kullanım bölümü)",
        "url": "https://www.laminam.com/wp-content/uploads/2023/09/technical-guide-for-furnishing-and-design-EN.pdf"
      },
      {
        "label": "Laminam — Temizlik ve bakım",
        "url": "https://www.laminam.com/en/cleaning-and-maintenance/"
      }
    ],
    "relatedLinks": [
      {
        "label": "Mutfak tezgâhı üretim ve montaj kapsamı",
        "url": "/cozumler/mutfak-tezgahlari"
      },
      {
        "label": "Porselen kalınlık seçimi",
        "url": "/bilgi-merkezi/porselen-kalinlik-secimi"
      },
      {
        "label": "Fiyatı belirleyen unsurlar",
        "url": "/bilgi-merkezi/porselen-tezgah-fiyatlari"
      },
      {
        "label": "Ölçü ve montaj teknik el kitabı",
        "url": "/bilgi-merkezi/porselen-tezgah-olcu-kroki-montaj-rehberi"
      }
    ],
    "faqs": [
      {
        "question": "Porselen tezgâh mı kuvars tezgâh mı daha dayanıklıdır?",
        "answer": "Dayanım; ısı, darbe, aşınma, kimyasal temas ve taşıyıcı davranışı gibi ayrı özelliklerden oluşur. Seçilen ürünlerin teknik föyleri ve aynı proje detayı karşılaştırılmadan tek bir malzeme kazanan ilan edilemez."
      },
      {
        "question": "Sıcak tencere doğrudan tezgâha konulabilir mi?",
        "answer": "Seçilen ürünün güncel kullanım talimatını izleyin. Silestone üreticisi sıcak cisimler için nihale önerir. Diğer yüzeylerde de ısı ve cihaz teması koşulları ürün bazında doğrulanmalıdır."
      },
      {
        "question": "Porselen tezgâh kırılır veya çizilir mi?",
        "answer": "Hiçbir tamamlanmış tezgâh koşulsuz kırılmaz veya çizilmez kabul edilmemelidir. Darbe, kenar geometrisi, boşaltma, destek ve kullanım biçimi sonucu etkiler. Kesme tahtası kullanın ve kenarlara sert darbelerden kaçının."
      },
      {
        "question": "Dış mekân için hangi tezgâh seçilir?",
        "answer": "Seçilen ürünün dış mekân uygunluğu, UV ve don koşulları ile destek, yapıştırıcı ve birleşim sistemi birlikte kontrol edilmelidir. İç mekân onayı dış mekân onayı yerine geçmez."
      },
      {
        "question": "Mat ve parlak porselenin bakım ihtiyacı aynı mıdır?",
        "answer": "Bakım yöntemi ürün ve yüzey bitişine bağlıdır. Üreticinin kir türüne göre önerdiği temizlik yöntemini kullanın; mat veya parlak adına bütün ürünlere tek puan vermeyin."
      },
      {
        "question": "Fiyat karşılaştırması nasıl yapılır?",
        "answer": "Aynı çizim, malzeme, kalınlık, kenar, boşaltma, destek, sevkiyat ve montaj kapsamıyla yazılı teklif alın. Sadece metrekare fiyatı toplam iş kapsamını göstermez."
      }
    ]
  },
  {
    slug: "porselen-tezgah-fiyatlari",
    title: "Porselen tezgâh fiyatını belirleyen 9 unsur",
    description: "Porselen tezgâh fiyatını plaka, kalınlık, metraj, fire, kenar, kesim, ölçüm, sevkiyat ve montajın nasıl etkilediğini öğrenin.",
    eyebrow: "Satın alma rehberi",
    intro: "Porselen tezgâh için tek bir metrekare fiyatı vermek çoğu projede yanıltıcıdır. Toplam maliyet, kullanılan yüzey kadar o yüzeyin projeye nasıl yerleştirildiği ve işlendiğiyle belirlenir.",
    published: "2026-08-24",
    updated: "2026-08-24",
    sections: [
      {
        heading: "1. Plaka markası, seri ve yüzey bitişi",
        paragraphs: ["Koleksiyon, desen, yüzey bitişi ve plaka tedariği başlangıç maliyetini etkiler. Aynı görsel ailedeki iki ürünün ebat, kalınlık ve teknik özellikleri farklı olabilir."],
      },
      {
        heading: "2. Kalınlık ve görünür kenar",
        paragraphs: ["Plakanın gerçek kalınlığı ile tezgâhın görünür kalınlığı aynı değildir. İnce plaka, taşıyıcı veya kalınlaştırılmış ön alın gerektirebilir; 45 derece birleşim ve özel kenar işçiliği maliyeti değiştirir."],
      },
      {
        heading: "3. Net metraj değil, plaka yerleşimi ve fire",
        paragraphs: ["Tezgâhın net alanı plaka ihtiyacını tek başına belirlemez. Parça boyları, damar yönü, ada ölçüsü, kitap eşleme ve kusurlu alanlardan kaçınma fire oranını etkiler."],
      },
      {
        heading: "4–6. Kesimler, kenarlar ve birleşimler",
        paragraphs: ["Evye, ocak, batarya, priz ve tesisat boşaltmaları; düz kesimden farklı makine ve işçilik gerektirir. Görünür kenar uzunluğu, köşe sayısı ve birleşim tipi de fiyatı etkiler."],
        bullets: ["Evye ve ocak boşaltmaları", "Alttan veya üstten evye detayı", "Damlalık, süpürgelik ve duvar dönüşü", "45 derece kenar ve kalınlaştırma", "Damar eşleme ve köşe devamlılığı"],
      },
      {
        heading: "7–9. Ölçüm, taşıma ve montaj koşulları",
        paragraphs: ["Dijital ölçüm, teknik çizim ve onay süreci üretim riskini azaltır. Kat, asansör, merdiven, giriş açıklıkları, şehir dışı sevkiyat ve şantiye çalışma saatleri lojistik planı değiştirir. Montaj kapsamı ve saha hazırlığı da teklifte açıkça yazılmalıdır."],
      },
      {
        heading: "Karşılaştırılabilir teklif için gerekli bilgiler",
        paragraphs: ["Teklif isterken plan veya yaklaşık ölçü, proje şehri, seçilen yüzey, evye ve ocak modeli, kenar beklentisi, montaj tarihi ve saha erişimi paylaşılmalıdır. Böylece fiyat yalnız malzemeyi değil gerçek iş kapsamını gösterir."],
      },
    ],
    faqs: [
      { question: "Porselen tezgâh neden yalnız m² üzerinden fiyatlanmaz?", answer: "Plaka yerleşimi, fire, parça sayısı, kenar uzunluğu, boşaltmalar, taşıma ve montaj koşulları aynı metrekarede farklı iş yükü oluşturur." },
      { question: "Ölçü olmadan yaklaşık fiyat alınabilir mi?", answer: "Plan veya yaklaşık ölçüyle bütçe aralığı oluşturulabilir. Bağlayıcı teklif için saha, donanım ve üretim detaylarının doğrulanması gerekir." },
      { question: "Fiyata montaj dahil midir?", answer: "Bu, teklif kapsamına bağlıdır. Ölçüm, sevkiyat, montaj, taşıyıcı ve ek saha işlemleri ayrı ayrı belirtilmelidir." },
    ],
  },
  {
    slug: "porselen-kalinlik-secimi",
    title: "6, 12 ve 20 mm porselen: kalınlık seçim rehberi",
    description: "6, 12 ve 20 mm porselen yüzeyleri tezgâh, masa, duvar ve mobilya uygulamalarında taşıyıcı, kenar ve kullanım açısından karşılaştırın.",
    eyebrow: "Teknik seçim rehberi",
    intro: "Porselen kalınlığı yalnız estetik bir tercih değildir. Kullanım alanı, parça ölçüsü, açıklık, taşıyıcı sistem, kenar görünümü, donanım ve montaj koşulları birlikte değerlendirilmelidir.",
    published: "2026-08-24",
    updated: "2026-08-24",
    sections: [
      {
        heading: "6 mm: hafif görünüm ve kaplama senaryoları",
        paragraphs: ["6 mm plakalar duvar, mobilya kaplama ve uygun taşıyıcıyla tasarlanan bazı yüzeylerde ince bir dil kurabilir. Tezgâh veya masa kullanımında plaka tek başına değerlendirilmez; sürekli destek, laminasyon veya projeye uygun taşıyıcı gerekebilir."],
      },
      {
        heading: "12 mm: tezgâh ve masa projelerinde yaygın denge",
        paragraphs: ["12 mm seçenekler birçok mutfak tezgâhı, banyo ve masa projesinde estetik ile üretim seçenekleri arasında dengeli bir başlangıç sunar. Açıklık, boşaltma ve kenar detayı yine teknik çizimde kontrol edilmelidir."],
      },
      {
        heading: "20 mm: masif görünüm ve koleksiyon koşulları",
        paragraphs: ["20 mm ürünler daha masif bir kenar görünümü sağlayabilir. Her desen ve markada bulunmayabilir; ağırlık, taşıma, kesim ve donanım uyumu proje planına dahil edilmelidir."],
      },
      {
        heading: "Görünür kalınlık gerçek plaka kalınlığından farklı olabilir",
        paragraphs: ["45 derece birleştirilmiş ön alınla daha kalın bir görünüm oluşturulabilir. Bu detay malzemenin tamamını kalınlaştırmaz; kenar üretimi, iç destek ve birleşim kalitesi belirleyicidir."],
      },
      {
        heading: "Kalınlık kararında kontrol listesi",
        paragraphs: ["Nihai seçim, üretici teknik föyü ve üretim ekibinin proje değerlendirmesiyle yapılmalıdır."],
        bullets: ["Kullanım alanı ve beklenen yük", "Parça boyu, açıklık ve destek aralıkları", "Evye, ocak, gider ve donanım boşaltmaları", "Kenar görünümü ve birleşim tercihi", "Taşıma güzergâhı ve montaj erişimi", "Seçilen markanın teknik sınırları"],
      },
    ],
    faqs: [
      { question: "Mutfak tezgâhı için kaç mm porselen seçilmelidir?", answer: "Tek bir kalınlık bütün projeler için doğru değildir. Plaka markası, taşıyıcı, açıklık, evye-ocak kesileri ve kenar detayı birlikte değerlendirilmelidir." },
      { question: "6 mm porselen masa veya tezgâhta kullanılabilir mi?", answer: "Uygun taşıyıcı veya laminasyon tasarımıyla bazı projelerde kullanılabilir. Plakanın tek başına yük taşıdığı varsayılmamalı; sistem proje bazında mühendislik kontrolünden geçmelidir." },
      { question: "Kalın plaka her zaman daha mı güvenlidir?", answer: "Hayır. Parça geometrisi, boşaltmalar, destek, taşıma ve montaj kalınlık kadar önemlidir. Daha kalın ürün yanlış detaylandırılırsa risk devam eder." },
    ],
  },
  {
    slug: "3-mm-porselenden-mobilyaya",
    title: "3 mm Porselenden Mobilyaya: Porselen Artık Sadece Mutfak ve Banyoda Değil",
    seoTitle: "3 mm Porselen Mobilya ve Cam Laminasyonu | Zenith",
    description: "3 mm porselen ve cam laminasyonunun masa, sehpa ve mobilyalara kattığı estetik, dayanıklılık ve uzun ömürlü kullanım avantajlarını keşfedin.",
    eyebrow: "Mobilya ve tasarım",
    intro: "Porseleni çoğu zaman mutfak tezgâhı, banyo yüzeyi veya duvar kaplaması olarak düşünüyoruz. Oysa yeni nesil üretim teknikleri, bu güçlü malzemeyi mobilyanın da doğal bir parçasına dönüştürüyor. Özellikle 3 mm porselenin camla lamine edilmesi; masa, sehpa, TV ünitesi, konsol, komodin ve özel tasarım mobilyalarda ince, hafif görünümlü ve güven veren yüzeylerin önünü açıyor.",
    published: "2026-09-07",
    updated: "2026-12-10",
    image: "/images/saloni-heritage-modular-sofa-porselen-mobilya.jpg",
    imageAlt: "Saloni modern oturma odasında porselen yüzeyli TV ünitesi ve orta sehpalar",
    keywords: ["3 mm porselen", "porselen mobilya", "cam porselen laminasyonu", "porselen masa", "porselen sehpa"],
    sections: [
      {
        heading: "3 mm porselen neden mobilya için önemli?",
        paragraphs: [
          "Mobilyada yüzey malzemesinin kalınlığı yalnızca teknik bir ölçü değildir; tasarımın algısını doğrudan etkiler. 3 mm porselen, geleneksel kalın plakaların ağır görüntüsü olmadan doğal taş, mermer veya beton etkisi sunar. İnce kesiti sayesinde zarif kenar detayları, kesintisiz yüzeyler ve daha rafine oranlar oluşturulabilir.",
          "Saloni’nin mobilya uygulamalarında görülen yaklaşım bunun güçlü bir örneğidir. Porselen, mobilyanın üzerine sonradan eklenmiş dekoratif bir parça gibi durmak yerine tasarımın çizgisine, oranına ve malzeme diline katılır.",
        ],
        bullets: ["Orta sehpa ve yan sehpa tablaları", "Yemek ve toplantı masaları", "TV ünitesi ve medya konsolu üstleri", "Konsol, şifonyer ve komodin yüzeyleri", "Dolap kapakları ve dekoratif mobilya panelleri", "Otel, restoran ve mağazalara özel sabit mobilyalar"],
      },
      {
        heading: "Cam laminasyonu ne kazandırır?",
        paragraphs: [
          "3 mm porselenin mobilyada doğru performans göstermesi, yalnızca yüzeyin seçilmesine değil, arkasındaki taşıyıcı sistemin doğru tasarlanmasına bağlıdır. Zenith Porcelain’in cam laminasyon çözümünde ince porselen, projeye uygun camla kontrollü biçimde birleştirilir.",
          "Bu yapı porselenin estetik yüzünü korurken yüzeye rijitlik ve ölçü kararlılığı kazandırmaya yardımcı olur. Bağlantı noktalarının, kenarların ve taşıyıcı konstrüksiyonun doğru planlanmasıyla daha güvenli ve dengeli bir mobilya bileşeni elde edilir.",
        ],
      },
      {
        heading: "Estetik kadar günlük kullanım da önemli",
        paragraphs: [
          "Bir mobilya ilk gün güzel görünmekle yetinmemeli; günlük hayata da uyum sağlamalıdır. Seçilen porselenin teknik verileri ve kullanım koşullarına bağlı olarak yüzey; leke, ısı, UV ışığı ve günlük çizilme etkilerine karşı direnç sunabilir. Düşük bakım ihtiyacı ve kolay temizlenebilir yapısı, özellikle sehpa ve masa gibi sık temas edilen mobilyalarda önemli bir avantajdır.",
          "Uzun ömürlü sonuç; doğru porselenin seçilmesi, laminasyon tekniği, taşıyıcı tasarımı, kenar işçiliği ve montajın birlikte ele alınmasıyla ortaya çıkar.",
        ],
      },
      {
        heading: "Saloni uygulamasında bütüncül tasarım",
        paragraphs: [
          "Saloni’nin yaşam alanı kurgusunda porselen yüzeyler, mobilyaların sade geometrisini bozmadan mekâna güçlü bir malzeme karakteri katıyor. TV ünitesindeki uzun ve kesintisiz yüzey, duvar paneliyle uyumlu bir yatay hat oluştururken orta sehpalardaki porselen tablalar aynı malzeme dilini oturma alanına taşıyor.",
          "Sonuç, tek tek dikkat çekmeye çalışan parçalar yerine birbiriyle konuşan mobilyalardan oluşan dengeli bir kompozisyon. Porselen burada yalnızca kaplama değil; renk, doku ve oran kararlarını bir araya getiren tasarım öğesi olarak görev yapıyor.",
        ],
      },
      {
        heading: "Zenith Porcelain ile projeye özel üretim",
        paragraphs: [
          "Zenith Porcelain, 3 mm porseleni camla lamine ederek mobilya üreticileri, mimarlar ve tasarımcılar için projeye özel yüzey bileşenleri üretir. Süreç; malzeme ve desen seçimi, ölçülendirme, damar yönü planlaması, kesim, kenar işlemleri, delik ve bağlantı detayları ile laminasyonun birlikte değerlendirilmesini kapsar.",
          "İster tek bir özel üretim sehpa ister adetli bir mobilya koleksiyonu olsun, amaç aynıdır: porselenin estetik gücünü mobilyanın kullanım senaryosuna uygun, güvenilir ve üretilebilir bir çözüme dönüştürmek.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Cam-porselen laminasyonu çözümünü inceleyin", url: "/cozumler/cam-porselen-laminasyonu" },
      { label: "Porselen masa ve sehpa çözümlerini inceleyin", url: "/cozumler/porselen-masa-ve-sehpalar" },
      { label: "Üretim teknolojilerimizi keşfedin", url: "/uretim-teknolojileri" },
    ],
    faqs: [
      { question: "3 mm porselen mobilyada tek başına kullanılabilir mi?", answer: "Uygulama ölçüsü ve kullanım senaryosuna göre uygun taşıyıcı veya cam laminasyonu gerekir. Sistem; açıklık, bağlantı, kenar ve beklenen yüklerle birlikte projelendirilmelidir." },
      { question: "Cam laminasyonu porselen mobilyaya ne kazandırır?", answer: "Yüzeyin rijitliğine, düzlemselliğine ve ölçü kararlılığına katkı sağlar; bağlantı ve kenar detaylarının daha kontrollü çözülmesine yardımcı olur." },
      { question: "Porselen mobilya yüzeylerinin bakımı zor mudur?", answer: "Genellikle hayır. Günlük temizlikte yumuşak bir bez, ılık su ve uygun nötr temizleyici yeterlidir. Nihai bakım seçilen porselen üreticisinin teknik talimatına göre yapılmalıdır." },
    ],
  },
  {
    slug: "showroom-ve-magaza-tasariminda-porselen",
    title: "Showroom ve Mağaza Tasarımında Porselen: Markayı Mekâna Dönüştüren Yüzey",
    seoTitle: "Showroom ve Mağaza Tasarımında Porselen",
    description: "Showroom ve mağazalarda porselenin zemin, duvar, teşhir ünitesi ve mobilyalarda marka dili, dayanım ve bakım avantajlarını inceleyin.",
    eyebrow: "Ticari iç mekân rehberi",
    intro: "Bir showroom yalnız ürünlerin dizildiği bir alan değildir; markanın ölçeğini, malzeme anlayışını ve müşterisine verdiği sözü fiziksel olarak deneyimlettiği yerdir. Büyük ebat porselen, doğru yüzey bitişi ve hassas üretimle ele alındığında zeminden duvara, kasa bankosundan teşhir mobilyasına uzanan bütüncül bir iç mekân dili kurabilir.",
    published: "2026-09-15",
    updated: "2026-09-15",
    image: "/images/armani-casa-showroom-porselen-zemin.webp",
    imageAlt: "Armani/Casa mağaza iç mekânında yeşil tonlu taş görünümlü zemin ve metal teşhir üniteleri",
    imageCaption: "Armani/Casa mağaza iç mekânından tasarım referansı. Görsel, Zenith Porcelain uygulaması değildir.",
    keywords: [
      "showroom tasarımında porselen",
      "mağaza tasarımında porselen",
      "porselen mağaza zemini",
      "perakende mağaza iç mekân kaplama",
      "porselen teşhir mobilyası",
      "lüks mağaza tasarımı",
      "showroom zemin ve duvar kaplama",
    ],
    sections: [
      {
        heading: "Mağaza, ürün kadar markayı da sergiler",
        paragraphs: [
          "Perakende mekânında malzeme seçimi yalnız renk ve desen kararı değildir. Yüzeylerin ölçeği, birleşim çizgileri, ışığı yansıtma biçimi ve temas hissi; ziyaretçinin marka hakkındaki ilk yargısını oluşturur. Büyük ebat porselen, kontrollü derz ve doğru damar yönüyle kullanıldığında sakin, teknolojik ve kalıcı bir mekân algısı yaratmaya yardımcı olur.",
          "Bu yaklaşımda porselen sonradan eklenen dekoratif bir kaplama değil, iç mekânın oranlarını ve dolaşımını belirleyen tasarım araçlarından biridir. Zemin aksları teşhir üniteleriyle, duvar modülleri mobilya ölçüleriyle ve yüzey geçişleri aydınlatma planıyla birlikte düşünülür.",
        ],
        image: {
          src: "/images/armani-casa-luks-magaza-ic-mekan.webp",
          alt: "Armani/Casa mağazasında açık tonlu taş görünümlü zemin, duvarlar ve katlar arası merdiven",
          caption: "Armani/Casa tasarım referansında yüzey sürekliliği, dolaşım ve ürün sergileme tek kompozisyonda buluşuyor.",
        },
      },
      {
        heading: "Yoğun kullanımda estetik kadar işletme performansı",
        paragraphs: [
          "Showroom zeminleri gün boyunca yoğun yaya trafiğine, hareketli sergileme elemanlarına ve sık temizlik döngülerine maruz kalır. Kasa bankoları, teşhir masaları ve raf yüzeyleri ise sürekli temas, ürün taşıma ve lokal darbe riskiyle çalışır. Bu nedenle yüzey kararı yalnız numunenin görünümüne göre verilmemelidir.",
          "Porselen; seçilen ürünün teknik sınıfına bağlı olarak aşınma, leke, nem ve temizlik kimyasallarına karşı güçlü bir çözüm sunabilir. Nihai performansı ise plakanın teknik föyü, yüzey bitişi, altlık, derz, kenar geometrisi ve montaj kalitesi birlikte belirler. Giriş alanı, ıslak bölge veya yüksek trafik hattı gibi farklı kullanım zonları ayrı ayrı değerlendirilmelidir.",
        ],
      },
      {
        heading: "Tek malzeme dili: zemin, duvar ve teşhir mobilyası",
        paragraphs: [
          "Aynı desen ailesinin iç mekân zemininde, duvar yüzeyinde, kasa bankosunda, teşhir tablasında ve mobilya panelinde devam etmesi mağazayı görsel olarak toparlar. Malzeme tekrarından doğan bütünlük, çok sayıda ürünün sergilendiği alanlarda arka planı sakinleştirir ve ziyaretçinin odağını koleksiyonda tutar.",
          "Bütünlük, her yüzeyin aynı kalınlıkta veya aynı taşıyıcıyla üretilmesi anlamına gelmez. Zemin, duvar ve mobilya farklı çalışma koşullarına sahiptir. Plaka kalınlığı, alt yapı, kenar, bağlantı ve montaj detayı kullanım yerine göre ayrı çözülür; desen yönü ve renk dili ise ortak bir tasarım planında birleştirilir.",
        ],
        bullets: [
          "İç mekân zeminleri ve duvar kaplamaları",
          "Kasa, danışma ve karşılama bankoları",
          "Teşhir masaları, vitrin tabanları ve ürün podyumları",
          "Raf, konsol ve sabit mobilya yüzeyleri",
          "Mağaza girişi iç yüzeyleri ve vitrin arka planları",
        ],
      },
      {
        heading: "Işık, yüzey bitişi ve ürün algısı",
        paragraphs: [
          "Mağaza aydınlatması yönlü ve katmanlıdır. Spotlar ürün üzerinde kontrast yaratırken geniş yüzeylerde istenmeyen parlama veya yansıma oluşturabilir. Mat ve satine bitişler ışığı daha kontrollü dağıtabilir; parlak yüzeyler ise doğru açı ve düşük kamaşma hesabıyla derinlik hissini güçlendirebilir.",
          "Yüzey seçimi yapılırken numunenin yalnız gün ışığında değil, projede kullanılacak renk sıcaklığı ve ışık açısı altında görülmesi gerekir. Özellikle koyu, metalik veya belirgin damarlı desenlerde mock-up; ışık lekelerini, birleşim çizgilerini ve ürünle yüzey arasındaki kontrastı daha üretim başlamadan gösterir.",
        ],
        image: {
          src: "/images/armani-casa-magaza-malzemesi-isik.webp",
          alt: "Armani/Casa iç mekânında bronz tonlu kavisli duvar panelleri, parlak zemin ve yönlü aydınlatma",
          caption: "Armani/Casa iç mekânından ışık ve yüzey ilişkisi referansı; yansıma, bitiş ve akslar birlikte tasarlanıyor.",
        },
      },
      {
        heading: "Mobilya ölçeğinde porselen: ince görünüm, doğru taşıyıcı",
        paragraphs: [
          "Teşhir masası, satış bankosu veya özel konsolda porselen; doğal taş karakterini daha ince bir kesitle mobilyaya taşıyabilir. Ancak ince görünüm, taşıyıcı sistem ihtiyacını ortadan kaldırmaz. Cam laminasyonu, uygun altlık veya metal konstrüksiyon; parçanın ölçüsüne, açıklığına, bağlantı noktalarına ve beklenen yüke göre tasarlanmalıdır.",
          "Kenar kalınlığı, dönüşler, kapak açıklıkları, kablo geçişleri ve donanım delikleri üretim dosyasında birlikte çözülmelidir. Böylece yüzey yalnız fotoğrafta etkileyici görünen bir detay olmaktan çıkar; mağazanın günlük kullanımına ve bakım rutinine uyum sağlayan gerçek bir mobilya bileşenine dönüşür.",
        ],
        image: {
          src: "/images/armani-casa-porselen-mobilya-detayi.webp",
          alt: "Armani/Casa çalışma masasında yeşil doğal taş görünümlü tabla ve metal taşıyıcı detay",
          caption: "Armani/Casa mobilya detayından tasarım referansı. İnce yüzey algısı; kenar, taşıyıcı ve bağlantı kararlarıyla birlikte kuruluyor.",
        },
      },
      {
        heading: "Tasarımı üretilebilir ayrıntıya dönüştürmek",
        paragraphs: [
          "Başarılı bir showroom uygulamasında kritik aşama, mimari fikrin üretilebilir parçalara dönüştürülmesidir. Zenith Porcelain; Leica iCON iCS50 ile 3D dijital saha ölçümü, üretim öncesi teknik çizim, GMM İtalyan beş eksen CNC ve su jeti işleme altyapısını aynı süreçte birleştirir.",
          "Damar yönü, parça yerleşimi, köşe dönüşleri, gömme detaylar, priz ve kablo geçişleri ile mobilya bağlantıları üretimden önce planlanır. Amaç; parçaları atölyede kontrollü biçimde tamamlamak, montaj süresini öngörülebilir hâle getirmek ve sahada ilave kesim veya müdahale ihtiyacını azaltmaktır.",
          "Zenith Porcelain bağımsız bir uygulamacı üreticidir. Mimarın veya marka ekibinin seçtiği uygun porselen plakayı proje koşullarına göre değerlendirir; ölçüm, ebatlama, işleme, kaplama ve montaj adımlarını teknik bir bütün olarak yönetir.",
        ],
      },
      {
        heading: "Hangi showroom ve mağaza türlerinde değer üretir?",
        paragraphs: [
          "Porselenin sunduğu ölçek, bakım kolaylığı ve farklı yüzeylerde devam edebilme imkânı; güçlü bir malzeme kimliği ile yoğun kullanım performansının aynı anda beklendiği projelerde öne çıkar.",
        ],
        bullets: [
          "Mobilya, mutfak ve banyo markalarının showroomları",
          "Otomotiv ve teknoloji satış noktaları",
          "Mücevher, saat ve moda butikleri",
          "Seramik, armatür ve yapı malzemesi teşhir alanları",
          "Otel, restoran ve kafe markalarının deneyim alanları",
          "Mimari ürün ve proje sunum merkezleri",
        ],
      },
      {
        heading: "Proje briefinde önce hangi kararlar netleşmeli?",
        paragraphs: [
          "Sağlıklı teklif ve üretim planı için yalnız toplam metraj yeterli değildir. Mekân planı, kullanım yoğunluğu, seçilen plaka, yüzey bitişi, mobilya çizimleri, ışık planı, montaj takvimi ve saha erişimi birlikte paylaşılmalıdır. Numune ve mock-up gerektiren kritik bölgeler de brief aşamasında belirlenmelidir.",
          "Plan, görünüş, DWG, DXF veya PDF dosyalarınızı gönderdiğinizde teknik ekip; plaka yerleşimi, damar yönü, kesim, taşıyıcı, kenar ve montaj kapsamını proje özelinde değerlendirebilir. Böylece teklif, yalnız malzeme miktarını değil gerçek üretim ve uygulama kapsamını gösterir.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Mimari yüzeyler ve özel projeler çözümünü inceleyin", url: "/cozumler/mimari-ve-ozel-projeler" },
      { label: "3 mm porselen mobilya kaplama olanaklarını görün", url: "/cozumler/3-mm-porselen-mobilya-kaplama" },
      { label: "CNC, su jeti ve fason üretim kapasitemizi inceleyin", url: "/cozumler/cnc-su-jeti-fason-uretim" },
      { label: "Üretim teknolojilerimizi keşfedin", url: "/uretim-teknolojileri" },
    ],
    faqs: [
      { question: "Porselen showroom zemininde kullanılabilir mi?", answer: "Evet; ancak seçilen ürünün zemin kullanım sınıfı, kayma direnci, aşınma performansı, alt yapı ve derz sistemi proje koşullarına uygun olmalıdır. Nihai karar üreticinin güncel teknik föyü üzerinden verilmelidir." },
      { question: "Aynı porselen deseni zeminden mobilyaya devam ettirilebilir mi?", answer: "Uygun koleksiyon, ebat ve üretim planıyla görsel devamlılık kurulabilir. Zemin, duvar ve mobilyanın taşıyıcı ve kalınlık detayları farklı çözülür; damar yönü ortak yerleşim planında eşleştirilir." },
      { question: "Porselen kasa ve teşhir bankoları için uygun mudur?", answer: "Uygun taşıyıcı, kenar ve bağlantı tasarımıyla kasa, danışma bankosu, teşhir tablası ve vitrin tabanı gibi iç mekân mobilyalarında kullanılabilir. Darbe riski taşıyan kenarlar kullanım senaryosuna göre detaylandırılmalıdır." },
      { question: "Mağaza aydınlatmasında mat mı parlak mı seçilmeli?", answer: "Tek bir doğru yoktur. Mat ve satine bitişler parlamayı kontrol etmeye yardımcı olabilir; parlak yüzeyler derinlik ve yansıma oluşturur. Numune, gerçek ışık açısı ve renk sıcaklığı altında değerlendirilmelidir." },
      { question: "Zenith Porcelain mimarın seçtiği farklı markaları işleyebilir mi?", answer: "Zenith Porcelain bağımsız uygulamacı üretici olarak farklı porselen markalarıyla çalışır. Seçilen plakanın ölçüsü, kalınlığı ve teknik özellikleri proje detayına uygunluk açısından üretim öncesinde kontrol edilir." },
    ],
  },
];

export function knowledgeArticleBySlug(slug: string) {
  return knowledgeArticles.find((article) => article.slug === slug);
}
