/**
 * Surface archive: manufacturer links and listed options may have changed.
 * Current field-level checks are tracked in app/lib/surface-evidence.json.
 * HTTP availability alone does not verify a model or its technical options.
 */
const surface = (name, finish, thickness, texture, detailUrl, pattern = "stone") => ({
  name, finish, thickness, texture, detailUrl, pattern,
});

const official = {
  dekton: (slug) => "https://www.cosentino.com/colors/dekton/" + slug + "/",
  anatolia: (slug) => "https://www.anatolia.com/tr/collections/majesto/" + slug,
  florim: (slug) => "https://www.florim.com/en/products/all-collections/marble/" + slug,
  belenco: (id) => "https://www.belenco.com/tr/color/list#" + id,
  laminam: (slug) => "https://www.laminam.com/en/products/" + slug + "/",
};

export const brandProfiles = {
  Dekton: {
    category: "Ultrakompakt yüzey",
    manufacturer: "Cosentino",
    description: "Mutfak, banyo, mobilya ve mimari uygulamalarda kullanılan; güçlü teknik performansı ve geniş desen diliyle öne çıkan ultrakompakt yüzey markasıdır.",
  },
  Anatolia: {
    category: "Colorsync porselen",
    manufacturer: "Anatolia",
    description: "Majesto koleksiyonunda doğal taş karakterini büyük ebatlı porselen plakalarla yorumlar; yüzeyden gövdeye görsel bütünlük sağlayan Colorsync yaklaşımıyla öne çıkar.",
  },
  Florim: {
    category: "İtalyan porselen plaka",
    manufacturer: "Florim Ceramiche",
    description: "Büyük ebatlı porselen plakaları sürekli yüzey, mobilya ve tezgâh uygulamalarına taşıyan; İtalyan tasarımını teknik performansla birleştiren üreticidir.",
  },
  TOne: {
    category: "Porselen tezgâh yüzeyi",
    manufacturer: "Kaleseramik",
    description: "Kaleseramik'in büyük ebatlı porselen plaka çözümüdür; farklı kalınlık, yüzey ve desen seçenekleriyle mutfak tezgâhı ve mimari kullanım için geliştirilmiştir.",
  },
  Belenco: {
    category: "Kuvars yüzey",
    manufacturer: "Belenco",
    description: "Yüksek oranda kuvars minerali içeren, gözeneksiz yapısı ve düşük bakım ihtiyacıyla mutfak ve banyo tezgâhlarında tercih edilen mühendislik yüzeyidir.",
  },
  Laminam: {
    category: "İnce seramik yüzey",
    manufacturer: "Laminam",
    description: "Büyük ebat ve ince kesitli seramik plakaları dış mimari, iç mekân, mobilya ve tezgâh uygulamalarına taşıyan İtalyan yüzey markasıdır.",
  },
};

export const collections = [
  {
    id: "dekton",
    name: "Dekton",
    manufacturer: "Cosentino",
    source: "https://www.cosentino.com/colors/dekton/",
    surfaces: [
      surface("Laurent", "Velvet", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/laurent.jpg", official.dekton("laurent"), "marble"),
      surface("Rem", "Velvet", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/rem.jpg", official.dekton("rem"), "marble"),
      surface("Nara", "Matte", "8 · 12 · 20 mm", "/images/surfaces/dekton/nara.jpg", official.dekton("nara")),
      surface("Ava", "Matte", "8 · 12 · 20 mm", "/images/surfaces/dekton/ava.jpg", official.dekton("ava")),
      surface("Trevi", "Matte", "8 · 12 · 20 mm", "/images/surfaces/dekton/trevi.jpg", official.dekton("trevi")),
      surface("Sabbia", "Matte", "8 · 12 · 20 mm", "/images/surfaces/dekton/sabbia.jpg", official.dekton("sabbia"), "travertine"),
      surface("Neural", "Velvet", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/neural.jpg", official.dekton("neural"), "marble"),
      surface("Awake", "XGloss", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/awake.jpg", official.dekton("awake"), "marble"),
      surface("Somnia", "Velvet", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/somnia.jpg", official.dekton("somnia"), "marble"),
      surface("Trance", "Velvet", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/trance.jpg", official.dekton("trance"), "marble"),
      surface("Lucid", "XGloss", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/lucid.jpg", official.dekton("lucid"), "marble"),
      surface("Morpheus", "Velvet", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/morpheus.jpg", official.dekton("morpheus"), "marble"),
      surface("Bromo", "Matte", "8 · 12 · 20 mm", "/images/surfaces/dekton/bromo.jpg", "https://www.cosentino.com/pt-pt/cores/dekton/bromo/"),
      surface("Aeris", "Matte / Grip+", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/aeris.jpg", official.dekton("aeris"), "concrete"),
      surface("Laos", "Matte", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/laos.jpg", official.dekton("laos"), "concrete"),
      surface("Kreta", "Matte", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/kreta.jpg", official.dekton("kreta"), "concrete"),
      surface("Helena", "XGloss", "4 · 8 · 12 · 20 mm", "/images/surfaces/dekton/helena.jpg", official.dekton("helena"), "marble"),
    ],
  },
  {
    id: "anatolia",
    name: "Anatolia",
    manufacturer: "Anatolia",
    source: "https://www.anatolia.com/tr/collections/majesto",
    surfaces: [
      surface("Ariel Bianco", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-ariel-bianco.webp", official.anatolia("ariel-bianco"), "marble"),
      surface("Calacatta Borghini", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-calacatta-borghini.webp", official.anatolia("calacatta-borghini"), "marble"),
      surface("Calacatta Oro", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-calacatta-oro.webp", official.anatolia("calacatta-oro"), "marble"),
      surface("Bianco Gioia", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-bianco-gioia.webp", official.anatolia("bianco-gioia"), "marble"),
      surface("Statuario", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-statuario.webp", official.anatolia("statuario"), "marble"),
      surface("Calacatta Corchia", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-calacatta-corchia.webp", official.anatolia("calacatta-corchia"), "marble"),
      surface("Bianco Stratura", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-bianco-stratura.webp", official.anatolia("bianco-stratura"), "marble"),
      surface("Calacatta Cremo", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-calacatta-cremo.webp", official.anatolia("calacatta-cremo"), "marble"),
      surface("Crystal Bianco", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-crystal-bianco.webp", official.anatolia("crystal-bianco")),
      surface("Arabescato Corchia", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-arabescato-corchia.webp", official.anatolia("arabescato-corchia"), "marble"),
      surface("Gemma Bronze", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-gemma-bronze.webp", official.anatolia("gemma-bronze"), "marble"),
      surface("Taj Mahal", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-taj-mahal.webp", official.anatolia("taj-mahal"), "marble"),
      surface("French Vanilla", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-french-vanilla.webp", official.anatolia("french-vanilla"), "marble"),
      surface("Travertino Classico", "Honed", "6 mm", "/images/surfaces/anatolia/anatolia-travertino-classico.webp", official.anatolia("travertino-classico"), "travertine"),
      surface("Foresta", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-foresta.webp", official.anatolia("foresta"), "marble"),
      surface("Macchia Vecchia", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-macchia-vecchia.webp", official.anatolia("macchia-vecchia"), "marble"),
      surface("Travertino Titanium", "Honed", "6 mm", "/images/surfaces/anatolia/anatolia-travertino-titanium.webp", official.anatolia("travertino-titanium"), "travertine"),
      surface("Atlantic Ocean", "Honed", "6 mm", "/images/surfaces/anatolia/anatolia-atlantic-ocean.webp", official.anatolia("atlantic-ocean")),
      surface("Ceppo di Gré", "Honed", "6 mm", "/images/surfaces/anatolia/anatolia-ceppo-di-gre.webp", official.anatolia("ceppo-di-gre")),
      surface("Pietra Imperiale", "Polished / Honed", "6 mm", "/images/surfaces/anatolia/anatolia-pietra-imperiale.webp", official.anatolia("pietra-imperiale"), "marble"),
    ],
  },
  {
    id: "florim",
    name: "Florim",
    manufacturer: "Florim Ceramiche",
    source: "https://www.florim.com/en/products/all-collections",
    surfaces: [
      surface("Bianco Lasa", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/bianco-lasa.jpg", official.florim("bianco-lasa"), "marble"),
      surface("Marble Breach A", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-breach-a.jpg", official.florim("marble-breach-a"), "marble"),
      surface("Marble Calacatta A", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-calacatta-a.jpg", official.florim("marble-calacatta-a"), "marble"),
      surface("Marble Calacatta Gold A", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-calacatta-gold-a.jpg", official.florim("marble-calacatta-gold-a"), "marble"),
      surface("Marble Calacatta Gold B", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-calacatta-gold-b.jpg", official.florim("marble-calacatta-gold-b"), "marble"),
      surface("Apuano Oro", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/apuano-oro.jpg", official.florim("apuano-oro"), "marble"),
      surface("Marble Statuario A", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-statuario-a.jpg", official.florim("marble-statuario-a"), "marble"),
      surface("Marble Statuario B", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-statuario-b.jpg", official.florim("marble-statuario-b"), "marble"),
      surface("Eternal Gold A", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/eternal-gold-a.jpg", official.florim("eternal-gold-a"), "marble"),
      surface("Eternal Gold B", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/eternal-gold-b.jpg", official.florim("eternal-gold-b"), "marble"),
      surface("Marble Mahal", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-mahal.jpg", official.florim("marble-mahal"), "marble"),
      surface("Yamuna", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/yamuna.jpg", official.florim("yamuna"), "marble"),
      surface("Marble Yamuna Opal", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-yamuna-opal.jpg", official.florim("marble-yamuna-opal"), "marble"),
      surface("Marble Capraia", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-capraia.jpg", official.florim("marble-capraia"), "marble"),
      surface("Tundra", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/tundra.jpg", official.florim("tundra")),
      surface("Tundra A", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/tundra-a.jpg", official.florim("tundra-a")),
      surface("Tundra B", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/tundra-b.jpg", official.florim("tundra-b")),
      surface("Marble Sequoia", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marble-sequoia.jpg", official.florim("marble-sequoia"), "marble"),
      surface("Marfil", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/marfil.jpg", official.florim("marfil"), "marble"),
      surface("Bronze Fantasy", "Matte / Glossy", "6 · 12 · 20 mm", "/images/surfaces/florim/bronze-fantasy.jpg", official.florim("bronze-fantasy"), "marble"),
    ],
  },
  {
    id: "t-one",
    name: "TOne",
    manufacturer: "Kale",
    source: "https://www.kale.com.tr/markalar/t-one",
    surfaces: [
      surface("Alaska White", "Glossy", "6 · 12 mm", "/images/surfaces/kale/kale-alaska-white.webp", "https://www.kale.com.tr/alaska-white-parlak-kalesinterflex-porselen-plaka-160x320-310101109146", "marble"),
      surface("Arabescato Oro", "Polished", "6 · 12 mm", "/images/surfaces/kale/kale-arabescato-oro.webp", "https://www.kale.com.tr/arabescato-oro-parlak-kalesinterflex-porselen-plaka-160x320-310101110868", "marble"),
      surface("Arche", "Matte", "3 · 5 mm", "/images/surfaces/kale/kale-arche.webp", "https://www.kale.com.tr/arche-mat-beyaz-kalesinterflex-porselen-plaka-100x300-310101108493"),
      surface("Jasmine", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-jasmine.webp", "https://www.kale.com.tr/jasmine-mat-kalesinterflex-porselen-plaka-160x320-310101109575"),
      surface("Moondust", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-moondust.webp", "https://www.kale.com.tr/moondust-mat-kalesinterflex-porselen-plaka-160x320-310101109365", "concrete"),
      surface("Blue Blossoms", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-blue-blossoms.webp", "https://www.kale.com.tr/blue-blossoms-mat-kalesinterflex-porselen-plaka-160x320-310101109355", "marble"),
      surface("Artwall Lace", "Matte", "3 mm", "/images/surfaces/kale/kale-lace.webp", "https://www.kale.com.tr/artwall-lace-mat-sinterflex-porselen-plaka-80x320-310101109241"),
      surface("Black Swan", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-black-swan.webp", "https://www.kale.com.tr/black-swan-mat-kalesinterflex-porselen-plaka-160x320-310101111592", "marble"),
      surface("Borgogna Stone Natural", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-borgogna-stone-natural.webp", "https://www.kale.com.tr/borgogna-stone-natural-mat-porselen-plaka-160x320-310101111453"),
      surface("Borgogna Stone Bone", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-borgogna-stone.webp", "https://www.kale.com.tr/borgogna-stone-mat-kemik-porselen-plaka-162x323-310101114094"),
      surface("Bronze Line", "Glossy", "6 · 12 mm", "/images/surfaces/kale/kale-bronze-line.webp", "https://www.kale.com.tr/bronze-line-parlak-kalesinterflex-porselen-plaka-162x323-310101108992", "metal"),
      surface("C-Stone Anthracite", "Matte", "3 · 5 mm", "/images/surfaces/kale/kale-c-stone.webp", "https://www.kale.com.tr/c-stone-mat-antrasit-porselen-plaka-60x360-310101105312", "concrete"),
      surface("Calacatta Caldia", "Matte", "3 · 5 · 6 · 12 mm", "/images/surfaces/kale/kale-calacatta-caldia.webp", "https://www.kale.com.tr/calacatta-caldia-mat-kalesinterflex-porselen-plaka-160x320-310101108715", "marble"),
      surface("Calacatta Capraia", "Polished", "6 · 12 mm", "/images/surfaces/kale/kale-calacatta-capraia.webp", "https://www.kale.com.tr/calacatta-capraia-parlak-kalesinterflex-porselen-plaka-160x320-310101110829", "marble"),
      surface("Calacatta Extra Vein", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-calacatta-extra-vein.webp", "https://www.kale.com.tr/calacatta-extra-vein-mat-kalesinterflex-porselen-plaka-162x323-310101110575", "marble"),
      surface("Calacatta Gold", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-calacatta-gold.webp", "https://www.kale.com.tr/calacatta-gold-mat-kalesinterflex-porselen-plaka-160x320-310101109056", "marble"),
      surface("Calacatta Macchia", "Glossy", "6 · 12 mm", "/images/surfaces/kale/kale-calacatta-macchia.webp", "https://www.kale.com.tr/calacatta-macchia-parlak-kalesinterflex-porselen-plaka-160x320-310101109076", "marble"),
      surface("Calacatta Oro Vein", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-calacatta-oro-vein.webp", "https://www.kale.com.tr/calacatta-oro-vein-mat-kalesinterflex-porselen-plaka-162x323-310101110560", "marble"),
      surface("Calacatta Unique", "Polished", "6 · 12 mm", "/images/surfaces/kale/kale-calacatta-unique.webp", "https://www.kale.com.tr/calacatta-unique-parlak-kalesinterflex-porselen-plaka-160x320-310101110205", "marble"),
      surface("Calcario Light", "Matte", "6 · 12 mm", "/images/surfaces/kale/kale-calcario-light.webp", "https://www.kale.com.tr/calcario-light-mat-kalesinterflex-porselen-plaka-162x323-310101109567"),
    ],
  },
  {
    id: "belenco",
    name: "Belenco",
    manufacturer: "Belenco",
    source: "https://www.belenco.com/tr/color/collection",
    surfaces: [
      surface("Iceberg", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/iceberg.jpg", official.belenco("1685")),
      surface("Kashmera White", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/kashmera-white.jpg", official.belenco("1683")),
      surface("Perla", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/perla.jpg", official.belenco("1669")),
      surface("Carola", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/carola.jpg", official.belenco("1628")),
      surface("Babilon", "Polished / Seta", "15 · 20 · 30 mm", "/images/surfaces/belenco/babilon.jpg", official.belenco("1753")),
      surface("Ashen", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/ashen.jpg", official.belenco("1719")),
      surface("Forza Fume", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/forza-fume.jpg", official.belenco("1687")),
      surface("Aizano", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/aizano.jpg", official.belenco("1647")),
      surface("Metropol Grey", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/metropol-grey.jpg", official.belenco("1618")),
      surface("Montana", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/montana.jpg", official.belenco("1615")),
      surface("Spa Black", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/spa-black.jpg", official.belenco("1605")),
      surface("Alinda", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/alinda.jpg", official.belenco("1723")),
      surface("Anemon", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/anemon.jpg", official.belenco("1720")),
      surface("Fairy White", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/fairy-white.jpg", official.belenco("1688")),
      surface("Boletus", "Polished / Seta", "15 · 20 · 30 mm", "/images/surfaces/belenco/boletus.jpg", official.belenco("1638")),
      surface("Polaris", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/polaris.jpg", official.belenco("1610")),
      surface("Calacatta Paletino", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/calacatta-paletino.jpg", official.belenco("1708"), "marble"),
      surface("Calacatta Veneto", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/calacatta-veneto.jpg", official.belenco("1705"), "marble"),
      surface("Marquina Tierra", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/marquina-tierra.jpg", official.belenco("1680"), "marble"),
      surface("Statuario Crux", "Polished", "15 · 20 · 30 mm", "/images/surfaces/belenco/statuario-crux.jpg", official.belenco("1602"), "marble"),
    ],
  },
  {
    id: "laminam",
    name: "Laminam",
    manufacturer: "Laminam",
    source: "https://www.laminam.com/en/products/",
    surfaces: [
      surface("Calacatta Oro Venato", "Natural / Polished", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-calacatta-oro.jpg", official.laminam("i-naturali-calacatta-oro-venato"), "marble"),
      surface("Taj Mahal", "Natural", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-taj-mahal.webp", official.laminam("taj-mahal"), "marble"),
      surface("Calacatta Michelangelo", "Natural / Polished", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-i-naturali-calacatta-michelangelo.webp", official.laminam("i-naturali-calacatta-michelangelo"), "marble"),
      surface("Invisible White", "Natural", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-i-naturali-invisible-white.webp", official.laminam("i-naturali-invisible-white"), "marble"),
      surface("Bianco Statuario Venato", "Natural / Polished", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-bianco-statuario-venato.webp", official.laminam("bianco-statuario-venato"), "marble"),
      surface("Calacatta Viola", "Natural / Polished", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-i-naturali-calacatta-viola.webp", official.laminam("i-naturali-calacatta-viola"), "marble"),
      surface("Noir Désir", "Natural / Polished", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-noir-desir-book-match.webp", official.laminam("noir-desir-book-match"), "marble"),
      surface("Cristallo Macchia Vecchia", "Natural", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-cristallo-macchia-vecchia-book-match.webp", official.laminam("cristallo-macchia-vecchia-book-match"), "marble"),
      surface("Bianco Lasa", "Natural", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-bianco-lasa.webp", official.laminam("bianco-lasa"), "marble"),
      surface("Verde Alpi", "Bush-hammered", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-i-naturali-verde-alpi-book-match.webp", official.laminam("i-naturali-verde-alpi-book-match"), "marble"),
      surface("Travertino Navona", "Bush-hammered", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-i-naturali-travertino-navona.webp", official.laminam("i-naturali-travertino-navona"), "travertine"),
      surface("Hado Travertino Beige", "Rain", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-hado-travertino-beige.webp", official.laminam("hado-travertino-beige"), "travertine"),
      surface("Pietra di Savoia Avorio", "Bush-hammered", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-i-naturali-pietra-di-savoia-avorio.webp", official.laminam("i-naturali-pietra-di-savoia-avorio")),
      surface("Pietra di Savoia Perla", "Bush-hammered", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-i-naturali-pietra-di-savoia-perla.webp", official.laminam("i-naturali-pietra-di-savoia-perla")),
      surface("Fokos Sale", "Textured", "3+ · 5+ · 12+ mm", "/images/surfaces/laminam-fokos-sale.webp", official.laminam("fokos-sale")),
      surface("Fokos Talco", "Textured", "3+ · 5+ · 12+ mm", "/images/surfaces/laminam-fokos-talco.webp", official.laminam("fokos-talco")),
      surface("Ossido Verderame", "Textured", "3+ · 5+ mm", "/images/surfaces/laminam-ossido-verderame.webp", official.laminam("ossido-verderame"), "metal"),
      surface("Ardesia Bianco", "Chiselled", "3+ · 5+ · 12+ mm", "/images/surfaces/laminam-i-naturali-ardesia-bianco.webp", official.laminam("i-naturali-ardesia-bianco")),
      surface("Diamond Cream", "Natural", "3+ · 5+ · 12+ · 20+ mm", "/images/surfaces/laminam-i-naturali-diamond-cream.webp", official.laminam("i-naturali-diamond-cream")),
      surface("Fusion White", "Natural", "3+ · 5+ · 12+ mm", "/images/surfaces/laminam-i-naturali-fusion-white.jpg", official.laminam("i-naturali-fusion-white")),
    ],
  },
];

const slugify = (value) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/(^-|-$)/g, "");

const roughnessFor = (finish) => {
  const normalized = finish.toLowerCase();
  if (normalized.includes("polished") || normalized.includes("gloss")) return 0.3;
  if (normalized.includes("textured") || normalized.includes("hammered") || normalized.includes("chiselled")) return 0.76;
  if (normalized.includes("velvet") || normalized.includes("honed")) return 0.48;
  return 0.62;
};

export const materials = collections.flatMap((collection) =>
  collection.surfaces.map((item, surfaceIndex) => ({
    ...item,
    id: collection.id + "-" + slugify(item.name),
    brand: collection.name,
    code: collection.id.slice(0, 3).toUpperCase() + "–" + String(surfaceIndex + 1).padStart(2, "0"),
    source: item.detailUrl,
    roughness: roughnessFor(item.finish),
  })),
);

export const brands = collections
  .filter((collection) => collection.surfaces.length > 0)
  .map((collection) => collection.name);

export default collections;
