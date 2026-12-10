import {handbookResource} from "../handbook-resource";
import company from "../company-data.json";
import type { KnowledgeArticle } from "./article-data";

export const handbookArticle: KnowledgeArticle = {
  slug: "porselen-tezgah-olcu-kroki-montaj-rehberi",
  title: "Porselen Ölçü, Kroki ve Montaj Teknik El Kitabı",
  seoTitle: "Porselen Tezgâh Ölçü ve Montaj Rehberi | PDF İndir",
  description: "Porselen tezgâh ölçüsü, saha krokisi ve montaj kontrolleri için Zenith Porcelain'in 31 sayfalık teknik el kitabını ücretsiz PDF olarak indirin.",
  eyebrow: "İndirilebilir teknik rehber",
  intro: "İyi bir porselen uygulaması, plaka kesilmeden önce başlar. Duvarın açısı, cihazın montaj föyü, birleşimin yeri ve parçanın taşıma güzergâhı aynı çizimde buluşmalıdır. Zenith Porcelain'in porselen tezgâh ölçü ve montaj rehberi, sahadaki bilgiyi üretim ve montaj ekiplerinin okuyabileceği ortak bir teknik dile dönüştürmek için hazırlandı.",
  published: "2026-10-06",
  updated: handbookResource.reviewed,
  keywords: ["porselen tezgâh ölçü ve montaj rehberi", "mutfak tezgâhı ölçüsü nasıl alınır", "porselen tezgâh krokisi", "porselen plaka montajı", "ada tezgâhı ölçülendirme"],
  download: {
    url: handbookResource.pdf,
    filename: handbookResource.filename,
    title: "Ölçü, Kroki ve Montaj Teknik El Kitabı",
    pages: 31,
    bytes: handbookResource.bytes,
    version: handbookResource.edition,
    cover: "/images/porselen-olcu-kroki-montaj-el-kitabi-kapak.png",
  },
  sections: [
    {heading: "İki yıllık garanti kapsamı", paragraphs: [company.warranty.tr, "Bu el kitabı onaylı şirket standardıdır. Rev. 1.1 garanti ve iletişim bilgilerini günceller; onaylı teknik bölümler Rev. 1 olarak korunmuştur."]},
    {
      heading: "Porselen tezgâh ölçü ve montaj rehberi neler içeriyor?",
      paragraphs: ["31 sayfalık el kitabı, büyük ebat porselen yüzeylerde keşiften teslim kontrolüne uzanan iş akışını anlatır. Ölçü hazırlık listelerini, kroki sembollerini ve uygulama detaylarını aynı kaynakta toplar. Altı örnek kroki; L ve U mutfak tezgâhı, ada tezgâhı, şömine, duvar yerleşimi ve denizlik detayları üzerinden anlatımı somutlaştırır."],
      bullets: [
        "Kesin ölçü öncesi saha hazırlığı, ekipman ve keşif envanteri",
        "Gönye ve köşegen kontrolü, ölçülendirme dili ve parça kodları",
        "Evye ve ocak açıklıkları, birleşim yerleri ve kenar profilleri",
        "Ada taşması, destek planı, şelale yan ve damar yönü",
        "Duvar, şömine, denizlik ve mobilya kaplaması için ölçü örnekleri",
        "Montaj sırası, doğru/yanlış saha kararları, hesap örnekleri ve terimler sözlüğü",
      ],
    },
    {
      heading: "Mutfak tezgâhı ölçüsü: yalnızca en ve boy değil",
      paragraphs: [
        "Bir mutfakta aynı duvarın dip ve ön kenar ölçüleri farklı olabilir. Köşenin görünüşte dik olması, imalat için yeterli bilgi değildir. Rehber; duvar profilini, köşe açılarını, derinlikleri, cihaz eksenlerini ve bitmiş zemin kotunu birlikte kaydetmenin mantığını açıklar.",
        "Ön ölçü ile kesin imalat ölçüsü ayrı ele alınır. Dolapların durumu, tesisat konumları ve cihaz montaj föyleri üretim kararının parçasıdır. Kitapçıktaki DALADE kontrolü; davlumbaz, armatür, lavabo/evye, ankastre, doğal gaz ve elektrik başlıklarını tek kontrol düzeninde toplar. Eksik bilgi tahminle tamamlanmaz; krokide teyit bekleyen konu olarak görünür kalır.",
      ],
    },
    {
      heading: "Saha krokisinden üretim çizimine ortak bir dil",
      paragraphs: [
        "İyi bir kroki, ölçüyü alan kişi yanında olmasa da anlaşılabilmelidir. Parça numaraları, birleşim kodları, kenar profilleri, açıklık eksenleri ve damar yönleri bu nedenle birlikte gösterilir. El kitabı, plan ve görünüş çizimlerini hangi bilgilerle tamamlamak gerektiğini örnekler üzerinden anlatır.",
        "Zenith Porcelain'in Leica iCON dijital ölçüm yaklaşımı, elle doğrulama ve onaylı imalat çizimiyle birlikte değerlendirilir. Amaç, sahada alınan bilginin GMM 5 eksen CNC ve su jeti kesim süreçlerine tutarlı biçimde aktarılmasıdır. Yazılı onay ve revizyon kaydı, bu aktarımın izlenebilir olmasını sağlar.",
      ],
    },
    {
      heading: "Porselen plaka montajında ayrıntıları önceden planlamak",
      paragraphs: [
        "Montaj kalitesi yalnızca görünen yüzeye bağlı değildir. Taşıyıcının hazırlanması, parçaların kuru provası, birleşimlerin konumu, çevre derzleri ve bitiş detayları birlikte düşünülmelidir. Kitapçık; tezgâh ve ada uygulamalarını, düşey yüzeylerden ayrı kontrol adımlarıyla ele alır.",
        "Ada tezgâhında taşma ve destek ilişkisi; şelale yanda zemin kotu ve damar devamlılığı; duvarda ise plaka yerleşimi ve açıklıklar öne çıkar. Rehberdeki doğru/yanlış çizimleri, bir saha kararının neden ölçüye ve teknik detaya dayanması gerektiğini görünür kılar.",
      ],
    },
    {
      heading: "Kimler için hazırlandı?",
      paragraphs: ["Bu teknik el kitabı; ölçü alan saha temsilcileri, imalat çizimi hazırlayan teknik ofisler, mimarlar, iç mimarlar, mutfak ve mobilya üreticileri ile profesyonel montaj ekipleri için hazırlanmıştır. Proje sahipleri de ölçü öncesinde hangi hazırlıkların tamamlanması gerektiğini ve ekipten hangi çizimlerin isteneceğini anlamak için yararlanabilir."],
    },
    {
      heading: "Teknik değerleri projenize göre değerlendirin",
      paragraphs: [
        "Kitapçıkta üretici kılavuzlarına dayanan değerler ve Zenith'in saha kontrol yaklaşımı bir arada yer alır. Destek aralığı, taşma, açıklık mesafesi, derz ve yapıştırıcı seçimi bütün porselen ürünler için tek bir kurala indirgenemez. Marka, plaka kalınlığı, uygulama yeri ve taşıyıcı koşulları birlikte değerlendirilmelidir.",
        "Uygulamada ilgili üreticinin güncel teknik kılavuzu, cihaz montaj föyü ve projeye özel teknik onay esas alınmalıdır. Bu PDF, profesyonel keşif veya uygulama projesinin yerine geçmez. Çiziminizi ve kullanım alanınızı Zenith Porcelain teknik ekibiyle paylaşarak projenize uygun ölçü ve üretim sürecini değerlendirebilirsiniz.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Porselen mutfak tezgâhı çözümleri", url: "/cozumler/mutfak-tezgahlari" },
    { label: "Dijital ölçüm ve üretim teknolojileri", url: "/uretim-teknolojileri" },
    { label: "Mimar ve üreticiler için profesyonel çözümler", url: "/profesyoneller" },
  ],
  faqs: [
    { question: "Ölçü, kroki ve montaj el kitabını nasıl indirebilirim?", answer: "Bu sayfadaki PDF'yi indir düğmesiyle 31 sayfalık Türkçe el kitabını ücretsiz indirebilirsiniz. Üyelik veya iletişim formu doldurmanız gerekmez. PDF'yi aç bağlantısıyla belgeyi tarayıcıda da inceleyebilirsiniz." },
    { question: "Rehberde mutfak tezgâhı kroki örnekleri var mı?", answer: "Evet. L ve U mutfak tezgâhları ile ada tezgâhı için örnek krokiler bulunur. Ayrıca şömine, duvar yerleşimi ve denizlik örnekleri; parça kodlarını, eksenleri, kenar notlarını ve kontrol yaklaşımını gösterir." },
    { question: "Tablodaki ölçüler her porselen marka ve kalınlığı için geçerli mi?", answer: "Hayır. Teknik değerler ilgili marka, ürün ve uygulama koşullarıyla birlikte okunmalıdır. Nihai detaylar güncel üretici kılavuzu, cihaz montaj föyleri ve projeye özel teknik değerlendirmeyle doğrulanmalıdır." },
  ],
};
