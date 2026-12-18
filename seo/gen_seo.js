// supabase/functions/erfan-bot/lib/catalog.ts
var m = (slug, fa2, ...aliases) => ({ slug, fa: fa2, aliases });
var BRANDS = [
  { slug: "hyundai", fa: "\u0647\u06CC\u0648\u0646\u062F\u0627\u06CC", aliases: ["\u0647\u06CC\u0648\u0646\u062F\u0627\u06CC", "\u0647\u06CC\u0648\u0646\u062F\u0627", "hyundai"], origin: "import", popular: 100, models: [
    m("sonata", "\u0633\u0648\u0646\u0627\u062A\u0627", "\u0633\u0648\u0646\u0627\u062A\u0627", "sonata"),
    m("elantra", "\u0627\u0644\u0646\u062A\u0631\u0627", "\u0627\u0644\u0646\u062A\u0631\u0627", "elantra"),
    m("tucson", "\u062A\u0648\u0633\u0627\u0646", "\u062A\u0648\u0633\u0627\u0646", "\u062A\u0648\u0633\u0648\u0646", "tucson", "ix35"),
    m("santafe", "\u0633\u0627\u0646\u062A\u0627\u0641\u0647", "\u0633\u0627\u0646\u062A\u0627\u0641\u0647", "\u0633\u0627\u0646\u062A\u0627 \u0641\u0647", "santa fe", "santafe"),
    m("azera", "\u0622\u0632\u0631\u0627", "\u0622\u0632\u0631\u0627", "\u0627\u0632\u0631\u0627", "azera", "\u06AF\u0631\u0646\u062C\u0648\u0631", "grandeur"),
    m("accent", "\u0627\u06A9\u0633\u0646\u062A", "\u0627\u06A9\u0633\u0646\u062A", "accent"),
    m("i30", "i30", "i30"),
    m("creta", "\u06A9\u0631\u062A\u0627", "\u06A9\u0631\u062A\u0627", "creta"),
    m("genesis", "\u062C\u0646\u0633\u06CC\u0633", "\u062C\u0646\u0633\u06CC\u0633", "genesis")
  ] },
  { slug: "kia", fa: "\u06A9\u06CC\u0627", aliases: ["\u06A9\u06CC\u0627", "kia"], origin: "import", popular: 95, models: [
    m("k5", "K5", "k5", "\u06A9\u06275", "\u06A9\u06CC5"),
    m("optima", "\u0627\u067E\u062A\u06CC\u0645\u0627", "\u0627\u067E\u062A\u06CC\u0645\u0627", "optima"),
    m("sportage", "\u0627\u0633\u067E\u0648\u0631\u062A\u06CC\u062C", "\u0627\u0633\u067E\u0648\u0631\u062A\u06CC\u062C", "\u0627\u0633\u067E\u0631\u062A\u06CC\u062C", "sportage"),
    m("cerato", "\u0633\u0631\u0627\u062A\u0648", "\u0633\u0631\u0627\u062A\u0648", "cerato"),
    m("sorento", "\u0633\u0648\u0631\u0646\u062A\u0648", "\u0633\u0648\u0631\u0646\u062A\u0648", "sorento"),
    m("rio", "\u0631\u06CC\u0648", "\u0631\u06CC\u0648", "rio"),
    m("picanto", "\u067E\u06CC\u06A9\u0627\u0646\u062A\u0648", "\u067E\u06CC\u06A9\u0627\u0646\u062A\u0648", "picanto"),
    m("carnival", "\u06A9\u0627\u0631\u0646\u06CC\u0648\u0627\u0644", "\u06A9\u0627\u0631\u0646\u06CC\u0648\u0627\u0644", "carnival"),
    m("seltos", "\u0633\u0644\u062A\u0648\u0633", "\u0633\u0644\u062A\u0648\u0633", "seltos"),
    m("cadenza", "\u06A9\u0627\u062F\u0646\u0632\u0627", "\u06A9\u0627\u062F\u0646\u0632\u0627", "cadenza", "k7")
  ] },
  { slug: "toyota", fa: "\u062A\u0648\u06CC\u0648\u062A\u0627", aliases: ["\u062A\u0648\u06CC\u0648\u062A\u0627", "\u062A\u06CC\u0648\u062A\u0627", "toyota"], origin: "import", popular: 90, models: [
    m("camry", "\u06A9\u0645\u0631\u06CC", "\u06A9\u0645\u0631\u06CC", "camry"),
    m("corolla", "\u06A9\u0631\u0648\u0644\u0627", "\u06A9\u0631\u0648\u0644\u0627", "corolla"),
    m("rav4", "\u0631\u0627\u0648\u0641\u0648\u0631", "\u0631\u0627\u06484", "\u0631\u0627\u0648\u0641\u0648\u0631", "rav4", "rav 4"),
    m("prado", "\u067E\u0631\u0627\u062F\u0648", "\u067E\u0631\u0627\u062F\u0648", "prado"),
    m("landcruiser", "\u0644\u0646\u062F\u06A9\u0631\u0648\u0632\u0631", "\u0644\u0646\u062F\u06A9\u0631\u0648\u0632\u0631", "land cruiser", "landcruiser"),
    m("hilux", "\u0647\u0627\u06CC\u0644\u0648\u06A9\u0633", "\u0647\u0627\u06CC\u0644\u0648\u06A9\u0633", "hilux"),
    m("yaris", "\u06CC\u0627\u0631\u06CC\u0633", "\u06CC\u0627\u0631\u06CC\u0633", "yaris"),
    m("chr", "C-HR", "c-hr", "chr", "\u0633\u06CC \u0627\u0686 \u0627\u0631"),
    m("fortuner", "\u0641\u0648\u0631\u0686\u0648\u0646\u0631", "\u0641\u0648\u0631\u0686\u0648\u0646\u0631", "fortuner"),
    m("aurion", "\u0622\u0631\u06CC\u0648\u0646", "\u0622\u0631\u06CC\u0648\u0646", "aurion"),
    m("fj", "FJ \u06A9\u0631\u0648\u0632\u0631", "fj", "\u0627\u0641 \u062C\u06CC", "fj cruiser", "\u0627\u0641 \u062C\u06CC \u06A9\u0631\u0648\u0632\u0631"),
    m("crown", "\u06A9\u0631\u0627\u0648\u0646", "\u06A9\u0631\u0627\u0648\u0646", "crown")
  ] },
  { slug: "peugeot", fa: "\u067E\u0698\u0648", aliases: ["\u067E\u0698\u0648", "peugeot"], origin: "domestic", popular: 85, models: [
    m("206", "\u06F2\u06F0\u06F6", "206"),
    m("207", "\u06F2\u06F0\u06F7", "207"),
    m("405", "\u06F4\u06F0\u06F5", "405"),
    m("pars", "\u067E\u0627\u0631\u0633", "\u067E\u0627\u0631\u0633", "pars"),
    m("2008", "\u06F2\u06F0\u06F0\u06F8", "2008"),
    m("301", "\u06F3\u06F0\u06F1", "301"),
    m("508", "\u06F5\u06F0\u06F8", "508")
  ] },
  { slug: "ikco", fa: "\u0627\u06CC\u0631\u0627\u0646\u200C\u062E\u0648\u062F\u0631\u0648", aliases: ["\u0627\u06CC\u0631\u0627\u0646 \u062E\u0648\u062F\u0631\u0648", "\u0627\u06CC\u0631\u0627\u0646\u062E\u0648\u062F\u0631\u0648", "ikco"], origin: "domestic", popular: 80, models: [
    m("samand", "\u0633\u0645\u0646\u062F", "\u0633\u0645\u0646\u062F", "samand"),
    m("dena", "\u062F\u0646\u0627", "\u062F\u0646\u0627", "dena"),
    m("runna", "\u0631\u0627\u0646\u0627", "\u0631\u0627\u0646\u0627", "runna"),
    m("soren", "\u0633\u0648\u0631\u0646", "\u0633\u0648\u0631\u0646", "soren"),
    m("tara", "\u062A\u0627\u0631\u0627", "\u062A\u0627\u0631\u0627", "tara"),
    m("peykan", "\u067E\u06CC\u06A9\u0627\u0646", "\u067E\u06CC\u06A9\u0627\u0646", "peykan"),
    m("reera", "\u0631\u06CC\u200C\u0631\u0627", "\u0631\u06CC \u0631\u0627", "\u0631\u06CC\u0631\u0627", "reera"),
    m("haima_ikco", "\u0647\u0627\u06CC\u0645\u0627 (\u0627\u06CC\u0631\u0627\u0646\u200C\u062E\u0648\u062F\u0631\u0648)", "\u0647\u0627\u06CC\u0645\u0627 \u0627\u06CC\u0631\u0627\u0646 \u062E\u0648\u062F\u0631\u0648")
  ] },
  { slug: "saipa", fa: "\u0633\u0627\u06CC\u067E\u0627", aliases: ["\u0633\u0627\u06CC\u067E\u0627", "saipa"], origin: "domestic", popular: 78, models: [
    m("pride", "\u067E\u0631\u0627\u06CC\u062F", "\u067E\u0631\u0627\u06CC\u062F", "pride", "131", "132", "111", "141"),
    m("tiba", "\u062A\u06CC\u0628\u0627", "\u062A\u06CC\u0628\u0627", "tiba"),
    m("saina", "\u0633\u0627\u06CC\u0646\u0627", "\u0633\u0627\u06CC\u0646\u0627", "saina"),
    m("quick", "\u06A9\u0648\u06CC\u06CC\u06A9", "\u06A9\u0648\u06CC\u06CC\u06A9", "\u06A9\u0648\u0626\u06CC\u06A9", "quick"),
    m("shahin", "\u0634\u0627\u0647\u06CC\u0646", "\u0634\u0627\u0647\u06CC\u0646", "shahin"),
    m("atlas", "\u0627\u0637\u0644\u0633", "\u0627\u0637\u0644\u0633", "atlas"),
    m("zamyad", "\u0632\u0627\u0645\u06CC\u0627\u062F", "\u0632\u0627\u0645\u06CC\u0627\u062F", "\u0646\u06CC\u0633\u0627\u0646 \u0622\u0628\u06CC", "\u0648\u0627\u0646\u062A \u0646\u06CC\u0633\u0627\u0646")
  ] },
  { slug: "nissan", fa: "\u0646\u06CC\u0633\u0627\u0646", aliases: ["\u0646\u06CC\u0633\u0627\u0646", "nissan"], origin: "import", popular: 70, models: [
    m("kicks", "\u06A9\u06CC\u06A9\u0633", "\u06A9\u06CC\u06A9\u0633", "kicks"),
    m("sunny", "\u0633\u0627\u0646\u06CC", "\u0633\u0627\u0646\u06CC", "sunny"),
    m("qashqai", "\u0642\u0634\u0642\u0627\u06CC\u06CC", "\u0642\u0634\u0642\u0627\u06CC\u06CC", "qashqai"),
    m("xtrail", "\u0627\u06CC\u06A9\u0633\u200C\u062A\u0631\u06CC\u0644", "\u0627\u06CC\u06A9\u0633 \u062A\u0631\u06CC\u0644", "x-trail", "xtrail"),
    m("maxima", "\u0645\u0627\u06A9\u0633\u06CC\u0645\u0627", "\u0645\u0627\u06A9\u0633\u06CC\u0645\u0627", "maxima"),
    m("patrol", "\u067E\u0627\u062A\u0631\u0648\u0644", "\u067E\u0627\u062A\u0631\u0648\u0644", "patrol"),
    m("juke", "\u062C\u0648\u06A9", "\u062C\u0648\u06A9", "juke"),
    m("altima", "\u0622\u0644\u062A\u06CC\u0645\u0627", "\u0622\u0644\u062A\u06CC\u0645\u0627", "altima")
  ] },
  { slug: "lexus", fa: "\u0644\u06A9\u0633\u0648\u0633", aliases: ["\u0644\u06A9\u0633\u0648\u0633", "lexus"], origin: "import", popular: 60, models: [
    m("es", "ES", "es", "es250", "es300", "es350", "lexus es"),
    m("nx", "NX", "nx", "nx200", "nx200t", "nx300", "lexus nx"),
    m("rx", "RX", "rx", "rx350", "rx450", "lexus rx"),
    m("lx", "LX", "lx", "lx570", "lx600"),
    m("is", "IS", "is250", "is300"),
    m("ux", "UX", "ux", "ux250h"),
    m("gx", "GX", "gx", "gx460")
  ] },
  { slug: "benz", fa: "\u0628\u0646\u0632", aliases: ["\u0628\u0646\u0632", "\u0645\u0631\u0633\u062F\u0633", "\u0645\u0631\u0633\u062F\u0633 \u0628\u0646\u0632", "benz", "mercedes"], origin: "import", popular: 58, models: [
    m("c", "\u06A9\u0644\u0627\u0633 C", "c200", "c250", "c300", "c class", "\u0633\u06CC \u06A9\u0644\u0627\u0633", "\u06A9\u0644\u0627\u0633 c"),
    m("e", "\u06A9\u0644\u0627\u0633 E", "e200", "e250", "e300", "e350", "e class", "\u06A9\u0644\u0627\u0633 e"),
    m("s", "\u06A9\u0644\u0627\u0633 S", "s500", "s450", "s class", "\u06A9\u0644\u0627\u0633 s"),
    m("glc", "GLC", "glc"),
    m("gle", "GLE", "gle"),
    m("cla", "CLA", "cla")
  ] },
  { slug: "bmw", fa: "\u0628\u06CC\u200C\u0627\u0645\u200C\u0648", aliases: ["\u0628\u06CC \u0627\u0645 \u0648", "\u0628\u06CC\u200C\u0627\u0645\u200C\u0648", "bmw", "\u0628 \u0627\u0645 \u0648"], origin: "import", popular: 56, models: [
    m("3", "\u0633\u0631\u06CC \u06F3", "320i", "328i", "330i", "\u0633\u0631\u06CC 3", "series 3"),
    m("5", "\u0633\u0631\u06CC \u06F5", "520i", "528i", "530i", "\u0633\u0631\u06CC 5", "series 5"),
    m("7", "\u0633\u0631\u06CC \u06F7", "730li", "740li", "750li", "\u0633\u0631\u06CC 7", "series 7", "7 series"),
    m("x1", "X1", "x1"),
    m("x3", "X3", "x3"),
    m("x4", "X4", "x4"),
    m("x5", "X5", "x5"),
    m("x6", "X6", "x6"),
    m("x7", "X7", "x7")
  ] },
  { slug: "chevrolet", fa: "\u0634\u0648\u0631\u0648\u0644\u062A", aliases: ["\u0634\u0648\u0631\u0648\u0644\u062A", "\u0634\u0648\u0631\u0644\u062A", "chevrolet"], origin: "import", popular: 50, models: [
    m("cruze", "\u06A9\u0631\u0648\u0632", "\u06A9\u0631\u0648\u0632", "cruze"),
    m("malibu", "\u0645\u0627\u0644\u06CC\u0628\u0648", "\u0645\u0627\u0644\u06CC\u0628\u0648", "malibu"),
    m("spark", "\u0627\u0633\u067E\u0627\u0631\u06A9", "\u0627\u0633\u067E\u0627\u0631\u06A9", "spark"),
    m("captiva", "\u06A9\u0627\u067E\u062A\u06CC\u0648\u0627", "\u06A9\u0627\u067E\u062A\u06CC\u0648\u0627", "captiva")
  ] },
  { slug: "mvm", fa: "\u0627\u0645\u200C\u0648\u06CC\u200C\u0627\u0645", aliases: ["\u0627\u0645 \u0648\u06CC \u0627\u0645", "\u0627\u0645\u200C\u0648\u06CC\u200C\u0627\u0645", "mvm"], origin: "domestic", popular: 48, models: [
    m("x22", "X22", "x22"),
    m("x33", "X33", "x33"),
    m("x55", "X55", "x55"),
    m("315", "\u06F3\u06F1\u06F5", "315"),
    m("110", "\u06F1\u06F1\u06F0", "110"),
    m("530", "\u06F5\u06F3\u06F0", "530")
  ] },
  { slug: "chery", fa: "\u0686\u0631\u06CC", aliases: ["\u0686\u0631\u06CC", "chery"], origin: "import", popular: 46, models: [
    m("tiggo7", "\u062A\u06CC\u06AF\u0648 \u06F7", "\u062A\u06CC\u06AF\u0648 7", "tiggo 7", "tiggo7"),
    m("tiggo8", "\u062A\u06CC\u06AF\u0648 \u06F8", "\u062A\u06CC\u06AF\u0648 8", "tiggo 8", "tiggo8"),
    m("tiggo5", "\u062A\u06CC\u06AF\u0648 \u06F5", "\u062A\u06CC\u06AF\u0648 5", "tiggo 5"),
    m("arrizo5", "\u0622\u0631\u06CC\u0632\u0648 \u06F5", "\u0622\u0631\u06CC\u0632\u0648 5", "arrizo 5", "arrizo5")
  ] },
  { slug: "jac", fa: "\u062C\u06A9", aliases: ["\u062C\u06A9", "jac"], origin: "domestic", popular: 44, models: [
    m("s3", "S3", "jac s3", "\u062C\u06A9 s3"),
    m("s5", "S5", "jac s5", "\u062C\u06A9 s5"),
    m("j4", "J4", "j4"),
    m("j5", "J5", "j5")
  ] },
  { slug: "haima", fa: "\u0647\u0627\u06CC\u0645\u0627", aliases: ["\u0647\u0627\u06CC\u0645\u0627", "haima"], origin: "domestic", popular: 42, models: [
    m("s7", "S7", "\u0647\u0627\u06CC\u0645\u0627 s7", "haima s7"),
    m("s5", "S5", "\u0647\u0627\u06CC\u0645\u0627 s5", "haima s5"),
    m("8s", "8S", "8s")
  ] },
  { slug: "changan", fa: "\u0686\u0627\u0646\u06AF\u0627\u0646", aliases: ["\u0686\u0627\u0646\u06AF\u0627\u0646", "changan"], origin: "import", popular: 40, models: [
    m("cs35", "CS35", "cs35"),
    m("cs55", "CS55", "cs55"),
    m("x5plus", "X5 Plus", "x5 plus", "uni-k"),
    m("eado", "\u0627\u06CC\u062F\u0648", "eado")
  ] },
  { slug: "mazda", fa: "\u0645\u0632\u062F\u0627", aliases: ["\u0645\u0632\u062F\u0627", "mazda"], origin: "import", popular: 36, models: [
    m("3", "\u0645\u0632\u062F\u0627 \u06F3", "\u0645\u0632\u062F\u0627 3", "mazda 3", "mazda3"),
    m("6", "\u0645\u0632\u062F\u0627 \u06F6", "\u0645\u0632\u062F\u0627 6", "mazda 6"),
    m("cx5", "CX-5", "cx5", "cx-5")
  ] },
  { slug: "honda", fa: "\u0647\u0648\u0646\u062F\u0627", aliases: ["\u0647\u0648\u0646\u062F\u0627", "honda"], origin: "import", popular: 34, models: [
    m("civic", "\u0633\u06CC\u0648\u06CC\u06A9", "\u0633\u06CC\u0648\u06CC\u06A9", "civic"),
    m("accord", "\u0622\u06A9\u0648\u0631\u062F", "\u0622\u06A9\u0648\u0631\u062F", "\u0627\u06A9\u0648\u0631\u062F", "accord"),
    m("crv", "CR-V", "cr-v", "crv")
  ] },
  { slug: "mitsubishi", fa: "\u0645\u06CC\u062A\u0633\u0648\u0628\u06CC\u0634\u06CC", aliases: ["\u0645\u06CC\u062A\u0633\u0648\u0628\u06CC\u0634\u06CC", "mitsubishi"], origin: "import", popular: 30, models: [
    m("outlander", "\u0627\u0648\u062A\u0644\u0646\u062F\u0631", "\u0627\u0648\u062A\u0644\u0646\u062F\u0631", "outlander"),
    m("pajero", "\u067E\u0627\u062C\u0631\u0648", "\u067E\u0627\u062C\u0631\u0648", "pajero"),
    m("lancer", "\u0644\u0646\u0633\u0631", "\u0644\u0646\u0633\u0631", "lancer")
  ] },
  { slug: "volkswagen", fa: "\u0641\u0648\u0644\u06A9\u0633", aliases: ["\u0641\u0648\u0644\u06A9\u0633", "\u0641\u0648\u0644\u06A9\u0633 \u0648\u0627\u06AF\u0646", "volkswagen", "vw"], origin: "import", popular: 28, models: [
    m("passat", "\u067E\u0627\u0633\u0627\u062A", "\u067E\u0627\u0633\u0627\u062A", "passat"),
    m("tiguan", "\u062A\u06CC\u06AF\u0648\u0627\u0646", "\u062A\u06CC\u06AF\u0648\u0627\u0646", "tiguan"),
    m("golf", "\u06AF\u0644\u0641", "\u06AF\u0644\u0641", "golf")
  ] },
  { slug: "renault", fa: "\u0631\u0646\u0648", aliases: ["\u0631\u0646\u0648", "renault"], origin: "domestic", popular: 26, models: [
    m("l90", "\u062A\u0646\u062F\u0631 \u06F9\u06F0", "\u062A\u0646\u062F\u0631", "l90", "\u062A\u0646\u062F\u0631 90"),
    m("sandero", "\u0633\u0627\u0646\u062F\u0631\u0648", "\u0633\u0627\u0646\u062F\u0631\u0648", "sandero"),
    m("megane", "\u0645\u06AF\u0627\u0646", "\u0645\u06AF\u0627\u0646", "megane")
  ] },
  { slug: "geely", fa: "\u062C\u06CC\u0644\u06CC", aliases: ["\u062C\u06CC\u0644\u06CC", "geely"], origin: "import", popular: 22, models: [
    m("emgrand", "\u0627\u0645\u06AF\u0631\u0646\u062F", "\u0627\u0645\u06AF\u0631\u0646\u062F", "emgrand"),
    m("coolray", "\u06A9\u0648\u0644\u0631\u06CC", "\u06A9\u0648\u0644\u0631\u06CC", "coolray")
  ] },
  { slug: "porsche", fa: "\u067E\u0648\u0631\u0634\u0647", aliases: ["\u067E\u0648\u0631\u0634\u0647", "porsche"], origin: "import", popular: 20, models: [
    m("cayenne", "\u06A9\u0627\u06CC\u0646", "\u06A9\u0627\u06CC\u0646", "cayenne"),
    m("macan", "\u0645\u0627\u06A9\u0627\u0646", "\u0645\u0627\u06A9\u0627\u0646", "macan"),
    m("panamera", "\u067E\u0627\u0646\u0627\u0645\u0631\u0627", "\u067E\u0627\u0646\u0627\u0645\u0631\u0627", "panamera")
  ] },
  { slug: "audi", fa: "\u0622\u0626\u0648\u062F\u06CC", aliases: ["\u0622\u0626\u0648\u062F\u06CC", "\u0622\u0648\u062F\u06CC", "audi"], origin: "import", popular: 18, models: [
    m("a4", "A4", "a4"),
    m("a6", "A6", "a6"),
    m("q5", "Q5", "q5"),
    m("q7", "Q7", "q7")
  ] },
  { slug: "citroen", fa: "\u0633\u06CC\u062A\u0631\u0648\u0626\u0646", aliases: ["\u0633\u06CC\u062A\u0631\u0648\u0626\u0646", "\u0633\u06CC\u062A\u0631\u0648\u06CC\u0646", "citroen"], origin: "domestic", popular: 15, models: [
    m("xantia", "\u0632\u0627\u0646\u062A\u06CC\u0627", "\u0632\u0627\u0646\u062A\u06CC\u0627", "xantia"),
    m("c5", "C5", "c5")
  ] },
  { slug: "brilliance", fa: "\u0628\u0631\u0644\u06CC\u0627\u0646\u0633", aliases: ["\u0628\u0631\u0644\u06CC\u0627\u0646\u0633", "\u0628\u0631\u06CC\u0644\u06CC\u0627\u0646\u0633", "\u0628\u0644\u0631\u06CC\u0627\u0646\u0633", "brilliance"], origin: "domestic", popular: 14, models: [
    m("h220", "H220", "h220"),
    m("h230", "H230", "h230"),
    m("h320", "H320", "h320"),
    m("h330", "H330", "h330"),
    m("v5", "V5", "v5")
  ] },
  { slug: "kmc", fa: "\u06A9\u06CC\u200C\u0627\u0645\u200C\u0633\u06CC", aliases: ["\u06A9\u06CC \u0627\u0645 \u0633\u06CC", "\u06A9\u06CC\u200C\u0627\u0645\u200C\u0633\u06CC", "kmc"], origin: "domestic", popular: 24, models: [
    m("t8", "T8", "t8"),
    m("j7", "J7", "j7"),
    m("x5", "X5", "kmc x5"),
    m("eagle", "\u0627\u06CC\u06AF\u0644", "\u0627\u06CC\u06AF\u0644", "eagle"),
    m("k7", "K7", "kmc k7")
  ] },
  { slug: "dignity", fa: "\u062F\u06CC\u06AF\u0646\u06CC\u062A\u06CC", aliases: ["\u062F\u06CC\u06AF\u0646\u06CC\u062A\u06CC", "dignity"], origin: "domestic", popular: 12, models: [m("prestige", "\u067E\u0631\u0633\u062A\u06CC\u0698", "\u067E\u0631\u0633\u062A\u06CC\u0698", "prestige")] },
  { slug: "fownix", fa: "\u0641\u0648\u0646\u06CC\u06A9\u0633", aliases: ["\u0641\u0648\u0646\u06CC\u06A9\u0633", "fownix"], origin: "domestic", popular: 20, models: [
    m("tiggo7pro", "\u062A\u06CC\u06AF\u0648 \u06F7 \u067E\u0631\u0648", "\u062A\u06CC\u06AF\u0648 7 \u067E\u0631\u0648", "tiggo 7 pro"),
    m("fx", "FX", "\u0641\u0648\u0646\u06CC\u06A9\u0633 fx"),
    m("arrizo6", "\u0622\u0631\u06CC\u0632\u0648 \u06F6", "\u0622\u0631\u06CC\u0632\u0648 6", "arrizo 6")
  ] },
  { slug: "lifan", fa: "\u0644\u06CC\u0641\u0627\u0646", aliases: ["\u0644\u06CC\u0641\u0627\u0646", "lifan"], origin: "domestic", popular: 10, models: [m("x60", "X60", "x60"), m("620", "\u06F6\u06F2\u06F0", "620"), m("x50", "X50", "x50")] },
  { slug: "mg", fa: "\u0627\u0645\u200C\u062C\u06CC", aliases: ["\u0627\u0645 \u062C\u06CC", "\u0627\u0645\u200C\u062C\u06CC", "mg"], origin: "import", popular: 10, models: [m("mg6", "MG6", "mg6", "\u0627\u0645 \u062C\u06CC 6"), m("zs", "ZS", "zs"), m("gt", "GT", "mg gt")] },
  { slug: "haval", fa: "\u0647\u0627\u0648\u0627\u0644", aliases: ["\u0647\u0627\u0648\u0627\u0644", "haval"], origin: "import", popular: 12, models: [m("h6", "H6", "h6"), m("jolion", "\u062C\u0648\u0644\u06CC\u0648\u0646", "\u062C\u0648\u0644\u06CC\u0648\u0646", "jolion")] },
  { slug: "byd", fa: "\u0628\u06CC\u200C\u0648\u0627\u06CC\u200C\u062F\u06CC", aliases: ["\u0628\u06CC \u0648\u0627\u06CC \u062F\u06CC", "\u0628\u06CC\u200C\u0648\u0627\u06CC\u200C\u062F\u06CC", "byd"], origin: "import", popular: 12, models: [m("song", "\u0633\u0627\u0646\u06AF", "song plus", "\u0633\u0627\u0646\u06AF \u067E\u0644\u0627\u0633"), m("seal", "\u0633\u06CC\u0644", "seal"), m("atto3", "Atto 3", "atto 3", "atto3")] },
  { slug: "landrover", fa: "\u0644\u0646\u062F\u0631\u0648\u0631", aliases: ["\u0644\u0646\u062F\u0631\u0648\u0631", "land rover", "\u0631\u0646\u062C \u0631\u0648\u0648\u0631", "range rover"], origin: "import", popular: 14, models: [
    m("rangerover", "\u0631\u0646\u062C\u200C\u0631\u0648\u0648\u0631", "\u0631\u0646\u062C \u0631\u0648\u0648\u0631", "range rover"),
    m("velar", "\u0648\u0644\u0627\u0631", "\u0648\u0644\u0627\u0631", "velar"),
    m("evoque", "\u0627\u06CC\u0648\u0648\u06A9", "\u0627\u06CC\u0648\u0648\u06A9", "evoque"),
    m("discovery", "\u062F\u06CC\u0633\u06A9\u0627\u0648\u0631\u06CC", "\u062F\u06CC\u0633\u06A9\u0627\u0648\u0631\u06CC", "discovery")
  ] },
  { slug: "suzuki", fa: "\u0633\u0648\u0632\u0648\u06A9\u06CC", aliases: ["\u0633\u0648\u0632\u0648\u06A9\u06CC", "suzuki"], origin: "import", popular: 12, models: [m("vitara", "\u0648\u06CC\u062A\u0627\u0631\u0627", "\u0648\u06CC\u062A\u0627\u0631\u0627", "\u06AF\u0631\u0646\u062F \u0648\u06CC\u062A\u0627\u0631\u0627", "vitara"), m("swift", "\u0633\u0648\u0626\u06CC\u0641\u062A", "\u0633\u0648\u0626\u06CC\u0641\u062A", "swift")] },
  { slug: "jetour", fa: "\u062C\u062A\u0648\u0631", aliases: ["\u062C\u062A\u0648\u0631", "jetour"], origin: "import", popular: 12, models: [m("x70", "X70", "x70"), m("dashing", "\u062F\u0634\u06CC\u0646\u06AF", "\u062F\u0634\u06CC\u0646\u06AF", "dashing")] },
  { slug: "ford", fa: "\u0641\u0648\u0631\u062F", aliases: ["\u0641\u0648\u0631\u062F", "ford"], origin: "import", popular: 16, models: [
    m("mustang", "\u0645\u0648\u0633\u062A\u0627\u0646\u06AF", "\u0645\u0648\u0633\u062A\u0627\u0646\u06AF", "mustang"),
    m("explorer", "\u0627\u06A9\u0633\u067E\u0644\u0648\u0631\u0631", "explorer")
  ] }
];
function brandBySlug(slug) {
  return BRANDS.find((b) => b.slug === slug);
}
function modelDef(brand, model) {
  return brandBySlug(brand)?.models.find((x) => x.slug === model);
}
function brandFa(slug) {
  return brandBySlug(slug)?.fa ?? (slug || "");
}
function modelFa(brand, model) {
  return modelDef(brand, model)?.fa ?? (model || "");
}
function isDomestic(brand) {
  return brandBySlug(brand)?.origin === "domestic";
}

// supabase/functions/erfan-bot/lib/parse.ts
var NUM = String.raw`\d+(?:[.,/]\d+)*`;
var RE_BILLION = new RegExp(`(${NUM})\\s*\u0645\u06CC\u0644\u06CC\u0627\u0631\u062F(?:\\s*\u0648\\s*(${NUM})\\s*(?:\u0645\u06CC\u0644\u06CC\u0648\u0646|\u0645\\b))?`);
var RE_MILLION = new RegExp(`(${NUM})\\s*(?:\u0645\u06CC\u0644\u06CC\u0648\u0646|\u0645\u0644\u06CC\u0648\u0646)`);
var RE_AED = new RegExp(`(?:aed|\u062F\u0631\u0647\u0645)\\s*[:\uFF1A]?\\s*(${NUM})|(${NUM})\\s*(?:aed|\u062F\u0631\u0647\u0645)`);
var RE_USD = new RegExp(`(?:\\$|usd|\u062F\u0644\u0627\u0631)\\s*[:\uFF1A]?\\s*(${NUM})|(${NUM})\\s*(?:\\$|usd|\u062F\u0644\u0627\u0631)`);
var RE_QEIMAT = new RegExp(`\u0642\u06CC\u0645\u062A[^\\d\\n]{0,15}(${NUM})(?!\\s*(?:\u06A9\u06CC\u0644\u0648\u0645\u062A\u0631|km))`);
var CITY_FA = {
  rasht: "\u0631\u0634\u062A",
  anzali: "\u0627\u0646\u0632\u0644\u06CC",
  lahijan: "\u0644\u0627\u0647\u06CC\u062C\u0627\u0646",
  langarud: "\u0644\u0646\u06AF\u0631\u0648\u062F",
  astara: "\u0622\u0633\u062A\u0627\u0631\u0627",
  astaneh: "\u0622\u0633\u062A\u0627\u0646\u0647 \u0627\u0634\u0631\u0641\u06CC\u0647",
  fuman: "\u0641\u0648\u0645\u0646",
  someh_sara: "\u0635\u0648\u0645\u0639\u0647\u200C\u0633\u0631\u0627",
  talesh: "\u062A\u0627\u0644\u0634",
  rudsar: "\u0631\u0648\u062F\u0633\u0631",
  mazandaran: "\u0645\u0627\u0632\u0646\u062F\u0631\u0627\u0646",
  golestan: "\u06AF\u0644\u0633\u062A\u0627\u0646",
  tehran: "\u062A\u0647\u0631\u0627\u0646",
  dubai: "\u062F\u0628\u06CC",
  gilan: "\u06AF\u06CC\u0644\u0627\u0646"
};

// supabase/functions/erfan-bot/lib/search.ts
var MAP = {
  "\u064A": "\u06CC",
  "\u0643": "\u06A9",
  "\u0629": "\u0647",
  "\u06C0": "\u0647",
  "\u0623": "\u0627",
  "\u0625": "\u0627",
  "\u0622": "\u0627",
  "\u0671": "\u0627",
  "\u0649": "\u06CC",
  "\u200C": " ",
  "\u200F": " ",
  "\u200E": " ",
  "\xA0": " ",
  "\u200D": " "
};
for (let i = 0; i < 10; i++) {
  MAP[String.fromCharCode(1776 + i)] = String(i);
  MAP[String.fromCharCode(1632 + i)] = String(i);
}

// supabase/functions/erfan-bot/lib/assistant.ts
var CHECKLIST = [
  { h: "\u0645\u062F\u0627\u0631\u06A9", items: ["\u0633\u0646\u062F\u060C \u06A9\u0627\u0631\u062A \u0645\u0627\u0634\u06CC\u0646 \u0648 \u0628\u06CC\u0645\u0647\u200C\u0646\u0627\u0645\u0647 \u0628\u0647 \u0646\u0627\u0645 \u0641\u0631\u0648\u0634\u0646\u062F\u0647 \u06CC\u0627 \u0648\u06A9\u0627\u0644\u062A \u0645\u0639\u062A\u0628\u0631", "\u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u062E\u0644\u0627\u0641\u06CC \u0648 \u0639\u0648\u0627\u0631\u0636 \u0648 \u0646\u0628\u0648\u062F \u062A\u0648\u0642\u06CC\u0641/\u0631\u0647\u0646 (\u0633\u0627\u0645\u0627\u0646\u0647\u200C\u0647\u0627\u06CC \u0631\u0633\u0645\u06CC)", "\u062A\u0637\u0628\u06CC\u0642 \u0634\u0645\u0627\u0631\u0647 \u0634\u0627\u0633\u06CC \u0648 \u0645\u0648\u062A\u0648\u0631 \u0628\u0627 \u06A9\u0627\u0631\u062A \u0648 \u0633\u0646\u062F", "\u0633\u0627\u0628\u0642\u0647\u0654 \u0628\u06CC\u0645\u0647 \u0648 \u062E\u0633\u0627\u0631\u062A (\u0627\u0632 \u0631\u0648\u06CC \u0628\u06CC\u0645\u0647\u200C\u0646\u0627\u0645\u0647 \u0648 \u062A\u062E\u0641\u06CC\u0641 \u0639\u062F\u0645 \u062E\u0633\u0627\u0631\u062A)"] },
  { h: "\u0628\u062F\u0646\u0647 \u0648 \u0634\u0627\u0633\u06CC", items: ["\u0631\u0646\u06AF\u200C\u0634\u062F\u06AF\u06CC \u0648 \u062A\u0639\u0648\u06CC\u0636 \u0642\u0637\u0639\u0627\u062A (\u0636\u062E\u0627\u0645\u062A\u200C\u0633\u0646\u062C \u0631\u0646\u06AF)", "\u0633\u0644\u0627\u0645\u062A \u0634\u0627\u0633\u06CC\u200C\u0647\u0627\u060C \u0633\u062A\u0648\u0646\u200C\u0647\u0627 \u0648 \u0633\u06CC\u0646\u06CC \u062C\u0644\u0648 (\u0646\u0634\u0627\u0646\u0647\u0654 \u062A\u0635\u0627\u062F\u0641 \u0634\u062F\u06CC\u062F)", "\u06CC\u06A9\u0646\u0648\u0627\u062E\u062A\u06CC \u062F\u0631\u0632\u0647\u0627\u06CC \u062F\u0631\u0647\u0627 \u0648 \u06A9\u0627\u067E\u0648\u062A", "\u0632\u0646\u06AF\u200C\u0632\u062F\u06AF\u06CC \u0632\u06CC\u0631 \u0645\u0627\u0634\u06CC\u0646\u060C \u06AF\u0644\u06AF\u06CC\u0631\u0647\u0627 \u0648 \u06A9\u0641 \u0635\u0646\u062F\u0648\u0642"] },
  { h: "\u0645\u0648\u062A\u0648\u0631 \u0648 \u06AF\u06CC\u0631\u0628\u06A9\u0633", items: ["\u0631\u0648\u0634\u0646 \u06A9\u0631\u062F\u0646 \u062F\u0631 \u062D\u0627\u0644\u062A \u0633\u0631\u062F\u061B \u0635\u062F\u0627\u06CC \u063A\u06CC\u0631\u0639\u0627\u062F\u06CC\u060C \u062F\u0648\u062F \u0622\u0628\u06CC/\u0633\u0641\u06CC\u062F", "\u0646\u0634\u062A\u06CC \u0631\u0648\u063A\u0646 \u0648 \u0622\u0628\u060C \u0631\u0646\u06AF \u0648 \u0633\u0637\u062D \u0631\u0648\u063A\u0646 \u0645\u0648\u062A\u0648\u0631", "\u062A\u0639\u0648\u06CC\u0636 \u062F\u0646\u062F\u0647 \u0646\u0631\u0645 \u0648 \u0628\u062F\u0648\u0646 \u0636\u0631\u0628\u0647 (\u062F\u0631 \u0627\u062A\u0648\u0645\u0627\u062A: \u062A\u0623\u062E\u06CC\u0631 \u06CC\u0627 \u0644\u0631\u0632\u0634)", "\u062F\u06CC\u0627\u06AF \u06A9\u0627\u0645\u067E\u06CC\u0648\u062A\u0631\u06CC \u0628\u0631\u0627\u06CC \u062E\u0637\u0627\u0647\u0627\u06CC \u062B\u0628\u062A\u200C\u0634\u062F\u0647"] },
  { h: "\u062C\u0644\u0648\u0628\u0646\u062F\u06CC\u060C \u062A\u0631\u0645\u0632 \u0648 \u0644\u0627\u0633\u062A\u06CC\u06A9", items: ["\u0635\u062F\u0627\u06CC \u062C\u0644\u0648\u0628\u0646\u062F\u06CC \u062F\u0631 \u062F\u0633\u062A\u200C\u0627\u0646\u062F\u0627\u0632 \u0648 \u0641\u0631\u0645\u0627\u0646\u200C\u06AF\u06CC\u0631\u06CC \u0645\u0633\u062A\u0642\u06CC\u0645", "\u062A\u0631\u0645\u0632 \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u0628\u062F\u0648\u0646 \u0644\u0631\u0632\u0634 \u067E\u062F\u0627\u0644", "\u0639\u0645\u0642 \u0622\u062C \u0648 \u062A\u0627\u0631\u06CC\u062E \u062A\u0648\u0644\u06CC\u062F \u0644\u0627\u0633\u062A\u06CC\u06A9\u200C\u0647\u0627", "\u0633\u0644\u0627\u0645\u062A \u06A9\u0645\u06A9\u200C\u0641\u0646\u0631\u0647\u0627"] },
  { h: "\u062F\u0627\u062E\u0644 \u0648 \u062A\u062C\u0647\u06CC\u0632\u0627\u062A", items: ["\u06A9\u0627\u0631\u06A9\u0631\u062F \u0648\u0627\u0642\u0639\u06CC (\u0647\u0645\u0627\u0647\u0646\u06AF\u06CC \u0641\u0631\u0633\u0648\u062F\u06AF\u06CC \u067E\u062F\u0627\u0644\u200C\u0647\u0627 \u0648 \u0641\u0631\u0645\u0627\u0646 \u0628\u0627 \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631)", "\u06A9\u0648\u0644\u0631 \u0648 \u0628\u062E\u0627\u0631\u06CC\u060C \u0634\u06CC\u0634\u0647\u200C\u0628\u0627\u0644\u0627\u0628\u0631\u0647\u0627\u060C \u0686\u0631\u0627\u063A\u200C\u0647\u0627", "\u06A9\u06CC\u0633\u0647\u200C\u0647\u0627\u06CC \u0647\u0648\u0627 \u0648 \u0686\u0631\u0627\u063A\u200C\u0647\u0627\u06CC \u0647\u0634\u062F\u0627\u0631 \u067E\u0634\u062A \u0622\u0645\u067E\u0631", "\u0628\u0648\u06CC \u0646\u0645 \u06CC\u0627 \u0633\u0648\u062E\u062A\u06AF\u06CC \u062F\u0631 \u06A9\u0627\u0628\u06CC\u0646"] },
  { h: "\u0645\u0639\u0627\u0645\u0644\u0647", items: ["\u0647\u06CC\u0686 \u0628\u06CC\u0639\u0627\u0646\u0647\u200C\u0627\u06CC \u067E\u06CC\u0634 \u0627\u0632 \u0628\u0627\u0632\u062F\u06CC\u062F \u0648 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u06A9\u0646\u06CC\u062F", "\u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u0645\u0633\u062A\u0642\u0644 (\u0645\u0631\u0627\u06A9\u0632 \u0645\u0639\u062A\u0628\u0631) \u067E\u06CC\u0634 \u0627\u0632 \u0642\u0648\u0644\u0646\u0627\u0645\u0647", "\u0642\u0648\u0644\u0646\u0627\u0645\u0647 \u0628\u0627 \u0645\u0634\u062E\u0635\u0627\u062A \u06A9\u0627\u0645\u0644\u060C \u06A9\u062F \u0645\u0644\u06CC \u0637\u0631\u0641\u06CC\u0646 \u0648 \u0634\u0631\u0637 \u0641\u0633\u062E", "\u067E\u0631\u062F\u0627\u062E\u062A \u0645\u0631\u062D\u0644\u0647\u200C\u0627\u06CC \u0648 \u0627\u0646\u062A\u0642\u0627\u0644 \u0633\u0646\u062F \u062F\u0631 \u062F\u0641\u062A\u0631\u062E\u0627\u0646\u0647"] }
];
var MODEL_NOTES = {
  "peugeot/206": ["\u062F\u0631 \u0646\u0633\u062E\u0647\u200C\u0647\u0627\u06CC \u0627\u062A\u0648\u0645\u0627\u062A\u060C \u0648\u0636\u0639\u06CC\u062A \u06AF\u06CC\u0631\u0628\u06A9\u0633 \u0631\u0627 \u0628\u0627 \u062F\u06CC\u0627\u06AF \u0648 \u062A\u0633\u062A\u200C\u062F\u0631\u0627\u06CC\u0648 \u062F\u0642\u06CC\u0642 \u0628\u0633\u0646\u062C\u06CC\u062F", "\u0635\u062F\u0627\u06CC \u062C\u0644\u0648\u0628\u0646\u062F\u06CC \u0648 \u0644\u0627\u0633\u062A\u06CC\u06A9\u200C\u0647\u0627\u06CC \u0637\u0628\u0642 \u062F\u0631 \u0645\u0627\u0634\u06CC\u0646\u200C\u0647\u0627\u06CC \u067E\u0631\u06A9\u0627\u0631\u06A9\u0631\u062F \u0631\u0627\u06CC\u062C \u0627\u0633\u062A"],
  "peugeot/405": ["\u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC (\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u060C \u0641\u0646\u060C \u0648\u0627\u062A\u0631\u067E\u0645\u067E) \u0631\u0627 \u0686\u06A9 \u06A9\u0646\u06CC\u062F", "\u062F\u0631 \u062F\u0648\u06AF\u0627\u0646\u0647\u200C\u0633\u0648\u0632\u0647\u0627 \u0645\u062F\u0627\u0631\u06A9 \u0648 \u0633\u0644\u0627\u0645\u062A \u0645\u062E\u0632\u0646 \u06AF\u0627\u0632 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F"],
  "peugeot/pars": ["\u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC \u0648 \u0646\u0634\u062A\u06CC \u0648\u0627\u0634\u0631 \u0633\u0631\u0633\u06CC\u0644\u0646\u062F\u0631 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F", "\u0633\u0644\u0627\u0645\u062A \u0633\u06CC\u0645\u200C\u06A9\u0634\u06CC \u0648 \u0642\u0641\u0644 \u0645\u0631\u06A9\u0632\u06CC \u062F\u0631 \u0645\u062F\u0644\u200C\u0647\u0627\u06CC \u0642\u062F\u06CC\u0645\u06CC\u200C\u062A\u0631"],
  "ikco/samand": ["\u062F\u0645\u0627\u06CC \u0645\u0648\u062A\u0648\u0631 \u0648 \u0633\u0644\u0627\u0645\u062A \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC (\u0628\u0647\u200C\u0648\u06CC\u0698\u0647 \u0645\u0648\u062A\u0648\u0631 EF7) \u0631\u0627 \u062F\u0631 \u062A\u0633\u062A\u200C\u062F\u0631\u0627\u06CC\u0648 \u0628\u0633\u0646\u062C\u06CC\u062F", "\u0632\u0646\u06AF\u200C\u0632\u062F\u06AF\u06CC \u0628\u062F\u0646\u0647 \u062F\u0631 \u0645\u062F\u0644\u200C\u0647\u0627\u06CC \u0642\u062F\u06CC\u0645\u06CC"],
  "ikco/dena": ["\u062F\u0631 \u0646\u0633\u062E\u0647\u200C\u0647\u0627\u06CC \u062A\u0648\u0631\u0628\u0648\u060C \u0633\u0627\u0628\u0642\u0647\u0654 \u0633\u0631\u0648\u06CC\u0633 \u062A\u0648\u0631\u0628\u0648 \u0648 \u0631\u0648\u063A\u0646 \u0631\u0627 \u0628\u067E\u0631\u0633\u06CC\u062F", "\u062E\u0637\u0627\u0647\u0627\u06CC \u062B\u0628\u062A\u200C\u0634\u062F\u0647 \u0631\u0627 \u0628\u0627 \u062F\u06CC\u0627\u06AF \u0628\u062E\u0648\u0627\u0646\u06CC\u062F"],
  "saipa/pride": ["\u0627\u06CC\u0645\u0646\u06CC \u067E\u0627\u06CC\u06CC\u0646\u061B \u0648\u0636\u0639\u06CC\u062A \u062A\u0631\u0645\u0632 \u0648 \u06A9\u0645\u0631\u0628\u0646\u062F\u0647\u0627 \u0645\u0647\u0645 \u0627\u0633\u062A", "\u0632\u0646\u06AF\u200C\u0632\u062F\u06AF\u06CC \u06A9\u0641 \u0648 \u06AF\u0644\u06AF\u06CC\u0631\u0647\u0627 \u062F\u0631 \u0645\u0627\u0634\u06CC\u0646\u200C\u0647\u0627\u06CC \u0642\u062F\u06CC\u0645\u06CC \u0648 \u0645\u0646\u0627\u0637\u0642 \u0645\u0631\u0637\u0648\u0628 \u0634\u0645\u0627\u0644 \u0631\u0627\u06CC\u062C \u0627\u0633\u062A"],
  "saipa/tiba": ["\u0635\u062F\u0627\u06CC \u062C\u0644\u0648\u0628\u0646\u062F\u06CC \u0648 \u0644\u0642\u06CC \u0641\u0631\u0645\u0627\u0646 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F", "\u0648\u0636\u0639\u06CC\u062A \u06A9\u0644\u0627\u0686 \u062F\u0631 \u0645\u0627\u0634\u06CC\u0646\u200C\u0647\u0627\u06CC \u067E\u0631\u06A9\u0627\u0631\u06A9\u0631\u062F"],
  "hyundai/sonata": ["\u0646\u0633\u062E\u0647\u200C\u0647\u0627\u06CC \u0648\u0627\u0631\u062F\u0627\u062A\u06CC \u0642\u062F\u06CC\u0645\u06CC: \u0633\u0644\u0627\u0645\u062A \u06AF\u06CC\u0631\u0628\u06A9\u0633 \u0627\u062A\u0648\u0645\u0627\u062A \u0648 \u062A\u0627\u0631\u06CC\u062E\u0686\u0647\u0654 \u062A\u0639\u0648\u06CC\u0636 \u0631\u0648\u063A\u0646 \u0622\u0646", "\u0642\u0637\u0639\u0627\u062A \u0648 \u062A\u0639\u0645\u06CC\u0631\u0627\u062A \u0646\u0633\u0628\u062A \u0628\u0647 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u062F\u0627\u062E\u0644\u06CC \u06AF\u0631\u0627\u0646\u200C\u062A\u0631 \u0627\u0633\u062A\u061B \u0633\u0631\u0648\u06CC\u0633\u200C\u0647\u0627\u06CC \u062F\u0648\u0631\u0647\u200C\u0627\u06CC \u0631\u0627 \u0628\u067E\u0631\u0633\u06CC\u062F"],
  "hyundai/tucson": ["\u062F\u0631 \u0646\u0633\u062E\u0647\u200C\u0647\u0627\u06CC \u06F4WD\u060C \u0633\u0644\u0627\u0645\u062A \u0633\u06CC\u0633\u062A\u0645 \u0627\u0646\u062A\u0642\u0627\u0644 \u0642\u062F\u0631\u062A \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F", "\u0648\u0636\u0639\u06CC\u062A \u06A9\u0645\u06A9\u200C\u0641\u0646\u0631\u0647\u0627 \u0648 \u062C\u0644\u0648\u0628\u0646\u062F\u06CC"],
  "kia/sportage": ["\u062A\u0627\u0631\u06CC\u062E\u0686\u0647\u0654 \u0633\u0631\u0648\u06CC\u0633 \u06AF\u06CC\u0631\u0628\u06A9\u0633 \u0627\u062A\u0648\u0645\u0627\u062A", "\u062F\u0631 \u0645\u062F\u0644\u200C\u0647\u0627\u06CC \u062F\u06CC\u0632\u0644\u06CC/\u062A\u0648\u0631\u0628\u0648 \u0633\u0627\u0628\u0642\u0647\u0654 \u0633\u0631\u0648\u06CC\u0633 \u062A\u0648\u0631\u0628\u0648"],
  "kia/cerato": ["\u06AF\u06CC\u0631\u0628\u06A9\u0633 \u0627\u062A\u0648\u0645\u0627\u062A \u0648 \u062A\u0633\u062A\u200C\u062F\u0631\u0627\u06CC\u0648 \u062F\u0631 \u062A\u0631\u0627\u0641\u06CC\u06A9", "\u0633\u0644\u0627\u0645\u062A \u06A9\u0648\u0644\u0631 \u062F\u0631 \u0645\u062F\u0644\u200C\u0647\u0627\u06CC \u0642\u062F\u06CC\u0645\u06CC\u200C\u062A\u0631"],
  "toyota/corolla": ["\u0628\u062F\u0644 \u06CC\u0627 \u0627\u0635\u0644 \u0628\u0648\u062F\u0646 \u0642\u0637\u0639\u0627\u062A \u0645\u0635\u0631\u0641\u06CC", "\u06A9\u0627\u0631\u06A9\u0631\u062F \u0648\u0627\u0642\u0639\u06CC\u061B \u0627\u06CC\u0646 \u0645\u062F\u0644 \u0645\u0639\u0645\u0648\u0644\u0627\u064B \u06A9\u0645\u200C\u062F\u0631\u062F\u0633\u0631 \u0627\u0633\u062A \u0648\u0644\u06CC \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631 \u062F\u0633\u062A\u200C\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 \u0631\u0627\u06CC\u062C \u0627\u0633\u062A"],
  "toyota/camry": ["\u062F\u0631 \u0647\u06CC\u0628\u0631\u06CC\u062F\u0647\u0627 \u0633\u0644\u0627\u0645\u062A \u0628\u0627\u062A\u0631\u06CC \u0647\u06CC\u0628\u0631\u06CC\u062F \u0648 \u0633\u0627\u0628\u0642\u0647\u0654 \u0622\u0646", "\u0646\u0633\u062E\u0647\u0654 \u0648\u0627\u0642\u0639\u06CC \u0648\u0627\u0631\u062F\u0627\u062A (\u0631\u0633\u0645\u06CC/\u0645\u0646\u0637\u0642\u0647 \u0622\u0632\u0627\u062F) \u0648 \u0645\u062F\u0627\u0631\u06A9 \u06AF\u0645\u0631\u06A9\u06CC"],
  "chery/tiggo7": ["\u062F\u06CC\u0627\u06AF \u06A9\u0627\u0645\u0644 \u0648 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631", "\u0633\u0644\u0627\u0645\u062A \u06AF\u06CC\u0631\u0628\u06A9\u0633 CVT/DCT \u0648 \u062A\u0633\u062A\u200C\u062F\u0631\u0627\u06CC\u0648 \u062F\u0631 \u062A\u0631\u0627\u0641\u06CC\u06A9"],
  "mvm/x22": ["\u06AF\u06CC\u0631\u0628\u06A9\u0633 \u0627\u062A\u0648\u0645\u0627\u062A (CVT) \u0648 \u0635\u062F\u0627\u06CC \u063A\u06CC\u0631\u0639\u0627\u062F\u06CC \u062F\u0631 \u0634\u062A\u0627\u0628\u200C\u06AF\u06CC\u0631\u06CC", "\u062E\u062F\u0645\u0627\u062A \u067E\u0633 \u0627\u0632 \u0641\u0631\u0648\u0634 \u062F\u0631 \u0634\u0647\u0631 \u0634\u0645\u0627"]
};
var FUEL_L100 = {
  "saipa/pride": 7.5,
  "saipa/tiba": 7,
  "saipa/quick": 6.8,
  "saipa/saina": 7,
  "saipa/shahin": 6.5,
  "peugeot/206": 7.5,
  "peugeot/207": 7.5,
  "peugeot/405": 9,
  "peugeot/pars": 9,
  "peugeot/2008": 7,
  "ikco/samand": 9.5,
  "ikco/dena": 8.5,
  "ikco/runna": 7.5,
  "ikco/tara": 7.5,
  "ikco/soren": 9,
  "hyundai/sonata": 9,
  "hyundai/elantra": 8,
  "hyundai/tucson": 9.5,
  "hyundai/santafe": 11,
  "hyundai/accent": 7,
  "hyundai/azera": 11,
  "kia/optima": 9,
  "kia/k5": 9,
  "kia/cerato": 8,
  "kia/sportage": 9.5,
  "kia/sorento": 11,
  "kia/rio": 6.8,
  "kia/picanto": 6,
  "toyota/corolla": 7,
  "toyota/camry": 8.5,
  "toyota/rav4": 8.5,
  "toyota/yaris": 6,
  "toyota/prado": 13,
  "toyota/landcruiser": 15,
  "nissan/qashqai": 8,
  "nissan/xtrail": 9,
  "nissan/patrol": 15,
  "mvm/x22": 8,
  "chery/tiggo7": 8.5,
  "chery/tiggo8": 9.5,
  "benz/c": 8,
  "benz/e": 9,
  "lexus/es": 8.5,
  "lexus/nx": 8.5
};
var FUEL_DEFAULTS = { liter_price: 3e3, km_year: 15e3, third_party: 9e6, body_pct: 1.5, service_pct: 2 };
function tco(price2, o = {}) {
  const s = o.settings ?? {};
  const l100 = o.l100 ?? FUEL_L100[`${o.brand}/${o.model}`] ?? 8.5;
  const km = o.km_year ?? FUEL_DEFAULTS.km_year;
  const lp = o.liter_price ?? (Number(s.fuel_liter_price) || FUEL_DEFAULTS.liter_price);
  const fuel = Math.round(km / 100 * l100 * lp);
  const third = Number(s.third_party_insurance) || FUEL_DEFAULTS.third_party;
  const body = Math.round(price2 * (FUEL_DEFAULTS.body_pct / 100));
  const service = Math.round(price2 * (FUEL_DEFAULTS.service_pct / 100) * (o.domestic === false ? 1.2 : 1));
  const dep = Math.round(price2 * (o.domestic === false ? 0.07 : 0.05));
  const total = fuel + third + body + service + dep;
  return {
    fuel_year: fuel,
    insurance_year: third + body,
    service_year: service,
    depreciation_year: dep,
    total_year: total,
    per_km: Math.round(total / km),
    l100,
    assumptions: [`${km.toLocaleString("fa-IR")} \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631 \u062F\u0631 \u0633\u0627\u0644`, `\u0645\u0635\u0631\u0641 ${l100} \u0644\u06CC\u062A\u0631 \u062F\u0631 \u06F1\u06F0\u06F0 \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631`, `\u0628\u0646\u0632\u06CC\u0646 \u0644\u06CC\u062A\u0631\u06CC ${lp.toLocaleString("fa-IR")} \u062A\u0648\u0645\u0627\u0646`, "\u0628\u06CC\u0645\u0647\u0654 \u0628\u062F\u0646\u0647 \u2248 \u06F1\u066B\u06F5\u066A \u0642\u06CC\u0645\u062A", "\u0633\u0631\u0648\u06CC\u0633 \u0648 \u062A\u0639\u0645\u06CC\u0631\u0627\u062A \u2248 \u06F2\u066A \u0642\u06CC\u0645\u062A", "\u0627\u0633\u062A\u0647\u0644\u0627\u06A9 \u0627\u0631\u0632\u0634 \u06F5\u2013\u06F7\u066A \u062F\u0631 \u0633\u0627\u0644"]
  };
}

// scripts/gen_seo.ts
var args = [...Deno.args];
var feed;
var ui = args.indexOf("--url");
if (ui >= 0) {
  const url = args[ui + 1];
  args.splice(ui, 2);
  let last = "";
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { headers: { accept: "application/json", "user-agent": "erfan-seo-builder" } });
      if (r.ok) {
        feed = await r.json();
        break;
      }
      last = `${r.status}`;
    } catch (e) {
      last = String(e);
    }
    await new Promise((r) => setTimeout(r, 5e3 * (i + 1)));
  }
  if (!feed) throw new Error("feed fetch failed: " + last);
} else feed = JSON.parse(await Deno.readTextFile(args.shift()));
var F = feed;
var [outDir, baseArg] = args;
if (!outDir) throw new Error("usage: gen_seo.ts (--url <url> | <feed.json>) <out-dir> [base-url]");
var BASE = (baseArg || "https://mojtabakhoshhal.github.io/erfan-motors-app/").replace(/\/?$/, "/");
var BOT = "Erfanmotorsbot";
var API = "https://iywzsnpjjjpmhvvcmjjx.supabase.co/functions/v1/erfan-bot/v1";
var cfg = {};
try {
  cfg = JSON.parse(await Deno.readTextFile(`${outDir}/seo.config.json`));
} catch {
}
if (!F || !Array.isArray(F.models) || F.models.length < 10) throw new Error("feed looks empty \u2014 refusing to overwrite the site");
var fa = (n) => String(n).replace(/\d/g, (d) => "\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9"[Number(d)]);
var faNum = (n) => fa(Math.round(n).toLocaleString("en-US")).replace(/,/g, "\u066C");
var esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function price(t) {
  if (!t) return "\u2014";
  if (t >= 1e9) return fa((Math.round(t / 1e8) / 10).toString()) + " \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F";
  return fa(Math.round(t / 1e6).toString()) + " \u0645\u06CC\u0644\u06CC\u0648\u0646";
}
var today = String(F.generated_at || (/* @__PURE__ */ new Date()).toISOString()).slice(0, 10);
var nameOf = (b, m2) => `${brandFa(b)}${m2 ? " " + modelFa(b, m2) : ""}`;
var yr = (b, y) => isDomestic(b) ? `${fa(y - 621)} (${fa(y)})` : fa(y);
var slugOf = (b, m2) => `${b}-${m2}`.toLowerCase().replace(/[^a-z0-9-]/g, "-");
var start = (target, src) => `https://t.me/${BOT}?start=${`${target}__${src}`.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64)}`;
var U = (p) => BASE + p;
var noErfan = (s) => !s || !/عرفان/.test(s);
var groups = /* @__PURE__ */ new Map();
for (const r of F.models) if (r.brand && r.model && BRANDS.some((b) => b.slug === r.brand)) groups.set(`${r.brand}/${r.model}`, [...groups.get(`${r.brand}/${r.model}`) ?? [], r]);
var models = [...groups.entries()].map(([k, rs]) => {
  rs.sort((a, b) => b.year_g - a.year_g);
  const n = rs.reduce((s, r) => s + r.n, 0);
  const solid = rs.filter((r) => r.n >= 2);
  const base = solid.length ? solid : rs;
  const lo = Math.min(...rs.map((r) => r.p25)), hi = Math.max(...rs.map((r) => r.p75));
  const wsum = base.reduce((s, r) => s + r.median * r.n, 0) / base.reduce((s, r) => s + r.n, 0);
  const entryRow = [...base].sort((a, b) => a.median - b.median)[0];
  return { k, brand: rs[0].brand, model: rs[0].model, rs, n, lo, hi, typ: Math.round(wsum), entry: entryRow.median, entryYear: entryRow.year_g, yMin: Math.min(...rs.map((r) => r.year_g)), yMax: Math.max(...rs.map((r) => r.year_g)) };
}).filter((m2) => m2.n >= 3).sort((a, b) => b.n - a.n);
var modelByKey = new Map(models.map((m2) => [m2.k, m2]));
var priceRows = /* @__PURE__ */ new Map();
for (const p of F.price_list ?? []) priceRows.set(`${p.brand}/${p.model}`, [...priceRows.get(`${p.brand}/${p.model}`) ?? [], p]);
var cities = (F.cities ?? []).filter((c) => CITY_FA[c.city] && c.n >= 8);
var cityModels = F.city_models ?? [];
var cityLatest = (F.city_latest ?? []).filter((a) => noErfan(a.title_fa));
var localSlug = (b, m2, c) => `${slugOf(b, m2)}-${c}`.replace(/[^a-z0-9_-]/g, "-");
var locals = (cfg.local_pages ?? []).map((l) => ({ ...l, cm: cityModels.find((c) => c.city === l.city && c.brand === l.brand && c.model === l.model), m: modelByKey.get(`${l.brand}/${l.model}`) })).filter((l) => CITY_FA[l.city] && l.cm && l.cm.n >= 5 && l.m);
var localsOf = (k) => locals.filter((l) => `${l.brand}/${l.model}` === k);
var localsIn = (c) => locals.filter((l) => l.city === c);
var BANDS = [
  { k: "under-500m", fa: "\u0632\u06CC\u0631 \u06F5\u06F0\u06F0 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646", short: "\u0632\u06CC\u0631 \u06F5\u06F0\u06F0 \u0645\u06CC\u0644\u06CC\u0648\u0646", min: 0, max: 5e8, bot: "b1" },
  { k: "500m-1b", fa: "\u06F5\u06F0\u06F0 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0627 \u06F1 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F \u062A\u0648\u0645\u0627\u0646", short: "\u06F5\u06F0\u06F0 \u0645 \u062A\u0627 \u06F1 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F", min: 5e8, max: 1e9, bot: "b2" },
  { k: "1b-2b", fa: "\u06F1 \u062A\u0627 \u06F2 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F \u062A\u0648\u0645\u0627\u0646", short: "\u06F1 \u062A\u0627 \u06F2 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F", min: 1e9, max: 2e9, bot: "b3" },
  { k: "2b-4b", fa: "\u06F2 \u062A\u0627 \u06F4 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F \u062A\u0648\u0645\u0627\u0646", short: "\u06F2 \u062A\u0627 \u06F4 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F", min: 2e9, max: 4e9, bot: "b4" },
  { k: "4b-8b", fa: "\u06F4 \u062A\u0627 \u06F8 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F \u062A\u0648\u0645\u0627\u0646", short: "\u06F4 \u062A\u0627 \u06F8 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F", min: 4e9, max: 8e9, bot: "b5" },
  { k: "over-8b", fa: "\u0628\u0627\u0644\u0627\u06CC \u06F8 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F \u062A\u0648\u0645\u0627\u0646", short: "\u0628\u0627\u0644\u0627\u06CC \u06F8 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F", min: 8e9, max: Infinity, bot: "b6" }
];
var bandOf = (p) => BANDS.find((b) => p >= b.min && p < b.max) ?? BANDS[BANDS.length - 1];
var bandModels = (b) => models.filter((m2) => m2.rs.some((r) => r.median >= b.min && r.median < b.max && r.n >= 1));
var pairs = [];
{
  const seen = /* @__PURE__ */ new Set();
  for (const a of models.filter((m2) => m2.n >= 5).slice(0, 40)) {
    const cand = models.filter((b) => b.k !== a.k && b.n >= 4 && b.typ / a.typ > 0.7 && b.typ / a.typ < 1.3).sort((x, y) => Math.abs(x.typ - a.typ) - Math.abs(y.typ - a.typ));
    for (const b of cand.slice(0, 2)) {
      const key = [a.k, b.k].sort().join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push(a.n >= b.n ? [a, b] : [b, a]);
      break;
    }
    if (pairs.length >= 30) break;
  }
}
var pairSlug = (a, b) => `${slugOf(a.brand, a.model)}-vs-${slugOf(b.brand, b.model)}`;
var pairsOf = (m2) => pairs.filter(([a, b]) => a.k === m2.k || b.k === m2.k);
var CSS = `*{box-sizing:border-box}body{margin:0;font-family:Vazirmatn,Tahoma,system-ui,sans-serif;background:#0b1020;color:#e8ecf6;line-height:1.85}
a{color:#7fb2ff}.w{max-width:880px;margin:auto;padding:18px}h1{font-size:1.5rem;margin:.2em 0;line-height:1.5}h2{font-size:1.15rem;margin-top:1.6em}
nav.top{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}nav.top a{background:#141b30;border:1px solid #223055;border-radius:999px;padding:4px 12px;text-decoration:none;font-size:.9rem;color:#cfe0ff}
.card{background:#141b30;border:1px solid #223055;border-radius:16px;padding:16px;margin:12px 0}table{width:100%;border-collapse:collapse}
th,td{padding:8px;border-bottom:1px solid #223055;text-align:right;vertical-align:top}th{color:#9fb0d6;font-weight:600}.muted{color:#93a0bd;font-size:.92rem}
.cta{display:inline-block;background:#2f6bff;color:#fff;text-decoration:none;padding:12px 18px;border-radius:12px;font-weight:700;margin:6px 0}
.cta.alt{background:#1d2a4d}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.grid a{display:block;background:#141b30;border:1px solid #223055;border-radius:12px;padding:12px;text-decoration:none;color:#e8ecf6}
.kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.kpi div{background:#141b30;border:1px solid #223055;border-radius:12px;padding:10px}.kpi b{display:block;font-size:1.15rem}
details{background:#141b30;border:1px solid #223055;border-radius:12px;padding:10px 14px;margin:8px 0}summary{cursor:pointer;font-weight:600}
.tip{border-color:#a86b00;background:#20190b}footer{margin:30px 0 10px;color:#7d89a6;font-size:.85rem}`;
var NAV = `<nav class="top"><a href="${U("cars/")}">\u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648</a><a href="${U("cities/")}">\u0634\u0647\u0631\u0647\u0627</a><a href="${U("budget/")}">\u062E\u0631\u06CC\u062F \u0628\u0627 \u0628\u0648\u062F\u062C\u0647</a><a href="${U("compare/")}">\u0645\u0642\u0627\u06CC\u0633\u0647</a><a href="${U("guides/")}">\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F</a><a href="${U("about.html")}">\u062F\u0631\u0628\u0627\u0631\u0647\u0654 \u062F\u0627\u062F\u0647\u200C\u0647\u0627</a></nav>`;
var OG_IMG = U("assets/og.jpg");
function crumbsLd(c) {
  return { "@type": "BreadcrumbList", itemListElement: c.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.url })) };
}
function crumbsHtml(c) {
  return `<p class="muted">${c.map((x, i) => i === c.length - 1 ? esc(x.name) : `<a href="${x.url}">${esc(x.name)}</a>`).join(" \u203A ")}</p>`;
}
function faqLd(qa) {
  return { "@type": "FAQPage", mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
}
function faqHtml(qa) {
  return `<h2>\u067E\u0631\u0633\u0634\u200C\u0647\u0627\u06CC \u0631\u0627\u06CC\u062C</h2>${qa.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}`;
}
var ORG = { "@type": "Organization", "@id": U("about.html#org"), name: "Erfan Motors car-price data", url: U("about.html"), sameAs: [`https://t.me/${BOT}`] };
var pages = [];
async function write(rel, title, desc, crumbs, body, ld, pri = "0.6") {
  const canon = U(rel.replace(/index\.html$/, ""));
  const graph = { "@context": "https://schema.org", "@graph": [ORG, crumbsLd(crumbs), ...ld] };
  const html = `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}"><meta name="robots" content="index,follow,max-image-preview:large">${cfg.gsc_meta ? `<meta name="google-site-verification" content="${esc(cfg.gsc_meta)}">` : ""}
<meta property="og:locale" content="fa_IR"><meta property="og:site_name" content="Erfan Motors \xB7 \u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:url" content="${canon}"><meta property="og:image" content="${OG_IMG}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${OG_IMG}"><link rel="alternate" type="text/plain" href="${U("llms.txt")}" title="llms.txt">
<style>${CSS}</style><script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script></head><body><div class="w">${NAV}${crumbsHtml(crumbs)}${body}
<footer>Erfan Motors \xB7 \u0642\u06CC\u0645\u062A\u200C\u0647\u0627 \u0645\u06CC\u0627\u0646\u0647\u0654 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644 \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648 \u0627\u0633\u062A \u0648 \u062A\u062E\u0645\u06CC\u0646\u06CC \u0627\u0633\u062A\u060C \u0646\u0647 \u0642\u06CC\u0645\u062A \u0631\u0633\u0645\u06CC. <a href="${U("about.html")}">\u0631\u0648\u0634 \u0645\u062D\u0627\u0633\u0628\u0647</a> \xB7 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC: ${fa(today)}</footer></div></body></html>`;
  const path = `${outDir}/${rel}`;
  await Deno.mkdir(path.replace(/\/[^/]+$/, ""), { recursive: true });
  await Deno.writeTextFile(path, html);
  pages.push({ url: canon, pri });
}
var HOME = { name: "\u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648", url: U("cars/") };
for (const m2 of models) {
  const t = nameOf(m2.brand, m2.model);
  const slug = slugOf(m2.brand, m2.model);
  const src = `seo_m_${m2.model}`.slice(0, 30);
  const latest = m2.rs[0];
  const solid = m2.rs.filter((r) => r.n >= 2);
  const plist = (priceRows.get(m2.k) ?? []).sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || (b.market_price ?? b.factory_price ?? 0) - (a.market_price ?? a.factory_price ?? 0)).slice(0, 15);
  const band = bandOf(m2.typ);
  const sameBand = models.filter((x) => x.k !== m2.k && bandOf(x.typ).k === band.k).slice(0, 8);
  const brandMates = models.filter((x) => x.brand === m2.brand && x.k !== m2.k).slice(0, 8);
  const inCities = cityModels.filter((c) => c.brand === m2.brand && c.model === m2.model && CITY_FA[c.city]).sort((a, b) => b.n - a.n);
  const notes = MODEL_NOTES[m2.k] ?? [];
  const l100 = FUEL_L100[m2.k];
  const cost = tco(m2.typ, { brand: m2.brand, model: m2.model, domestic: isDomestic(m2.brand) });
  const title = `\u0642\u06CC\u0645\u062A ${t} \u0627\u0645\u0631\u0648\u0632 ${fa(today.slice(0, 4))} \u2014 \u0628\u0631 \u0627\u0633\u0627\u0633 ${fa(m2.n)} \u0622\u06AF\u0647\u06CC | \u0642\u06CC\u0645\u062A \u0631\u0648\u0632 \u0628\u0627\u0632\u0627\u0631`;
  const desc = `\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 ${t} \u062F\u0631 \u0628\u0627\u0632\u0627\u0631: \u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A \u0627\u0632 ${price(m2.entry)} (${yr(m2.brand, m2.entryYear)}) \u062A\u0627 ${price(Math.max(...m2.rs.map((r) => r.median)))} \u062A\u0648\u0645\u0627\u0646\u060C \u0628\u0627\u0632\u0647\u0654 \u0645\u0646\u0637\u0642\u06CC ${price(m2.lo)} \u062A\u0627 ${price(m2.hi)}\u060C \u0628\u0631 \u0627\u0633\u0627\u0633 ${fa(m2.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627.`;
  const qa = [
    [`\u0642\u06CC\u0645\u062A ${t} \u0627\u0645\u0631\u0648\u0632 \u0686\u0646\u062F \u0627\u0633\u062A\u061F`, `\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A ${t} \u062F\u0631 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644 \u0627\u0645\u0631\u0648\u0632 \u0628\u0633\u062A\u0647 \u0628\u0647 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A \u0627\u0632 ${price(m2.entry)} \u062A\u0648\u0645\u0627\u0646 (${yr(m2.brand, m2.entryYear)}) \u062A\u0627 ${price(Math.max(...m2.rs.map((r) => r.median)))} \u062A\u0648\u0645\u0627\u0646 \u0627\u0633\u062A\u061B \u0646\u06CC\u0645\u0647\u0654 \u0645\u06CC\u0627\u0646\u06CC \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627 \u0628\u06CC\u0646 ${price(m2.lo)} \u0648 ${price(m2.hi)} \u062A\u0648\u0645\u0627\u0646 \u0642\u06CC\u0645\u062A \u062F\u0627\u0631\u0646\u062F. \u0627\u06CC\u0646 \u0639\u062F\u062F \u0627\u0632 ${fa(m2.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u0645\u062D\u0627\u0633\u0628\u0647 \u0634\u062F\u0647 \u0648 \u062A\u062E\u0645\u06CC\u0646\u06CC \u0627\u0633\u062A.`],
    [`\u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631\u06CC\u0646 ${t} \u062F\u0631 \u0628\u0627\u0632\u0627\u0631 \u0686\u0647 \u0633\u0627\u0644\u06CC \u0627\u0633\u062A\u061F`, `\u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644\u060C ${t} \u0645\u062F\u0644 ${yr(m2.brand, m2.entryYear)} \u0628\u0627 \u0645\u06CC\u0627\u0646\u0647\u0654 ${price(m2.entry)} \u062A\u0648\u0645\u0627\u0646 \u067E\u0627\u06CC\u06CC\u0646\u200C\u062A\u0631\u06CC\u0646 \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 \u0631\u0627 \u062F\u0627\u0631\u062F.`],
    [`\u0627\u0632 \u06A9\u062C\u0627 \u0628\u0641\u0647\u0645\u0645 \u0622\u06AF\u0647\u06CC ${t} \u0632\u06CC\u0631 \u0642\u06CC\u0645\u062A \u0628\u0627\u0632\u0627\u0631 \u0627\u0633\u062A\u061F`, `\u0642\u06CC\u0645\u062A \u0622\u06AF\u0647\u06CC \u0631\u0627 \u0628\u0627 \u0645\u06CC\u0627\u0646\u0647\u0654 \u0647\u0645\u0627\u0646 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A \u062F\u0631 \u062C\u062F\u0648\u0644 \u0645\u0642\u0627\u06CC\u0633\u0647 \u06A9\u0646\u06CC\u062F. \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 @${BOT} \u0642\u06CC\u0645\u062A \u0647\u0631 \u0622\u06AF\u0647\u06CC \u0631\u0627 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0628\u0627 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0645\u0634\u0627\u0628\u0647 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F \u0648 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u062D\u062F\u0627\u0642\u0644 \u06F1\u06F0\u066A \u0632\u06CC\u0631 \u0645\u06CC\u0627\u0646\u0647 \u0631\u0627 \u0628\u0627 \u0628\u0631\u0686\u0633\u0628 \xAB\u0642\u06CC\u0645\u062A \u0639\u0627\u0644\u06CC\xBB \u0646\u0634\u0627\u0646 \u0645\u06CC\u200C\u062F\u0647\u062F.`],
    [`\u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0633\u0627\u0644\u0627\u0646\u0647\u0654 ${t} \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F`, `\u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC\u06CC \u0628\u0647 \u0642\u06CC\u0645\u062A \u062D\u062F\u0648\u062F ${price(m2.typ)} \u062A\u0648\u0645\u0627\u0646\u060C \u0647\u0632\u06CC\u0646\u0647\u0654 \u0633\u0627\u0644\u0627\u0646\u0647 (\u0633\u0648\u062E\u062A\u060C \u0628\u06CC\u0645\u0647\u060C \u0633\u0631\u0648\u06CC\u0633 \u0648 \u0627\u0641\u062A \u0627\u0631\u0632\u0634) \u062D\u062F\u0648\u062F ${price(cost.total_year)} \u062A\u0648\u0645\u0627\u0646 \u062A\u062E\u0645\u06CC\u0646 \u0632\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u0641\u0631\u0636\u200C\u0647\u0627: ${cost.assumptions.join("\u060C ")}.`]
  ];
  const body = `<h1>\u0642\u06CC\u0645\u062A ${esc(t)} \u0627\u0645\u0631\u0648\u0632</h1>
<p>\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A <b>${esc(t)}</b> \u062F\u0631 <b>${fa(m2.n)}</b> \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u0627\u0645\u0631\u0648\u0632\u060C \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A. \xAB\u0628\u0627\u0632\u0647\u0654 \u0645\u0646\u0637\u0642\u06CC\xBB \u06CC\u0639\u0646\u06CC \u0646\u06CC\u0645\u0647\u0654 \u0645\u06CC\u0627\u0646\u06CC \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627 (\u0628\u062F\u0648\u0646 \u0642\u06CC\u0645\u062A\u200C\u0647\u0627\u06CC \u067E\u0631\u062A). \u0633\u0627\u0644\u200C\u0647\u0627\u06CC \u0645\u0648\u062C\u0648\u062F: ${yr(m2.brand, m2.yMin)} \u062A\u0627 ${yr(m2.brand, m2.yMax)}.</p>
<div class="kpi"><div><span class="muted">\u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644</span><b>${price(m2.typ)}</b></div><div><span class="muted">\u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631\u06CC\u0646 \u0633\u0627\u0644</span><b>${yr(m2.brand, m2.entryYear)}</b></div><div><span class="muted">\u062A\u0639\u062F\u0627\u062F \u0622\u06AF\u0647\u06CC</span><b>${fa(m2.n)}</b></div><div><span class="muted">\u0628\u0627\u0632\u0647\u0654 \u0645\u0646\u0637\u0642\u06CC</span><b>${price(m2.lo)} \u2013 ${price(m2.hi)}</b></div></div>
<div class="card"><table><tr><th>\u0633\u0627\u0644 \u0633\u0627\u062E\u062A</th><th>\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A (\u062A\u0648\u0645\u0627\u0646)</th><th>\u0628\u0627\u0632\u0647\u0654 \u0645\u0646\u0637\u0642\u06CC</th><th>\u06A9\u0627\u0631\u06A9\u0631\u062F \u0645\u0639\u0645\u0648\u0644</th><th>\u0622\u06AF\u0647\u06CC</th></tr>
${m2.rs.map((r) => `<tr><td>${yr(m2.brand, r.year_g)}</td><td><b>${price(r.median)}</b></td><td>${r.n >= 2 ? `${price(r.p25)} \u062A\u0627 ${price(r.p75)}` : "\u062A\u06A9\u200C\u0622\u06AF\u0647\u06CC"}</td><td>${r.km ? faNum(r.km) + " km" : "\u2014"}</td><td><a href="${start(`q_${m2.brand}_${m2.model}_${r.year_g}`, src)}" rel="nofollow">${fa(r.n)}</a></td></tr>`).join("\n")}
</table>${solid.length < m2.rs.length ? `<p class="muted">\u0633\u0627\u0644\u200C\u0647\u0627\u06CC \xAB\u062A\u06A9\u200C\u0622\u06AF\u0647\u06CC\xBB \u0641\u0642\u0637 \u06CC\u06A9 \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u062F\u0627\u0631\u0646\u062F \u0648 \u0642\u06CC\u0645\u062A\u0634\u0627\u0646 \u0642\u0627\u0628\u0644 \u0627\u062A\u06A9\u0627 \u0646\u06CC\u0633\u062A.</p>` : ""}</div>
<div class="card"><b>\u{1F514} \u0622\u06AF\u0647\u06CC \u062A\u0627\u0632\u0647\u0654 ${esc(t)} \u0647\u0645\u0627\u0646 \u0644\u062D\u0638\u0647 \u0628\u0647 \u062A\u0644\u06AF\u0631\u0627\u0645\u062A \u0628\u06CC\u0627\u06CC\u062F</b>
<p class="muted">\u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u06CC \u06AF\u06CC\u0644\u0627\u0646 \u0648 \u0645\u0627\u0632\u0646\u062F\u0631\u0627\u0646 \u0631\u0627 \u06CC\u06A9\u200C\u062C\u0627 \u0645\u06CC\u200C\u06AF\u0631\u062F\u062F\u060C \u0642\u06CC\u0645\u062A \u0647\u0631 \u0622\u06AF\u0647\u06CC \u0631\u0627 \u0628\u0627 \u0628\u0627\u0632\u0627\u0631 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F \u0648 \u0641\u0631\u0635\u062A\u200C\u0647\u0627\u06CC \u0632\u06CC\u0631 \u0642\u06CC\u0645\u062A \u0631\u0627 \u062E\u0628\u0631 \u0645\u06CC\u200C\u062F\u0647\u062F.</p>
<a class="cta" href="${start(`q_${m2.brand}_${m2.model}`, src)}">\u062F\u06CC\u062F\u0646 \u0647\u0645\u0647\u0654 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(t)} \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</a> <a class="cta alt" href="${start("budget", src)}">\u062E\u0631\u06CC\u062F \u0628\u0627 \u0628\u0648\u062F\u062C\u0647</a></div>
${plist.length ? `<h2>\u0642\u06CC\u0645\u062A \u06A9\u0627\u0631\u062E\u0627\u0646\u0647 \u0648 \u0628\u0627\u0632\u0627\u0631 ${esc(t)} \u0635\u0641\u0631 (\u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u062A\u06CC\u067E)</h2><div class="card"><table><tr><th>\u062A\u06CC\u067E</th><th>\u0633\u0627\u0644</th><th>\u06A9\u0627\u0631\u062E\u0627\u0646\u0647</th><th>\u0628\u0627\u0632\u0627\u0631</th></tr>
${plist.map((p) => `<tr><td>${esc(p.name_fa)}</td><td>${p.year ? fa(p.year) : "\u2014"}</td><td>${p.factory_price ? price(p.factory_price) : "\u2014"}</td><td>${p.market_price ? price(p.market_price) : "\u2014"}</td></tr>`).join("\n")}
</table><p class="muted">\u0645\u0646\u0628\u0639: \u0641\u0647\u0631\u0633\u062A\u200C\u0647\u0627\u06CC \u0639\u0645\u0648\u0645\u06CC \u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648\u06CC \u0635\u0641\u0631 (\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC ${fa(plist[0].d)}). \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647 \u062C\u062F\u0648\u0644 \u0628\u0627\u0644\u0627 \u0645\u0639\u062A\u0628\u0631\u062A\u0631 \u0627\u0633\u062A.</p></div>` : ""}
<h2>\u0645\u0627\u0634\u06CC\u0646 \u0645\u0646 \u0686\u0646\u062F \u0645\u06CC\u200C\u0627\u0631\u0632\u062F\u061F</h2>
<p>\u062F\u0631 \u0631\u0628\u0627\u062A \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F <code>/value ${esc(modelFa(m2.brand, m2.model))} ${latest.year_g} 120000</code> \u062A\u0627 \u0628\u0627 \u06A9\u0627\u0631\u06A9\u0631\u062F \u0648\u0627\u0642\u0639\u06CC\u060C \u0642\u06CC\u0645\u062A \u0645\u0646\u0637\u0642\u06CC \u0645\u0627\u0634\u06CC\u0646\u200C\u062A\u0627\u0646 \u0631\u0627 \u0628\u0628\u06CC\u0646\u06CC\u062F\u061B \u06CC\u0627 \u0628\u0627 \xAB\u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u062E\u0631\u06CC\u062F \u0641\u0648\u0631\u06CC\xBB \u0627\u0632 \u0646\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647\u200C\u0647\u0627 \u0642\u06CC\u0645\u062A \u0628\u06AF\u06CC\u0631\u06CC\u062F.</p>
<h2>\u0646\u06A9\u0627\u062A \u062E\u0631\u06CC\u062F ${esc(t)}</h2>
<ul>${notes.map((n) => `<li>${esc(n)}</li>`).join("")}<li>\u067E\u06CC\u0634 \u0627\u0632 \u0628\u0627\u0632\u062F\u06CC\u062F \u0648 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u0647\u06CC\u0686 \u0628\u06CC\u0639\u0627\u0646\u0647\u200C\u0627\u06CC \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u06A9\u0646\u06CC\u062F (<a href="${U("guides/safety.html")}">\u0646\u06A9\u0627\u062A \u0627\u0645\u0646\u06CC\u062A\u06CC</a>).</li><li>\u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u062E\u0644\u0627\u0641\u06CC\u060C \u0633\u0646\u062F \u0648 \u067E\u0644\u0627\u06A9 \u0631\u0627 \u0628\u06AF\u06CC\u0631\u06CC\u062F\u061B <a href="${U("guides/used-car-checklist.html")}">\u0686\u06A9\u200C\u0644\u06CC\u0633\u062A \u06A9\u0627\u0645\u0644 \u0628\u0627\u0632\u062F\u06CC\u062F</a>.</li></ul>
<h2>\u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC</h2><p>\u0628\u0627 \u0642\u06CC\u0645\u062A \u062D\u062F\u0648\u062F ${price(m2.typ)} \u062A\u0648\u0645\u0627\u0646${l100 ? ` \u0648 \u0645\u0635\u0631\u0641 \u062A\u0642\u0631\u06CC\u0628\u06CC ${fa(l100)} \u0644\u06CC\u062A\u0631 \u062F\u0631 \u06F1\u06F0\u06F0 \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631` : ""}\u060C \u0647\u0632\u06CC\u0646\u0647\u0654 \u0633\u0627\u0644\u0627\u0646\u0647 \u062D\u062F\u0648\u062F <b>${price(cost.total_year)} \u062A\u0648\u0645\u0627\u0646</b> \u0627\u0633\u062A (\u0633\u0648\u062E\u062A ${price(cost.fuel_year)}\u060C \u0628\u06CC\u0645\u0647 ${price(cost.insurance_year)}\u060C \u0633\u0631\u0648\u06CC\u0633 ${price(cost.service_year)}\u060C \u0627\u0641\u062A \u0627\u0631\u0632\u0634 ${price(cost.depreciation_year)}). <a href="${U("guides/running-costs.html")}">\u0631\u0648\u0634 \u0645\u062D\u0627\u0633\u0628\u0647</a></p>
${inCities.length ? `<h2>${esc(t)} \u062F\u0631 \u0634\u0647\u0631\u0647\u0627</h2><p>${inCities.slice(0, 8).map((c) => `<a href="${U(`cities/${c.city}.html`)}">${esc(CITY_FA[c.city])}</a> (${fa(c.n)} \u0622\u06AF\u0647\u06CC\u060C \u0645\u06CC\u0627\u0646\u0647 ${price(c.median)})`).join(" \xB7 ")}</p>` : ""}
${localsOf(m2.k).map((l) => `<p>\u{1F4CD} <a href="${U(`local/${localSlug(l.brand, l.model, l.city)}.html`)}">\u0642\u06CC\u0645\u062A ${esc(t)} \u062F\u0631 ${esc(CITY_FA[l.city])}</a></p>`).join("")}
${pairsOf(m2).length ? `<h2>\u0645\u0642\u0627\u06CC\u0633\u0647</h2><p>${pairsOf(m2).map(([a, b]) => `<a href="${U(`compare/${pairSlug(a, b)}.html`)}">${esc(nameOf(a.brand, a.model))} \u06CC\u0627 ${esc(nameOf(b.brand, b.model))}\u061F</a>`).join(" \xB7 ")}</p>` : ""}
${sameBand.length ? `<h2>\u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0647\u0645\u200C\u0642\u06CC\u0645\u062A (${esc(band.short)})</h2><div class="grid">${sameBand.map((x) => `<a href="${U(`cars/${slugOf(x.brand, x.model)}.html`)}"><b>${esc(nameOf(x.brand, x.model))}</b><br><span class="muted">\u0645\u0639\u0645\u0648\u0644\u0627\u064B ${price(x.typ)} \xB7 ${fa(x.n)} \u0622\u06AF\u0647\u06CC</span></a>`).join("")}</div><p><a href="${U(`budget/${band.k}.html`)}">\u0647\u0645\u0647\u0654 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC ${esc(band.fa)}</a></p>` : ""}
${brandMates.length ? `<h2>\u0645\u062F\u0644\u200C\u0647\u0627\u06CC \u062F\u06CC\u06AF\u0631 ${esc(brandFa(m2.brand))}</h2><p>${brandMates.map((x) => `<a href="${U(`cars/${slugOf(x.brand, x.model)}.html`)}">${esc(nameOf(x.brand, x.model))}</a>`).join(" \xB7 ")}</p>` : ""}
${faqHtml(qa)}`;
  const ld = [
    {
      "@type": ["Product", "Car"],
      "@id": U(`cars/${slug}.html#car`),
      name: t,
      brand: { "@type": "Brand", name: brandFa(m2.brand) },
      model: modelFa(m2.brand, m2.model),
      category: "Used cars",
      description: desc,
      image: OG_IMG,
      vehicleModelDate: String(m2.yMax),
      offers: { "@type": "AggregateOffer", priceCurrency: "IRR", lowPrice: m2.lo * 10, highPrice: m2.hi * 10, offerCount: m2.n, availability: "https://schema.org/InStock", url: U(`cars/${slug}.html`) }
    },
    {
      "@type": "Dataset",
      name: `\u0642\u06CC\u0645\u062A ${t} \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A`,
      description: `\u0645\u06CC\u0627\u0646\u0647 \u0648 \u0686\u0627\u0631\u06A9\u200C\u0647\u0627\u06CC \u0642\u06CC\u0645\u062A ${t} \u0627\u0632 ${m2.n} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u062F\u0631 ${today}`,
      creator: { "@id": ORG["@id"] },
      dateModified: today,
      license: "https://creativecommons.org/licenses/by/4.0/",
      isAccessibleForFree: true,
      variableMeasured: ["median price (Toman)", "25th percentile", "75th percentile", "listing count"],
      distribution: { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${API}/models/${m2.brand}/${m2.model}` }
    },
    faqLd(qa)
  ];
  await write(`cars/${slug}.html`, title, desc, [HOME, { name: brandFa(m2.brand), url: U(`cars/brand-${m2.brand}.html`) }, { name: t, url: U(`cars/${slug}.html`) }], body, ld, "0.8");
}
var brands = [...new Set(models.map((m2) => m2.brand))];
for (const b of brands) {
  const ms = models.filter((m2) => m2.brand === b);
  const name = brandFa(b);
  const n = ms.reduce((s, m2) => s + m2.n, 0);
  const desc = `\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 \u0647\u0645\u0647\u0654 \u0645\u062F\u0644\u200C\u0647\u0627\u06CC ${name} \u062F\u0631 \u0628\u0627\u0632\u0627\u0631 \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647: ${ms.slice(0, 5).map((m2) => modelFa(m2.brand, m2.model)).join("\u060C ")} \u0648 \u2026 \u0628\u0631 \u0627\u0633\u0627\u0633 ${fa(n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644.`;
  const body = `<h1>\u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC ${esc(name)} \u0627\u0645\u0631\u0648\u0632</h1><p>${fa(ms.length)} \u0645\u062F\u0644 ${esc(name)} \u0628\u0627 ${fa(n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644. \u0631\u0648\u06CC \u0647\u0631 \u0645\u062F\u0644 \u0628\u0632\u0646\u06CC\u062F \u062A\u0627 \u0642\u06CC\u0645\u062A \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A \u0631\u0627 \u0628\u0628\u06CC\u0646\u06CC\u062F.</p>
<div class="card"><table><tr><th>\u0645\u062F\u0644</th><th>\u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644</th><th>\u0627\u0632</th><th>\u0622\u06AF\u0647\u06CC</th></tr>${ms.map((m2) => `<tr><td><a href="${U(`cars/${slugOf(m2.brand, m2.model)}.html`)}">${esc(nameOf(m2.brand, m2.model))}</a></td><td>${price(m2.typ)}</td><td>${price(m2.entry)} (${yr(m2.brand, m2.entryYear)})</td><td>${fa(m2.n)}</td></tr>`).join("")}</table></div>
<a class="cta" href="${start(`q_${b}`, `seo_b_${b}`)}">\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(name)} \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</a>`;
  await write(
    `cars/brand-${b}.html`,
    `\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC ${name} \u2014 \u0647\u0645\u0647\u0654 \u0645\u062F\u0644\u200C\u0647\u0627 | \u0642\u06CC\u0645\u062A \u0628\u0627\u0632\u0627\u0631`,
    desc,
    [HOME, { name, url: U(`cars/brand-${b}.html`) }],
    body,
    [{ "@type": "ItemList", name: `\u0645\u062F\u0644\u200C\u0647\u0627\u06CC ${name}`, itemListElement: ms.map((m2, i) => ({ "@type": "ListItem", position: i + 1, url: U(`cars/${slugOf(m2.brand, m2.model)}.html`), name: nameOf(m2.brand, m2.model) })) }],
    "0.6"
  );
}
for (const c of cities) {
  const name = CITY_FA[c.city];
  const ms = cityModels.filter((x) => x.city === c.city).sort((a, b) => b.n - a.n);
  const ads = cityLatest.filter((x) => x.city === c.city).slice(0, 8);
  const src = `seo_city_${c.city}`.slice(0, 30);
  const region = c.city === "gilan" || c.city === "mazandaran" || c.city === "golestan";
  const title = `\u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648 \u062F\u0631 ${name} \u0627\u0645\u0631\u0648\u0632 \u2014 ${fa(c.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 | \u062E\u0631\u06CC\u062F \u0648 \u0641\u0631\u0648\u0634 \u0645\u0627\u0634\u06CC\u0646 ${name}`;
  const desc = `\u062E\u0631\u06CC\u062F \u0648 \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648 \u062F\u0631 ${name}: ${fa(c.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u0627\u0645\u0631\u0648\u0632 \u0628\u0627 \u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A ${price(c.median)} \u062A\u0648\u0645\u0627\u0646\u060C \u067E\u0631\u0622\u06AF\u0647\u06CC\u200C\u062A\u0631\u06CC\u0646 \u0645\u062F\u0644\u200C\u0647\u0627${ms.length ? ` (${ms.slice(0, 3).map((x) => modelFa(x.brand, x.model)).join("\u060C ")})` : ""} \u0648 \u062A\u0627\u0632\u0647\u200C\u062A\u0631\u06CC\u0646 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627.`;
  const qa = [
    [`\u062F\u0631 ${name} \u0686\u0646\u062F \u0622\u06AF\u0647\u06CC \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648 \u0647\u0633\u062A\u061F`, `\u0627\u0645\u0631\u0648\u0632 ${fa(c.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648${region ? ` \u062F\u0631 \u0627\u0633\u062A\u0627\u0646 ${name}` : ` \u062F\u0631 ${name}`} \u0627\u0632 \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648 \u062C\u0645\u0639\u200C\u0622\u0648\u0631\u06CC \u0634\u062F\u0647 \u0627\u0633\u062A.`],
    [`\u067E\u0631\u0622\u06AF\u0647\u06CC\u200C\u062A\u0631\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u0647\u0627 \u062F\u0631 ${name} \u06A9\u062F\u0627\u0645\u200C\u0627\u0646\u062F\u061F`, ms.length ? ms.slice(0, 5).map((x) => `${nameOf(x.brand, x.model)} (${x.n} \u0622\u06AF\u0647\u06CC\u060C \u0645\u06CC\u0627\u0646\u0647 ${price(x.median)} \u062A\u0648\u0645\u0627\u0646)`).join("\u061B ") + "." : "\u062F\u0627\u062F\u0647 \u06A9\u0627\u0641\u06CC \u0646\u06CC\u0633\u062A."],
    [`\u0686\u0637\u0648\u0631 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u062A\u0627\u0632\u0647\u0654 ${name} \u0631\u0627 \u0632\u0648\u062F\u062A\u0631 \u0628\u0628\u06CC\u0646\u0645\u061F`, `\u062F\u0631 \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 @${BOT} \u0634\u0647\u0631 ${name} \u0648 \u0645\u0627\u0634\u06CC\u0646 \u0645\u0648\u0631\u062F\u0646\u0638\u0631 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F \u0648 \xAB\u0647\u0634\u062F\u0627\u0631\xBB \u0628\u0633\u0627\u0632\u06CC\u062F\u061B \u0622\u06AF\u0647\u06CC \u062A\u0627\u0632\u0647 \u0647\u0645\u0627\u0646 \u0644\u062D\u0638\u0647 \u0645\u06CC\u200C\u0631\u0633\u062F.`]
  ];
  const body = `<h1>\u0642\u06CC\u0645\u062A \u0648 \u0622\u06AF\u0647\u06CC \u062E\u0648\u062F\u0631\u0648 \u062F\u0631 ${esc(name)}</h1>
<div class="kpi"><div><span class="muted">\u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644</span><b>${fa(c.n)}</b></div><div><span class="muted">\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A</span><b>${price(c.median)}</b></div><div><span class="muted">\u0632\u06CC\u0631 \u0642\u06CC\u0645\u062A \u0628\u0627\u0632\u0627\u0631</span><b>${fa(c.deals)}</b></div></div>
<div class="card"><b>\u{1F514} \u0622\u06AF\u0647\u06CC \u062A\u0627\u0632\u0647\u0654 ${esc(name)} \u0631\u0627 \u0647\u0645\u0627\u0646 \u0644\u062D\u0638\u0647 \u0628\u06AF\u06CC\u0631\u06CC\u062F</b><p class="muted">\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(name)} \u0627\u0632 \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u06CC \u0645\u062D\u0644\u06CC\u060C \u06CC\u06A9\u200C\u062C\u0627 \u0648 \u0628\u0627 \u0645\u0642\u0627\u06CC\u0633\u0647\u0654 \u0642\u06CC\u0645\u062A \u0628\u0627\u0632\u0627\u0631.</p>
<a class="cta" href="${start(`city_${c.city}`, src)}">\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(name)} \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</a> ${BANDS.slice(0, 4).map((b) => `<a class="cta alt" href="${start(`budget_${b.bot}_${c.city}`, src)}">${esc(b.short)}</a>`).join(" ")}</div>
${ms.length ? `<h2>\u067E\u0631\u0622\u06AF\u0647\u06CC\u200C\u062A\u0631\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u0647\u0627 \u062F\u0631 ${esc(name)}</h2><div class="card"><table><tr><th>\u0645\u062F\u0644</th><th>\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A \u062F\u0631 ${esc(name)}</th><th>\u0622\u06AF\u0647\u06CC</th></tr>${ms.map((x) => {
    const mm = modelByKey.get(`${x.brand}/${x.model}`);
    return `<tr><td>${mm ? `<a href="${U(`cars/${slugOf(x.brand, x.model)}.html`)}">${esc(nameOf(x.brand, x.model))}</a>` : esc(nameOf(x.brand, x.model))}</td><td>${price(x.median)}</td><td>${fa(x.n)}</td></tr>`;
  }).join("")}</table></div>` : ""}
${ads.length ? `<h2>\u062A\u0627\u0632\u0647\u200C\u062A\u0631\u06CC\u0646 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627</h2><div class="card"><table><tr><th>\u062E\u0648\u062F\u0631\u0648</th><th>\u0633\u0627\u0644</th><th>\u06A9\u0627\u0631\u06A9\u0631\u062F</th><th>\u0642\u06CC\u0645\u062A</th></tr>${ads.map((a) => `<tr><td><a href="${start(`ad_${a.id}`, src)}" rel="nofollow">${esc(a.brand ? nameOf(a.brand, a.model) : (a.title_fa ?? "\u062E\u0648\u062F\u0631\u0648").slice(0, 40))}</a>${a.market_pct != null && (a.market_n ?? 0) >= 5 && a.market_pct <= -10 ? " \u{1F525}" : ""}</td><td>${a.year_g ? a.year_sh ? fa(a.year_sh) : fa(a.year_g) : "\u2014"}</td><td>${a.mileage_km != null ? faNum(a.mileage_km) : "\u2014"}</td><td>${price(a.price_toman)}</td></tr>`).join("")}</table><p class="muted">\u{1F525} = \u062D\u062F\u0627\u0642\u0644 \u06F1\u06F0\u066A \u0632\u06CC\u0631 \u0645\u06CC\u0627\u0646\u0647\u0654 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0645\u0634\u0627\u0628\u0647. \u062A\u0645\u0627\u0633 \u0648 \u062C\u0632\u0626\u06CC\u0627\u062A \u062F\u0631 \u0631\u0628\u0627\u062A.</p></div>` : ""}
${localsIn(c.city).length ? `<p>\u{1F4CD} ${localsIn(c.city).map((l) => `<a href="${U(`local/${localSlug(l.brand, l.model, l.city)}.html`)}">\u0642\u06CC\u0645\u062A ${esc(nameOf(l.brand, l.model))} \u062F\u0631 ${esc(name)}</a>`).join(" \xB7 ")}</p>` : ""}
<h2>\u0634\u0647\u0631\u0647\u0627\u06CC \u062F\u06CC\u06AF\u0631</h2><p>${cities.filter((x) => x.city !== c.city).map((x) => `<a href="${U(`cities/${x.city}.html`)}">${esc(CITY_FA[x.city])}</a>`).join(" \xB7 ")}</p>
<p><a href="${U("guides/safety.html")}">\u0646\u06A9\u0627\u062A \u0627\u0645\u0646\u06CC\u062A\u06CC \u062E\u0631\u06CC\u062F \u062E\u0648\u062F\u0631\u0648</a> \xB7 <a href="${U("guides/used-car-checklist.html")}">\u0686\u06A9\u200C\u0644\u06CC\u0633\u062A \u0628\u0627\u0632\u062F\u06CC\u062F</a></p>
${faqHtml(qa)}`;
  await write(`cities/${c.city}.html`, title, desc, [HOME, { name: "\u0634\u0647\u0631\u0647\u0627", url: U("cities/") }, { name, url: U(`cities/${c.city}.html`) }], body, [
    { "@type": "CollectionPage", name: title, about: { "@type": "Place", name }, mainEntity: { "@type": "ItemList", numberOfItems: c.n, itemListElement: ms.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: nameOf(x.brand, x.model), ...modelByKey.has(`${x.brand}/${x.model}`) ? { url: U(`cars/${slugOf(x.brand, x.model)}.html`) } : {} })) } },
    { "@type": "AggregateOffer", name: `\u0622\u06AF\u0647\u06CC \u062E\u0648\u062F\u0631\u0648 \u062F\u0631 ${name}`, priceCurrency: "IRR", offerCount: c.n, lowPrice: Math.min(...ms.length ? ms.map((x) => x.median) : [c.median]) * 10, highPrice: Math.max(...ms.length ? ms.map((x) => x.median) : [c.median]) * 10 },
    faqLd(qa)
  ], "0.7");
}
await write(
  "cities/index.html",
  "\u0642\u06CC\u0645\u062A \u0648 \u0622\u06AF\u0647\u06CC \u062E\u0648\u062F\u0631\u0648 \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0634\u0647\u0631 \u2014 \u0631\u0634\u062A\u060C \u0627\u0646\u0632\u0644\u06CC\u060C \u0644\u0627\u0647\u06CC\u062C\u0627\u0646\u060C \u062A\u0647\u0631\u0627\u0646\u060C \u0645\u0627\u0632\u0646\u062F\u0631\u0627\u0646",
  `\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648 \u062F\u0631 ${cities.map((c) => CITY_FA[c.city]).join("\u060C ")} \u0628\u0627 \u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A \u0648 \u067E\u0631\u0622\u06AF\u0647\u06CC\u200C\u062A\u0631\u06CC\u0646 \u0645\u062F\u0644\u200C\u0647\u0627.`,
  [HOME, { name: "\u0634\u0647\u0631\u0647\u0627", url: U("cities/") }],
  `<h1>\u0622\u06AF\u0647\u06CC \u0648 \u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648 \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0634\u0647\u0631</h1><div class="grid">${cities.map((c) => `<a href="${U(`cities/${c.city}.html`)}"><b>${esc(CITY_FA[c.city])}</b><br><span class="muted">${fa(c.n)} \u0622\u06AF\u0647\u06CC \xB7 \u0645\u06CC\u0627\u0646\u0647 ${price(c.median)}</span></a>`).join("")}</div>`,
  [{ "@type": "ItemList", itemListElement: cities.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: U(`cities/${c.city}.html`), name: CITY_FA[c.city] })) }],
  "0.7"
);
for (const b of BANDS) {
  const ms = bandModels(b).map((m2) => {
    const rows = m2.rs.filter((r) => r.median >= b.min && r.median < b.max);
    return { m: m2, rows, n: rows.reduce((s, r) => s + r.n, 0) };
  }).filter((x) => x.n >= 1).sort((a, c) => c.n - a.n).slice(0, 25);
  if (!ms.length) continue;
  const title = `\u0628\u0647\u062A\u0631\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u0647\u0627 \u0628\u0627 \u0628\u0648\u062F\u062C\u0647\u0654 ${b.fa} \u2014 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632`;
  const desc = `\u0628\u0627 ${b.fa} \u0686\u0647 \u0645\u0627\u0634\u06CC\u0646\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F \u062E\u0631\u06CC\u062F\u061F ${fa(ms.length)} \u0645\u062F\u0644 \u067E\u0631\u0622\u06AF\u0647\u06CC \u062F\u0631 \u0627\u06CC\u0646 \u0628\u0627\u0632\u0647 \u0628\u0627 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A \u0648 \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644: ${ms.slice(0, 5).map((x) => modelFa(x.m.brand, x.m.model)).join("\u060C ")}.`;
  const qa = [
    [`\u0628\u0627 ${b.fa} \u0686\u0647 \u0645\u0627\u0634\u06CC\u0646\u06CC \u0628\u062E\u0631\u0645\u061F`, `\u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644 \u0627\u0645\u0631\u0648\u0632\u060C \u067E\u0631\u0622\u06AF\u0647\u06CC\u200C\u062A\u0631\u06CC\u0646 \u0645\u062F\u0644\u200C\u0647\u0627 \u062F\u0631 \u0627\u06CC\u0646 \u0628\u0627\u0632\u0647 ${ms.slice(0, 5).map((x) => nameOf(x.m.brand, x.m.model)).join("\u060C ")} \u0647\u0633\u062A\u0646\u062F. \u067E\u0631\u0622\u06AF\u0647\u06CC \u0628\u0648\u062F\u0646 \u06CC\u0639\u0646\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u0648 \u0686\u0627\u0646\u0647\u200C\u0632\u0646\u06CC \u0631\u0627\u062D\u062A\u200C\u062A\u0631 \u0648 \u0641\u0631\u0648\u0634 \u062F\u0648\u0628\u0627\u0631\u0647\u0654 \u0633\u0627\u062F\u0647\u200C\u062A\u0631.`],
    [`\u06A9\u062F\u0627\u0645 \u0633\u0627\u0644\u200C\u0647\u0627 \u062F\u0631 \u0627\u06CC\u0646 \u0628\u0648\u062F\u062C\u0647 \u0642\u0631\u0627\u0631 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u0646\u062F\u061F`, ms.slice(0, 5).map((x) => `${nameOf(x.m.brand, x.m.model)}: ${x.rows.map((r) => yr(x.m.brand, r.year_g)).slice(0, 4).join("\u060C ")}`).join("\u061B ") + "."],
    ["\u0627\u06CC\u0646 \u0641\u0647\u0631\u0633\u062A \u0686\u0637\u0648\u0631 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F\u0647\u061F", "\u0627\u0632 \u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644 \u0647\u0631 \u0645\u062F\u0644 \u0648 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A\u061B \u0641\u0642\u0637 \u0633\u0627\u0644\u200C\u0647\u0627\u06CC\u06CC \u0622\u0645\u062F\u0647\u200C\u0627\u0646\u062F \u06A9\u0647 \u0645\u06CC\u0627\u0646\u0647\u200C\u0634\u0627\u0646 \u062F\u0631 \u0627\u06CC\u0646 \u0628\u0627\u0632\u0647 \u0627\u0633\u062A. \u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u062E\u0631\u06CC\u062F \u0646\u06CC\u0633\u062A \u0648 \u062C\u0627\u06CC \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u0631\u0627 \u0646\u0645\u06CC\u200C\u06AF\u06CC\u0631\u062F."]
  ];
  const body = `<h1>${esc(title)}</h1><p>${esc(desc)}</p>
<div class="card"><table><tr><th>\u0645\u062F\u0644</th><th>\u0633\u0627\u0644\u200C\u0647\u0627\u06CC \u062F\u0631 \u0627\u06CC\u0646 \u0628\u0648\u062F\u062C\u0647</th><th>\u0645\u06CC\u0627\u0646\u0647</th><th>\u0622\u06AF\u0647\u06CC</th></tr>${ms.map((x) => `<tr><td><a href="${U(`cars/${slugOf(x.m.brand, x.m.model)}.html`)}">${esc(nameOf(x.m.brand, x.m.model))}</a></td><td>${x.rows.map((r) => yr(x.m.brand, r.year_g)).slice(0, 5).join("\u060C ")}</td><td>${price(Math.min(...x.rows.map((r) => r.median)))}${x.rows.length > 1 ? ` \u062A\u0627 ${price(Math.max(...x.rows.map((r) => r.median)))}` : ""}</td><td>${fa(x.n)}</td></tr>`).join("")}</table></div>
<a class="cta" href="${start(`budget_${b.bot}`, `seo_budget_${b.bot}`)}">\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(b.short)} \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645 (\u0628\u0647\u062A\u0631\u06CC\u0646 \u0646\u0633\u0628\u062A \u0628\u0647 \u0628\u0627\u0632\u0627\u0631)</a>
<h2>\u0628\u0648\u062F\u062C\u0647\u200C\u0647\u0627\u06CC \u062F\u06CC\u06AF\u0631</h2><p>${BANDS.filter((x) => x.k !== b.k).map((x) => `<a href="${U(`budget/${x.k}.html`)}">${esc(x.fa)}</a>`).join(" \xB7 ")}</p>
${faqHtml(qa)}`;
  await write(`budget/${b.k}.html`, title, desc, [HOME, { name: "\u062E\u0631\u06CC\u062F \u0628\u0627 \u0628\u0648\u062F\u062C\u0647", url: U("budget/") }, { name: b.fa, url: U(`budget/${b.k}.html`) }], body, [
    { "@type": "Article", headline: title, dateModified: today, author: { "@id": ORG["@id"] }, publisher: { "@id": ORG["@id"] }, image: OG_IMG },
    { "@type": "ItemList", itemListElement: ms.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: U(`cars/${slugOf(x.m.brand, x.m.model)}.html`), name: nameOf(x.m.brand, x.m.model) })) },
    faqLd(qa)
  ], "0.7");
}
await write(
  "budget/index.html",
  "\u062E\u0631\u06CC\u062F \u062E\u0648\u062F\u0631\u0648 \u0628\u0627 \u0628\u0648\u062F\u062C\u0647 \u2014 \u0632\u06CC\u0631 \u06F5\u06F0\u06F0 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0627 \u0628\u0627\u0644\u0627\u06CC \u06F8 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F",
  "\u0628\u0627 \u0647\u0631 \u0628\u0648\u062F\u062C\u0647 \u0686\u0647 \u0645\u0627\u0634\u06CC\u0646\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F \u062E\u0631\u06CC\u062F\u061F \u0641\u0647\u0631\u0633\u062A \u0645\u062F\u0644\u200C\u0647\u0627 \u0648 \u0633\u0627\u0644\u200C\u0647\u0627 \u0627\u0632 \u0631\u0648\u06CC \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC \u0627\u0645\u0631\u0648\u0632.",
  [HOME, { name: "\u062E\u0631\u06CC\u062F \u0628\u0627 \u0628\u0648\u062F\u062C\u0647", url: U("budget/") }],
  `<h1>\u062E\u0631\u06CC\u062F \u062E\u0648\u062F\u0631\u0648 \u0628\u0627 \u0628\u0648\u062F\u062C\u0647</h1><div class="grid">${BANDS.filter((b) => bandModels(b).length).map((b) => `<a href="${U(`budget/${b.k}.html`)}"><b>${esc(b.fa)}</b><br><span class="muted">${fa(bandModels(b).length)} \u0645\u062F\u0644</span></a>`).join("")}</div>`,
  [{ "@type": "ItemList", itemListElement: BANDS.filter((b) => bandModels(b).length).map((b, i) => ({ "@type": "ListItem", position: i + 1, url: U(`budget/${b.k}.html`), name: b.fa })) }],
  "0.6"
);
for (const [a, b] of pairs) {
  const ta = nameOf(a.brand, a.model), tb = nameOf(b.brand, b.model);
  const ca = tco(a.typ, { brand: a.brand, model: a.model, domestic: isDomestic(a.brand) }), cb = tco(b.typ, { brand: b.brand, model: b.model, domestic: isDomestic(b.brand) });
  const title = `\u0645\u0642\u0627\u06CC\u0633\u0647\u0654 ${ta} \u0648 ${tb} \u2014 \u0642\u06CC\u0645\u062A\u060C \u0633\u0627\u0644\u060C \u062A\u0639\u062F\u0627\u062F \u0622\u06AF\u0647\u06CC \u0648 \u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC`;
  const desc = `${ta} \u06CC\u0627 ${tb}\u061F \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 ${price(a.typ)} \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 ${price(b.typ)} \u062A\u0648\u0645\u0627\u0646\u060C ${fa(a.n)} \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 ${fa(b.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u0648 \u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0633\u0627\u0644\u0627\u0646\u0647.`;
  const row = (k, x, y) => `<tr><td>${k}</td><td>${x}</td><td>${y}</td></tr>`;
  const qa = [
    [`${ta} \u0628\u0647\u062A\u0631 \u0627\u0633\u062A \u06CC\u0627 ${tb}\u061F`, `\u0627\u0632 \u0646\u0638\u0631 \u0628\u0627\u0632\u0627\u0631: ${ta} \u0628\u0627 ${a.n} \u0622\u06AF\u0647\u06CC \u0648 \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 ${price(a.typ)} \u062A\u0648\u0645\u0627\u0646\u060C \u0648 ${tb} \u0628\u0627 ${b.n} \u0622\u06AF\u0647\u06CC \u0648 \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 ${price(b.typ)} \u062A\u0648\u0645\u0627\u0646. \u0645\u062F\u0644 \u067E\u0631\u0622\u06AF\u0647\u06CC\u200C\u062A\u0631 \u0627\u0646\u062A\u062E\u0627\u0628 \u0648 \u0641\u0631\u0648\u0634 \u062F\u0648\u0628\u0627\u0631\u0647\u0654 \u0631\u0627\u062D\u062A\u200C\u062A\u0631\u06CC \u062F\u0627\u0631\u062F\u061B \u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0633\u0627\u0644\u0627\u0646\u0647 \u062D\u062F\u0648\u062F ${price(ca.total_year)} \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 ${price(cb.total_year)} \u062A\u0648\u0645\u0627\u0646 \u062A\u062E\u0645\u06CC\u0646 \u0632\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0647\u0627\u06CC\u06CC \u0628\u0647 \u0648\u0636\u0639\u06CC\u062A \u0641\u0646\u06CC \u0647\u0645\u0627\u0646 \u062E\u0648\u062F\u0631\u0648 \u0648 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u0628\u0633\u062A\u06AF\u06CC \u062F\u0627\u0631\u062F.`],
    [`\u06A9\u062F\u0627\u0645 \u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631 \u0627\u0633\u062A\u061F`, `${a.typ <= b.typ ? ta : tb} \u062F\u0631 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0627\u0645\u0631\u0648\u0632 \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 \u067E\u0627\u06CC\u06CC\u0646\u200C\u062A\u0631\u06CC \u062F\u0627\u0631\u062F (${price(Math.min(a.typ, b.typ))} \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 ${price(Math.max(a.typ, b.typ))} \u062A\u0648\u0645\u0627\u0646).`]
  ];
  const body = `<h1>${esc(ta)} \u06CC\u0627 ${esc(tb)}\u061F</h1><p>\u0645\u0642\u0627\u06CC\u0633\u0647 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644 \u0627\u0645\u0631\u0648\u0632 (\u0646\u0647 \u0645\u0634\u062E\u0635\u0627\u062A \u06A9\u0627\u0631\u062E\u0627\u0646\u0647).</p>
<div class="card"><table><tr><th></th><th><a href="${U(`cars/${slugOf(a.brand, a.model)}.html`)}">${esc(ta)}</a></th><th><a href="${U(`cars/${slugOf(b.brand, b.model)}.html`)}">${esc(tb)}</a></th></tr>
${row("\u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644", price(a.typ), price(b.typ))}${row("\u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631\u06CC\u0646 \u0633\u0627\u0644 (\u0645\u06CC\u0627\u0646\u0647)", `${yr(a.brand, a.entryYear)} \xB7 ${price(a.entry)}`, `${yr(b.brand, b.entryYear)} \xB7 ${price(b.entry)}`)}
${row("\u0628\u0627\u0632\u0647\u0654 \u0645\u0646\u0637\u0642\u06CC", `${price(a.lo)} \u2013 ${price(a.hi)}`, `${price(b.lo)} \u2013 ${price(b.hi)}`)}${row("\u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644", fa(a.n), fa(b.n))}${row("\u0633\u0627\u0644\u200C\u0647\u0627\u06CC \u0645\u0648\u062C\u0648\u062F", `${yr(a.brand, a.yMin)} \u062A\u0627 ${yr(a.brand, a.yMax)}`, `${yr(b.brand, b.yMin)} \u062A\u0627 ${yr(b.brand, b.yMax)}`)}
${row("\u0645\u0635\u0631\u0641 \u062A\u0642\u0631\u06CC\u0628\u06CC (\u0644\u06CC\u062A\u0631/\u06F1\u06F0\u06F0km)", FUEL_L100[a.k] ? fa(FUEL_L100[a.k]) : "\u2014", FUEL_L100[b.k] ? fa(FUEL_L100[b.k]) : "\u2014")}${row("\u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0633\u0627\u0644\u0627\u0646\u0647 (\u062A\u062E\u0645\u06CC\u0646)", price(ca.total_year), price(cb.total_year))}
</table></div>
<a class="cta" href="${start(`q_${a.brand}_${a.model}`, "seo_cmp")}">\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(ta)}</a> <a class="cta alt" href="${start(`q_${b.brand}_${b.model}`, "seo_cmp")}">\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(tb)}</a>
<p class="muted">\u062F\u0631 \u0631\u0628\u0627\u062A \u0628\u0627 \u062F\u06A9\u0645\u0647\u0654 \xAB\u2696\uFE0F \u0645\u0642\u0627\u06CC\u0633\u0647\xBB \u062A\u0627 \u06F3 \u0622\u06AF\u0647\u06CC \u0648\u0627\u0642\u0639\u06CC \u0631\u0627 \u06A9\u0646\u0627\u0631 \u0647\u0645 \u0628\u0628\u06CC\u0646\u06CC\u062F.</p>
${faqHtml(qa)}`;
  await write(`compare/${pairSlug(a, b)}.html`, title, desc, [HOME, { name: "\u0645\u0642\u0627\u06CC\u0633\u0647", url: U("compare/") }, { name: `${ta} \u06CC\u0627 ${tb}`, url: U(`compare/${pairSlug(a, b)}.html`) }], body, [
    { "@type": "ItemList", name: title, itemListElement: [a, b].map((m2, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": ["Product", "Car"], name: nameOf(m2.brand, m2.model), url: U(`cars/${slugOf(m2.brand, m2.model)}.html`), offers: { "@type": "AggregateOffer", priceCurrency: "IRR", lowPrice: m2.lo * 10, highPrice: m2.hi * 10, offerCount: m2.n } } })) },
    faqLd(qa)
  ], "0.6");
}
await write(
  "compare/index.html",
  "\u0645\u0642\u0627\u06CC\u0633\u0647\u0654 \u062E\u0648\u062F\u0631\u0648\u0647\u0627 \u2014 \u06A9\u062F\u0627\u0645 \u0628\u0647\u062A\u0631 \u0627\u0633\u062A\u061F",
  "\u0645\u0642\u0627\u06CC\u0633\u0647\u0654 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0647\u0645\u200C\u0642\u06CC\u0645\u062A \u0628\u0631 \u0627\u0633\u0627\u0633 \u0642\u06CC\u0645\u062A \u0631\u0648\u0632\u060C \u062A\u0639\u062F\u0627\u062F \u0622\u06AF\u0647\u06CC \u0648 \u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC.",
  [HOME, { name: "\u0645\u0642\u0627\u06CC\u0633\u0647", url: U("compare/") }],
  `<h1>\u0645\u0642\u0627\u06CC\u0633\u0647\u0654 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0647\u0645\u200C\u0642\u06CC\u0645\u062A</h1><div class="grid">${pairs.map(([a, b]) => `<a href="${U(`compare/${pairSlug(a, b)}.html`)}"><b>${esc(nameOf(a.brand, a.model))} \u06CC\u0627 ${esc(nameOf(b.brand, b.model))}</b><br><span class="muted">${price(a.typ)} / ${price(b.typ)}</span></a>`).join("")}</div>`,
  [{ "@type": "ItemList", itemListElement: pairs.map(([a, b], i) => ({ "@type": "ListItem", position: i + 1, url: U(`compare/${pairSlug(a, b)}.html`), name: `${nameOf(a.brand, a.model)} \u06CC\u0627 ${nameOf(b.brand, b.model)}` })) }],
  "0.5"
);
for (const l of locals) {
  const { m: m2, cm } = l;
  const t = nameOf(l.brand, l.model), cityFa = CITY_FA[l.city];
  const slug = localSlug(l.brand, l.model, l.city);
  const src = `seo_l_${l.model}_${l.city}`.slice(0, 30);
  const others = cityModels.filter((c) => c.brand === l.brand && c.model === l.model && c.city !== l.city && CITY_FA[c.city] && c.n >= 3).sort((a, b) => b.n - a.n).slice(0, 8);
  const ads = cityLatest.filter((a) => a.city === l.city && a.brand === l.brand && a.model === l.model).slice(0, 8);
  const diff = Math.round((cm.median - m2.typ) / m2.typ * 100);
  const vs = diff === 0 ? "\u0647\u0645\u200C\u0627\u0646\u062F\u0627\u0632\u0647\u0654" : `${fa(Math.abs(diff))}\u066A ${diff < 0 ? "\u067E\u0627\u06CC\u06CC\u0646\u200C\u062A\u0631 \u0627\u0632" : "\u0628\u0627\u0644\u0627\u062A\u0631 \u0627\u0632"}`;
  const title = `\u0642\u06CC\u0645\u062A ${t} \u062F\u0631 ${cityFa} \u0627\u0645\u0631\u0648\u0632 \u2014 ${fa(cm.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 | \u0645\u06CC\u0627\u0646\u0647 ${price(cm.median)}`;
  const desc = `\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 ${t} \u062F\u0631 ${cityFa}: \u0645\u06CC\u0627\u0646\u0647\u0654 ${fa(cm.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 ${price(cm.median)} \u062A\u0648\u0645\u0627\u0646\u061B ${vs} \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 \u06A9\u0644 \u0628\u0627\u0632\u0627\u0631 (${price(m2.typ)}). \u0642\u06CC\u0645\u062A \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A \u0648 \u062A\u0627\u0632\u0647\u200C\u062A\u0631\u06CC\u0646 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${t} ${cityFa}.`;
  const qa = [
    [`\u0642\u06CC\u0645\u062A ${t} \u062F\u0631 ${cityFa} \u0686\u0646\u062F \u0627\u0633\u062A\u061F`, `\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A ${fa(cm.n)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 ${t} \u062F\u0631 ${cityFa} \u0627\u0645\u0631\u0648\u0632 ${price(cm.median)} \u062A\u0648\u0645\u0627\u0646 \u0627\u0633\u062A\u061B \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 \u0627\u06CC\u0646 \u0645\u062F\u0644 \u062F\u0631 \u06A9\u0644 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627 ${price(m2.typ)} \u062A\u0648\u0645\u0627\u0646 \u0627\u0633\u062A. \u0642\u06CC\u0645\u062A \u062F\u0642\u06CC\u0642 \u0628\u0647 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A \u0648 \u06A9\u0627\u0631\u06A9\u0631\u062F \u0628\u0633\u062A\u06AF\u06CC \u062F\u0627\u0631\u062F.`],
    [`${t} \u062F\u0631 ${cityFa} \u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631 \u0627\u0633\u062A \u06CC\u0627 \u0634\u0647\u0631\u0647\u0627\u06CC \u062F\u06CC\u06AF\u0631\u061F`, others.length ? `\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A \u062F\u0631 ${cityFa} ${price(cm.median)} \u0648 \u062F\u0631 ${others.slice(0, 3).map((o) => `${CITY_FA[o.city]} ${price(o.median)}`).join("\u060C ")} \u062A\u0648\u0645\u0627\u0646 \u0627\u0633\u062A. \u062A\u0631\u06A9\u06CC\u0628 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627 \u062F\u0631 \u0647\u0631 \u0634\u0647\u0631 \u0641\u0631\u0642 \u062F\u0627\u0631\u062F\u060C \u067E\u0633 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0631\u0627 \u0628\u0627 \u0633\u0627\u0644 \u06CC\u06A9\u0633\u0627\u0646 \u0627\u0646\u062C\u0627\u0645 \u062F\u0647\u06CC\u062F.` : `\u062F\u0627\u062F\u0647\u0654 \u06A9\u0627\u0641\u06CC \u0627\u0632 \u0634\u0647\u0631\u0647\u0627\u06CC \u062F\u06CC\u06AF\u0631 \u0646\u06CC\u0633\u062A.`],
    [`\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u062A\u0627\u0632\u0647\u0654 ${t} \u062F\u0631 ${cityFa} \u0631\u0627 \u06A9\u062C\u0627 \u0628\u0628\u06CC\u0646\u0645\u061F`, `\u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 @${BOT} \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u06CC ${cityFa} \u0631\u0627 \u06CC\u06A9\u200C\u062C\u0627 \u0645\u06CC\u200C\u06AF\u0631\u062F\u062F \u0648 \u0622\u06AF\u0647\u06CC \u062A\u0627\u0632\u0647 \u0631\u0627 \u0647\u0645\u0627\u0646 \u0644\u062D\u0638\u0647 \u062E\u0628\u0631 \u0645\u06CC\u200C\u062F\u0647\u062F.`]
  ];
  const body = `<h1>\u0642\u06CC\u0645\u062A ${esc(t)} \u062F\u0631 ${esc(cityFa)} \u0627\u0645\u0631\u0648\u0632</h1>
<p>\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A <b>${esc(t)}</b> \u062F\u0631 <b>${fa(cm.n)}</b> \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 ${esc(cityFa)}\u060C \u0627\u0632 \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC \u0645\u062D\u0644\u06CC.</p>
<div class="kpi"><div><span class="muted">\u0645\u06CC\u0627\u0646\u0647 \u062F\u0631 ${esc(cityFa)}</span><b>${price(cm.median)}</b></div><div><span class="muted">\u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u062F\u0631 ${esc(cityFa)}</span><b>${fa(cm.n)}</b></div><div><span class="muted">\u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 \u06A9\u0644 \u0628\u0627\u0632\u0627\u0631</span><b>${price(m2.typ)}</b></div><div><span class="muted">${esc(cityFa)} \u0646\u0633\u0628\u062A \u0628\u0647 \u06A9\u0644</span><b>${diff === 0 ? "\u0628\u0631\u0627\u0628\u0631" : `${diff < 0 ? "\u25BC" : "\u25B2"} ${fa(Math.abs(diff))}\u066A`}</b></div></div>
<div class="card"><b>\u{1F514} \u0622\u06AF\u0647\u06CC \u062A\u0627\u0632\u0647\u0654 ${esc(t)} ${esc(cityFa)} \u0631\u0627 \u0647\u0645\u0627\u0646 \u0644\u062D\u0638\u0647 \u0628\u06AF\u06CC\u0631\u06CC\u062F</b>
<p class="muted">\u062F\u0631 \u0631\u0628\u0627\u062A\u060C \u0634\u0647\u0631 ${esc(cityFa)} \u0648 ${esc(t)} \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F\u061B \u0642\u06CC\u0645\u062A \u0647\u0631 \u0622\u06AF\u0647\u06CC \u0628\u0627 \u0628\u0627\u0632\u0627\u0631 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.</p>
<a class="cta" href="${start(`q_${l.brand}_${l.model}`, src)}">\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(t)} \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</a> <a class="cta alt" href="${start(`city_${l.city}`, src)}">\u0647\u0645\u0647\u0654 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(cityFa)}</a></div>
<h2>\u0642\u06CC\u0645\u062A ${esc(t)} \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A</h2><div class="card"><table><tr><th>\u0633\u0627\u0644 \u0633\u0627\u062E\u062A</th><th>\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A (\u062A\u0648\u0645\u0627\u0646)</th><th>\u0628\u0627\u0632\u0647\u0654 \u0645\u0646\u0637\u0642\u06CC</th><th>\u0622\u06AF\u0647\u06CC</th></tr>
${m2.rs.filter((r) => r.n >= 2).slice(0, 15).map((r) => `<tr><td>${yr(l.brand, r.year_g)}</td><td><b>${price(r.median)}</b></td><td>${price(r.p25)} \u062A\u0627 ${price(r.p75)}</td><td>${fa(r.n)}</td></tr>`).join("\n")}
</table><p class="muted">\u062C\u062F\u0648\u0644 \u0633\u0627\u0644\u200C\u0647\u0627 \u0627\u0632 \u0647\u0645\u0647\u0654 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644 (\u06AF\u06CC\u0644\u0627\u0646\u060C \u0645\u0627\u0632\u0646\u062F\u0631\u0627\u0646\u060C \u062A\u0647\u0631\u0627\u0646 \u0648 \u0645\u0646\u0637\u0642\u0647 \u0622\u0632\u0627\u062F) \u0627\u0633\u062A\u061B \u0633\u0627\u0644\u200C\u0647\u0627\u06CC \u062A\u06A9\u200C\u0622\u06AF\u0647\u06CC \u062D\u0630\u0641 \u0634\u062F\u0647\u200C\u0627\u0646\u062F. <a href="${U(`cars/${slugOf(l.brand, l.model)}.html`)}">\u0635\u0641\u062D\u0647\u0654 \u06A9\u0627\u0645\u0644 \u0642\u06CC\u0645\u062A ${esc(t)}</a></p></div>
${ads.length ? `<h2>\u062A\u0627\u0632\u0647\u200C\u062A\u0631\u06CC\u0646 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC ${esc(t)} \u062F\u0631 ${esc(cityFa)}</h2><div class="card"><table><tr><th>\u0622\u06AF\u0647\u06CC</th><th>\u0633\u0627\u0644</th><th>\u06A9\u0627\u0631\u06A9\u0631\u062F</th><th>\u0642\u06CC\u0645\u062A</th></tr>${ads.map((a) => `<tr><td><a href="${start(`ad_${a.id}`, src)}" rel="nofollow">${esc((a.title_fa ?? t).slice(0, 40))}</a></td><td>${a.year_sh ? fa(a.year_sh) : a.year_g ? fa(a.year_g) : "\u2014"}</td><td>${a.mileage_km != null ? faNum(a.mileage_km) : "\u2014"}</td><td>${price(a.price_toman)}</td></tr>`).join("")}</table></div>` : ""}
${others.length ? `<h2>${esc(t)} \u062F\u0631 \u0634\u0647\u0631\u0647\u0627\u06CC \u062F\u06CC\u06AF\u0631</h2><div class="card"><table><tr><th>\u0634\u0647\u0631</th><th>\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A</th><th>\u0622\u06AF\u0647\u06CC</th></tr>${others.map((o) => `<tr><td><a href="${U(`cities/${o.city}.html`)}">${esc(CITY_FA[o.city])}</a></td><td>${price(o.median)}</td><td>${fa(o.n)}</td></tr>`).join("")}</table></div>` : ""}
<p><a href="${U(`cities/${l.city}.html`)}">\u0647\u0645\u0647\u0654 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC ${esc(cityFa)}</a> \xB7 <a href="${U(`budget/${bandOf(cm.median).k}.html`)}">\u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC ${esc(bandOf(cm.median).fa)}</a> \xB7 <a href="${U("guides/used-car-checklist.html")}">\u0686\u06A9\u200C\u0644\u06CC\u0633\u062A \u0628\u0627\u0632\u062F\u06CC\u062F</a> \xB7 <a href="${U("guides/safety.html")}">\u0646\u06A9\u0627\u062A \u0627\u0645\u0646\u06CC\u062A\u06CC</a></p>
<div class="card tip">\u26A0\uFE0F \u0642\u0628\u0644 \u0627\u0632 \u062E\u0631\u06CC\u062F \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u06A9\u0646\u06CC\u062F \u0648 \u067E\u06CC\u0634 \u0627\u0632 \u062F\u06CC\u062F\u0646 \u062E\u0648\u062F\u0631\u0648 \u0628\u06CC\u0639\u0627\u0646\u0647 \u0646\u062F\u0647\u06CC\u062F.</div>
${faqHtml(qa)}`;
  await write(`local/${slug}.html`, title, desc, [HOME, { name: "\u0634\u0647\u0631\u0647\u0627", url: U("cities/") }, { name: cityFa, url: U(`cities/${l.city}.html`) }, { name: `\u0642\u06CC\u0645\u062A ${t} \u062F\u0631 ${cityFa}`, url: U(`local/${slug}.html`) }], body, [
    {
      "@type": ["Product", "Car"],
      "@id": U(`local/${slug}.html#car`),
      name: `${t} \u2014 ${cityFa}`,
      brand: { "@type": "Brand", name: brandFa(l.brand) },
      model: modelFa(l.brand, l.model),
      category: "Used cars",
      description: desc,
      image: OG_IMG,
      offers: { "@type": "AggregateOffer", priceCurrency: "IRR", lowPrice: m2.lo * 10, highPrice: m2.hi * 10, offerCount: cm.n, availability: "https://schema.org/InStock", url: U(`local/${slug}.html`), areaServed: { "@type": "Place", name: cityFa } }
    },
    faqLd(qa)
  ], "0.7");
}
var SAFETY_TIPS = [
  "\u067E\u06CC\u0634 \u0627\u0632 \u062F\u06CC\u062F\u0646 \u062E\u0648\u062F\u0631\u0648 \u0648 \u0645\u062F\u0627\u0631\u06A9\u060C \u0647\u06CC\u0686 \u0628\u06CC\u0639\u0627\u0646\u0647 \u06CC\u0627 \xAB\u0647\u0632\u06CC\u0646\u0647\u0654 \u0631\u0632\u0631\u0648\xBB \u0648\u0627\u0631\u06CC\u0632 \u0646\u06A9\u0646\u06CC\u062F.",
  "\u0641\u0642\u0637 \u062D\u0636\u0648\u0631\u06CC \u0648 \u062F\u0631 \u0645\u06A9\u0627\u0646 \u0639\u0645\u0648\u0645\u06CC \u06CC\u0627 \u0645\u0631\u06A9\u0632 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u0645\u0639\u0627\u0645\u0644\u0647 \u06A9\u0646\u06CC\u062F.",
  "\u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u062E\u0644\u0627\u0641\u06CC\u060C \u062A\u0648\u0642\u06CC\u0641 \u0648 \u0627\u0635\u0627\u0644\u062A \u0633\u0646\u062F \u0631\u0627 \u0627\u0632 \u0633\u0627\u0645\u0627\u0646\u0647\u200C\u0647\u0627\u06CC \u0631\u0633\u0645\u06CC \u0628\u06AF\u06CC\u0631\u06CC\u062F.",
  "\u0642\u06CC\u0645\u062A \u062E\u06CC\u0644\u06CC \u067E\u0627\u06CC\u06CC\u0646\u200C\u062A\u0631 \u0627\u0632 \u0628\u0627\u0632\u0627\u0631 + \u0639\u062C\u0644\u0647 = \u0646\u0634\u0627\u0646\u0647\u0654 \u06A9\u0644\u0627\u0647\u200C\u0628\u0631\u062F\u0627\u0631\u06CC.",
  "\u06A9\u062F \u062A\u0623\u06CC\u06CC\u062F \u067E\u06CC\u0627\u0645\u06A9\u06CC \u06CC\u0627 \u0631\u0645\u0632 \u06A9\u0627\u0631\u062A \u0631\u0627 \u0628\u0647 \u0647\u06CC\u0686\u200C\u06A9\u0633 \u0646\u062F\u0647\u06CC\u062F.",
  "\u0642\u0648\u0644\u0646\u0627\u0645\u0647 \u0631\u0627 \u0628\u0627 \u06A9\u062F \u0645\u0644\u06CC \u0637\u0631\u0641\u06CC\u0646 \u0648 \u0634\u0631\u0637 \u0641\u0633\u062E \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F\u061B \u067E\u0631\u062F\u0627\u062E\u062A \u0645\u0631\u062D\u0644\u0647\u200C\u0627\u06CC."
];
var G = { name: "\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F", url: U("guides/") };
var guides = [
  {
    slug: "used-car-checklist",
    title: "\u0686\u06A9\u200C\u0644\u06CC\u0633\u062A \u062E\u0631\u06CC\u062F \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647 \u2014 \u06F2\u06F4 \u0646\u06A9\u062A\u0647\u0654 \u0628\u0627\u0632\u062F\u06CC\u062F \u0642\u0628\u0644 \u0627\u0632 \u0642\u0648\u0644\u0646\u0627\u0645\u0647",
    desc: "\u0686\u06A9\u200C\u0644\u06CC\u0633\u062A \u06A9\u0627\u0645\u0644 \u0628\u0627\u0632\u062F\u06CC\u062F \u062E\u0648\u062F\u0631\u0648\u06CC \u062F\u0633\u062A \u062F\u0648\u0645: \u0645\u062F\u0627\u0631\u06A9\u060C \u0628\u062F\u0646\u0647 \u0648 \u0634\u0627\u0633\u06CC\u060C \u0645\u0648\u062A\u0648\u0631 \u0648 \u06AF\u06CC\u0631\u0628\u06A9\u0633\u060C \u062C\u0644\u0648\u0628\u0646\u062F\u06CC \u0648 \u062A\u0631\u0645\u0632\u060C \u062F\u0627\u062E\u0644 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0646\u06A9\u0627\u062A \u0645\u0639\u0627\u0645\u0644\u0647.",
    body: CHECKLIST.map((s) => `<h2>${esc(s.h)}</h2><ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("") + `<p>\u0646\u06A9\u0627\u062A \u0645\u062E\u0635\u0648\u0635 \u0647\u0631 \u0645\u062F\u0644 \u062F\u0631 \u0635\u0641\u062D\u0647\u0654 \u0642\u06CC\u0645\u062A \u0647\u0645\u0627\u0646 \u0645\u062F\u0644 \u0622\u0645\u062F\u0647 \u0627\u0633\u062A\u061B \u0645\u062B\u0644\u0627\u064B ${models.filter((m2) => MODEL_NOTES[m2.k]).slice(0, 6).map((m2) => `<a href="${U(`cars/${slugOf(m2.brand, m2.model)}.html`)}">${esc(nameOf(m2.brand, m2.model))}</a>`).join("\u060C ")}.</p>`,
    qa: [["\u0645\u0647\u0645\u200C\u062A\u0631\u06CC\u0646 \u06A9\u0627\u0631 \u0642\u0628\u0644 \u0627\u0632 \u062E\u0631\u06CC\u062F \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647 \u0686\u06CC\u0633\u062A\u061F", "\u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u0645\u0633\u062A\u0642\u0644 \u0628\u062F\u0646\u0647 \u0648 \u0641\u0646\u06CC \u0648 \u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u0645\u062F\u0627\u0631\u06A9 (\u062E\u0644\u0627\u0641\u06CC\u060C \u062A\u0648\u0642\u06CC\u0641\u060C \u0627\u0635\u0627\u0644\u062A \u0633\u0646\u062F) \u067E\u06CC\u0634 \u0627\u0632 \u0647\u0631 \u067E\u0631\u062F\u0627\u062E\u062A\u06CC."], ["\u0686\u0637\u0648\u0631 \u0628\u0641\u0647\u0645\u0645 \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631 \u062F\u0633\u062A\u200C\u06A9\u0627\u0631\u06CC \u0634\u062F\u0647\u061F", "\u0641\u0631\u0633\u0648\u062F\u06AF\u06CC \u067E\u062F\u0627\u0644\u200C\u0647\u0627\u060C \u0641\u0631\u0645\u0627\u0646 \u0648 \u0635\u0646\u062F\u0644\u06CC \u0631\u0627 \u0628\u0627 \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631 \u0645\u0642\u0627\u06CC\u0633\u0647 \u06A9\u0646\u06CC\u062F \u0648 \u0633\u0648\u0627\u0628\u0642 \u0633\u0631\u0648\u06CC\u0633 \u0631\u0627 \u0628\u062E\u0648\u0627\u0647\u06CC\u062F\u061B \u062F\u06CC\u0627\u06AF \u0647\u0645 \u06A9\u0645\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u062F."]],
    howto: { name: "\u0628\u0627\u0632\u062F\u06CC\u062F \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647", steps: CHECKLIST.map((s) => `${s.h}: ${s.items.join("\u061B ")}`) }
  },
  {
    slug: "safety",
    title: "\u0646\u06A9\u0627\u062A \u0627\u0645\u0646\u06CC\u062A\u06CC \u062E\u0631\u06CC\u062F \u0648 \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648 \u2014 \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u0627\u0632 \u06A9\u0644\u0627\u0647\u200C\u0628\u0631\u062F\u0627\u0631\u06CC \u062F\u0631 \u062F\u06CC\u0648\u0627\u0631 \u0648 \u0634\u06CC\u067E\u0648\u0631",
    desc: "\u0631\u0627\u06CC\u062C\u200C\u062A\u0631\u06CC\u0646 \u0631\u0648\u0634\u200C\u0647\u0627\u06CC \u06A9\u0644\u0627\u0647\u200C\u0628\u0631\u062F\u0627\u0631\u06CC \u062F\u0631 \u062E\u0631\u06CC\u062F \u0648 \u0641\u0631\u0648\u0634 \u0645\u0627\u0634\u06CC\u0646 \u0648 \u06F6 \u0642\u0627\u0646\u0648\u0646 \u0633\u0627\u062F\u0647 \u0628\u0631\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0647\u0654 \u0627\u0645\u0646.",
    body: `<ul>${SAFETY_TIPS.map((t) => `<li>${esc(t)}</li>`).join("")}</ul><div class="card tip">\u26A0\uFE0F \u0627\u06AF\u0631 \u0641\u0631\u0648\u0634\u0646\u062F\u0647 \u067E\u06CC\u0634 \u0627\u0632 \u0628\u0627\u0632\u062F\u06CC\u062F \u0628\u06CC\u0639\u0627\u0646\u0647 \u06CC\u0627 \xAB\u0647\u0632\u06CC\u0646\u0647\u0654 \u0631\u0632\u0631\u0648\xBB \u062E\u0648\u0627\u0633\u062A\u060C \u06CC\u0627 \u0642\u06CC\u0645\u062A \u062E\u06CC\u0644\u06CC \u0632\u06CC\u0631 \u0628\u0627\u0632\u0627\u0631 \u0628\u0648\u062F\u060C \u0645\u0639\u0627\u0645\u0644\u0647 \u0631\u0627 \u0645\u062A\u0648\u0642\u0641 \u06A9\u0646\u06CC\u062F. \u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A \u0647\u0631 \u0645\u062F\u0644 \u0631\u0627 \u062F\u0631 <a href="${U("cars/")}">\u0635\u0641\u062D\u0627\u062A \u0642\u06CC\u0645\u062A</a> \u0628\u0628\u06CC\u0646\u06CC\u062F.</div>`,
    qa: [["\u0622\u06CC\u0627 \u0648\u0627\u0631\u06CC\u0632 \u0628\u06CC\u0639\u0627\u0646\u0647 \u0642\u0628\u0644 \u0627\u0632 \u062F\u06CC\u062F\u0646 \u0645\u0627\u0634\u06CC\u0646 \u0627\u0645\u0646 \u0627\u0633\u062A\u061F", "\u062E\u06CC\u0631. \u067E\u06CC\u0634 \u0627\u0632 \u062F\u06CC\u062F\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u0645\u062F\u0627\u0631\u06A9 \u0648 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u06CC \u0647\u06CC\u0686 \u0645\u0628\u0644\u063A\u06CC \u0648\u0627\u0631\u06CC\u0632 \u0646\u06A9\u0646\u06CC\u062F."], ["\u0686\u0637\u0648\u0631 \u0628\u0641\u0647\u0645\u0645 \u0642\u06CC\u0645\u062A \u0622\u06AF\u0647\u06CC \u0645\u0634\u06A9\u0648\u06A9 \u0627\u0633\u062A\u061F", "\u0627\u06AF\u0631 \u0642\u06CC\u0645\u062A \u0628\u0647\u200C\u0637\u0648\u0631 \u0645\u062D\u0633\u0648\u0633 \u0632\u06CC\u0631 \u0645\u06CC\u0627\u0646\u0647\u0654 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0647\u0645\u0627\u0646 \u0645\u062F\u0644 \u0648 \u0633\u0627\u0644 \u0627\u0633\u062A \u0648 \u0641\u0631\u0648\u0634\u0646\u062F\u0647 \u0639\u062C\u0644\u0647 \u062F\u0627\u0631\u062F\u060C \u0627\u062D\u062A\u0645\u0627\u0644 \u06A9\u0644\u0627\u0647\u200C\u0628\u0631\u062F\u0627\u0631\u06CC \u0628\u0627\u0644\u0627\u0633\u062A."]]
  },
  {
    slug: "running-costs",
    title: "\u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0633\u0627\u0644\u0627\u0646\u0647\u0654 \u062E\u0648\u062F\u0631\u0648 \u2014 \u0633\u0648\u062E\u062A\u060C \u0628\u06CC\u0645\u0647\u060C \u0633\u0631\u0648\u06CC\u0633 \u0648 \u0627\u0641\u062A \u0627\u0631\u0632\u0634",
    desc: "\u0647\u0632\u06CC\u0646\u0647\u0654 \u0648\u0627\u0642\u0639\u06CC \u062F\u0627\u0634\u062A\u0646 \u0645\u0627\u0634\u06CC\u0646 \u062F\u0631 \u0633\u0627\u0644 \u0686\u0642\u062F\u0631 \u0627\u0633\u062A\u061F \u0631\u0648\u0634 \u0645\u062D\u0627\u0633\u0628\u0647 \u0648 \u0646\u0645\u0648\u0646\u0647 \u0628\u0631\u0627\u06CC \u0645\u062F\u0644\u200C\u0647\u0627\u06CC \u067E\u0631\u0622\u06AF\u0647\u06CC.",
    body: (() => {
      const xs = models.slice(0, 12).map((m2) => ({ m: m2, c: tco(m2.typ, { brand: m2.brand, model: m2.model, domestic: isDomestic(m2.brand) }) }));
      return `<p>\u0641\u0631\u0636\u200C\u0647\u0627: ${esc(xs[0]?.c.assumptions.join("\u060C ") ?? "")}.</p><div class="card"><table><tr><th>\u0645\u062F\u0644</th><th>\u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644</th><th>\u0633\u0648\u062E\u062A</th><th>\u0628\u06CC\u0645\u0647</th><th>\u0633\u0631\u0648\u06CC\u0633</th><th>\u0627\u0641\u062A \u0627\u0631\u0632\u0634</th><th>\u062C\u0645\u0639 \u0633\u0627\u0644\u0627\u0646\u0647</th></tr>${xs.map(({ m: m2, c }) => `<tr><td><a href="${U(`cars/${slugOf(m2.brand, m2.model)}.html`)}">${esc(nameOf(m2.brand, m2.model))}</a></td><td>${price(m2.typ)}</td><td>${price(c.fuel_year)}</td><td>${price(c.insurance_year)}</td><td>${price(c.service_year)}</td><td>${price(c.depreciation_year)}</td><td><b>${price(c.total_year)}</b></td></tr>`).join("")}</table></div><p>\u0645\u062D\u0627\u0633\u0628\u0647 \u0628\u0627 \u0627\u0639\u062F\u0627\u062F \u062E\u0648\u062F\u062A\u0627\u0646: <code>/cost \u0633\u0648\u0646\u0627\u062A\u0627 6 \u0645\u06CC\u0644\u06CC\u0627\u0631\u062F</code> \u062F\u0631 \u0631\u0628\u0627\u062A.</p>`;
    })(),
    qa: [["\u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0645\u0627\u0634\u06CC\u0646 \u0686\u06CC\u0633\u062A\u061F", "\u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u06AF\u0631\u0627\u0646\u200C\u062A\u0631 \u0645\u0639\u0645\u0648\u0644\u0627\u064B \u0627\u0641\u062A \u0627\u0631\u0632\u0634 \u0648 \u0628\u06CC\u0645\u0647\u0654 \u0628\u062F\u0646\u0647\u061B \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631 \u0633\u0648\u062E\u062A \u0648 \u062A\u0639\u0645\u06CC\u0631\u0627\u062A \u0633\u0647\u0645 \u0628\u06CC\u0634\u062A\u0631\u06CC \u062F\u0627\u0631\u0646\u062F."]]
  },
  {
    slug: "how-to-price-a-used-car",
    title: "\u0642\u06CC\u0645\u062A \u0645\u0627\u0634\u06CC\u0646 \u0645\u0646 \u0686\u0646\u062F \u0627\u0633\u062A\u061F \u0631\u0648\u0634 \u0642\u06CC\u0645\u062A\u200C\u06AF\u0630\u0627\u0631\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647 \u0627\u0632 \u0631\u0648\u06CC \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627",
    desc: "\u0686\u0637\u0648\u0631 \u0642\u06CC\u0645\u062A \u0645\u0646\u0635\u0641\u0627\u0646\u0647\u0654 \u0645\u0627\u0634\u06CC\u0646 \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647 \u0631\u0627 \u0628\u0627 \u0645\u06CC\u0627\u0646\u0647\u0654 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0645\u0634\u0627\u0628\u0647\u060C \u0627\u062B\u0631 \u06A9\u0627\u0631\u06A9\u0631\u062F \u0648 \u0648\u0636\u0639\u06CC\u062A \u0628\u062F\u0646\u0647 \u062D\u0633\u0627\u0628 \u06A9\u0646\u06CC\u0645.",
    body: `<ol><li>\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644 \u0647\u0645\u0627\u0646 \u0645\u062F\u0644\u060C \u0633\u0627\u0644 \u0633\u0627\u062E\u062A \u0648 \u0646\u0648\u0639 \u067E\u0644\u0627\u06A9 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646\u06CC\u062F.</li><li>\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A (\u0646\u0647 \u06A9\u0645\u062A\u0631\u06CC\u0646 \u06CC\u0627 \u0628\u06CC\u0634\u062A\u0631\u06CC\u0646) \u0631\u0627 \u0645\u0628\u0646\u0627 \u0628\u06AF\u06CC\u0631\u06CC\u062F\u061B \u0642\u06CC\u0645\u062A\u200C\u0647\u0627\u06CC \u067E\u0631\u062A \u0631\u0627 \u06A9\u0646\u0627\u0631 \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F.</li><li>\u06A9\u0627\u0631\u06A9\u0631\u062F \u0631\u0627 \u0628\u0627 \u06A9\u0627\u0631\u06A9\u0631\u062F \u0645\u0639\u0645\u0648\u0644 \u0647\u0645\u0627\u0646 \u0633\u0627\u0644 \u0645\u0642\u0627\u06CC\u0633\u0647 \u06A9\u0646\u06CC\u062F \u0648 \u0642\u06CC\u0645\u062A \u0631\u0627 \u06A9\u0645\u06CC \u0628\u0627\u0644\u0627 \u06CC\u0627 \u067E\u0627\u06CC\u06CC\u0646 \u0628\u0628\u0631\u06CC\u062F.</li><li>\u0631\u0646\u06AF\u200C\u0634\u062F\u06AF\u06CC\u060C \u062A\u0635\u0627\u062F\u0641 \u0648 \u0633\u0631\u0648\u06CC\u0633\u200C\u0647\u0627\u06CC \u0639\u0642\u0628\u200C\u0627\u0641\u062A\u0627\u062F\u0647 \u0631\u0627 \u0627\u0632 \u0642\u06CC\u0645\u062A \u06A9\u0645 \u06A9\u0646\u06CC\u062F.</li><li>\u0622\u06AF\u0647\u06CC \u0631\u0627 \u06A9\u0645\u06CC \u0628\u0627\u0644\u0627\u062A\u0631 \u0627\u0632 \u0642\u06CC\u0645\u062A \u0647\u062F\u0641 \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F \u062A\u0627 \u062C\u0627\u06CC \u0686\u0627\u0646\u0647 \u0628\u0645\u0627\u0646\u062F.</li></ol>
<p>\u0631\u0628\u0627\u062A \u0647\u0645\u06CC\u0646 \u06A9\u0627\u0631 \u0631\u0627 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0627\u0646\u062C\u0627\u0645 \u0645\u06CC\u200C\u062F\u0647\u062F: <code>/value \u0633\u0648\u0646\u0627\u062A\u0627 2014 120000</code>. \u062C\u0632\u0626\u06CC\u0627\u062A \u0631\u0648\u0634 \u062F\u0631 <a href="${U("about.html")}">\u0635\u0641\u062D\u0647\u0654 \u0631\u0648\u0634 \u0645\u062D\u0627\u0633\u0628\u0647</a>.</p>`,
    qa: [["\u0686\u0631\u0627 \u0645\u06CC\u0627\u0646\u0647 \u0648 \u0646\u0647 \u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646\u061F", "\u0645\u06CC\u0627\u0646\u0647 \u0628\u0647 \u0642\u06CC\u0645\u062A\u200C\u0647\u0627\u06CC \u067E\u0631\u062A (\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u063A\u06CC\u0631\u0648\u0627\u0642\u0639\u06CC \u062E\u06CC\u0644\u06CC \u0627\u0631\u0632\u0627\u0646 \u06CC\u0627 \u062E\u06CC\u0644\u06CC \u06AF\u0631\u0627\u0646) \u062D\u0633\u0627\u0633 \u0646\u06CC\u0633\u062A \u0648 \u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644 \u0628\u0627\u0632\u0627\u0631 \u0631\u0627 \u0628\u0647\u062A\u0631 \u0646\u0634\u0627\u0646 \u0645\u06CC\u200C\u062F\u0647\u062F."]],
    howto: { name: "\u0642\u06CC\u0645\u062A\u200C\u06AF\u0630\u0627\u0631\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647", steps: ["\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0645\u0634\u0627\u0628\u0647 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646\u06CC\u062F", "\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A \u0631\u0627 \u0628\u06AF\u06CC\u0631\u06CC\u062F", "\u0627\u062B\u0631 \u06A9\u0627\u0631\u06A9\u0631\u062F \u0631\u0627 \u0627\u0639\u0645\u0627\u0644 \u06A9\u0646\u06CC\u062F", "\u0627\u06CC\u0631\u0627\u062F\u0647\u0627\u06CC \u0641\u0646\u06CC \u0648 \u0628\u062F\u0646\u0647 \u0631\u0627 \u06A9\u0645 \u06A9\u0646\u06CC\u062F", "\u0642\u06CC\u0645\u062A \u0622\u06AF\u0647\u06CC \u0631\u0627 \u06A9\u0645\u06CC \u0628\u0627\u0644\u0627\u062A\u0631 \u0627\u0632 \u0647\u062F\u0641 \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F"] }
  }
];
for (const g of guides) {
  await write(
    `guides/${g.slug}.html`,
    g.title,
    g.desc,
    [HOME, G, { name: g.title.split(" \u2014 ")[0], url: U(`guides/${g.slug}.html`) }],
    `<h1>${esc(g.title)}</h1><p>${esc(g.desc)}</p>${g.body}<div class="card"><a class="cta" href="${start("guide", `seo_g_${g.slug.slice(0, 12)}`)}">\u0686\u06A9\u200C\u0644\u06CC\u0633\u062A \u062A\u0639\u0627\u0645\u0644\u06CC \u062F\u0631 \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645</a></div>${faqHtml(g.qa)}`,
    [
      { "@type": "Article", headline: g.title, description: g.desc, dateModified: today, inLanguage: "fa", author: { "@id": ORG["@id"] }, publisher: { "@id": ORG["@id"] }, image: OG_IMG },
      ...g.howto ? [{ "@type": "HowTo", name: g.howto.name, step: g.howto.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })) }] : [],
      faqLd(g.qa)
    ],
    "0.6"
  );
}
await write(
  "guides/index.html",
  "\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F \u062E\u0648\u062F\u0631\u0648 \u2014 \u0686\u06A9\u200C\u0644\u06CC\u0633\u062A\u060C \u0646\u06A9\u0627\u062A \u0627\u0645\u0646\u06CC\u062A\u06CC\u060C \u0647\u0632\u06CC\u0646\u0647\u0654 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0648 \u0642\u06CC\u0645\u062A\u200C\u06AF\u0630\u0627\u0631\u06CC",
  "\u0631\u0627\u0647\u0646\u0645\u0627\u0647\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u062F\u06CC \u062E\u0631\u06CC\u062F \u0648 \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647.",
  [HOME, G],
  `<h1>\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F \u0648 \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648</h1><div class="grid">${guides.map((g) => `<a href="${U(`guides/${g.slug}.html`)}"><b>${esc(g.title.split(" \u2014 ")[0])}</b><br><span class="muted">${esc(g.desc.slice(0, 80))}\u2026</span></a>`).join("")}</div>`,
  [{ "@type": "ItemList", itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: U(`guides/${g.slug}.html`), name: g.title })) }],
  "0.6"
);
var dealers = (F.dealers ?? []).filter((d) => d.name && noErfan(d.name) && d.items?.length);
for (const d of dealers) {
  const src = "seo_dlr";
  await write(
    `dealers/${d.tg_id}.html`,
    `${d.name} \u2014 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648`,
    `${d.name}: ${fa(d.items.length)} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u0641\u0631\u0648\u0634 \u062E\u0648\u062F\u0631\u0648${d.city && CITY_FA[d.city] ? ` \u062F\u0631 ${CITY_FA[d.city]}` : ""}. ${d.about ?? ""}`.slice(0, 160),
    [HOME, { name: "\u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u200C\u0647\u0627", url: U("dealers/") }, { name: d.name, url: U(`dealers/${d.tg_id}.html`) }],
    `<h1>${esc(d.name)}</h1>${d.about ? `<p>${esc(d.about)}</p>` : ""}<div class="card"><table><tr><th>\u062E\u0648\u062F\u0631\u0648</th><th>\u0633\u0627\u0644</th><th>\u06A9\u0627\u0631\u06A9\u0631\u062F</th><th>\u0642\u06CC\u0645\u062A</th></tr>${d.items.map((a) => `<tr><td><a href="${start(`ad_${a.id}`, src)}" rel="nofollow">${esc(a.brand ? nameOf(a.brand, a.model) : (a.title ?? "\u062E\u0648\u062F\u0631\u0648").slice(0, 40))}</a></td><td>${a.year_g ? fa(a.year_g) : "\u2014"}</td><td>${a.km != null ? faNum(a.km) : "\u2014"}</td><td>${a.price ? price(a.price) : "\u2014"}</td></tr>`).join("")}</table></div>
<a class="cta" href="${start(`dlr_${d.tg_id}`, src)}">\u0635\u0641\u062D\u0647\u0654 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</a>`,
    [{ "@type": "AutoDealer", name: d.name, ...d.about ? { description: d.about } : {}, url: U(`dealers/${d.tg_id}.html`), makesOffer: d.items.filter((a) => a.price).map((a) => ({ "@type": "Offer", priceCurrency: "IRR", price: Number(a.price) * 10, itemOffered: { "@type": "Car", name: a.brand ? nameOf(a.brand, a.model) : a.title } })) }],
    "0.5"
  );
}
await write(
  "dealers/index.html",
  "\u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u200C\u0647\u0627 \u0648 \u0646\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648",
  "\u0635\u0641\u062D\u0647\u0654 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0646\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647\u200C\u0647\u0627 \u0648 \u0641\u0631\u0648\u0634\u0646\u062F\u06AF\u0627\u0646\u06CC \u06A9\u0647 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC\u0634\u0627\u0646 \u0631\u0627 \u062F\u0631 \u0631\u0628\u0627\u062A \u062B\u0628\u062A \u06A9\u0631\u062F\u0647\u200C\u0627\u0646\u062F.",
  [HOME, { name: "\u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u200C\u0647\u0627", url: U("dealers/") }],
  `<h1>\u0641\u0631\u0648\u0634\u06AF\u0627\u0647\u200C\u0647\u0627 \u0648 \u0646\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648</h1>${dealers.length ? `<div class="grid">${dealers.map((d) => `<a href="${U(`dealers/${d.tg_id}.html`)}"><b>${esc(d.name)}</b><br><span class="muted">${fa(d.items.length)} \u0622\u06AF\u0647\u06CC</span></a>`).join("")}</div>` : `<p>\u0646\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647 \u06CC\u0627 \u0641\u0631\u0648\u0634\u0646\u062F\u0647\u0654 \u062E\u0648\u062F\u0631\u0648 \u0647\u0633\u062A\u06CC\u062F\u061F \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC\u062A\u0627\u0646 \u0631\u0627 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u062F\u0631 \u0631\u0628\u0627\u062A \u062B\u0628\u062A \u06A9\u0646\u06CC\u062F \u0648 \u0628\u0627 <code>/myshop on \u0646\u0627\u0645 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647</code> \u0635\u0641\u062D\u0647\u0654 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0628\u06AF\u06CC\u0631\u06CC\u062F\u061B \u0635\u0641\u062D\u0647\u0654 \u0648\u0628 \u0634\u0645\u0627 \u0647\u0645 \u0647\u0645\u06CC\u0646\u200C\u062C\u0627 \u0633\u0627\u062E\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.</p><a class="cta" href="${start("sell", "seo_dealers")}">\u062B\u0628\u062A \u0622\u06AF\u0647\u06CC \u0631\u0627\u06CC\u06AF\u0627\u0646</a>`}`,
  [{ "@type": "ItemList", itemListElement: dealers.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: U(`dealers/${d.tg_id}.html`), name: d.name })) }],
  "0.4"
);
{
  const desc = `\u0645\u06CC\u0627\u0646\u0647\u0654 \u0642\u06CC\u0645\u062A ${models.length} \u0645\u062F\u0644 \u062E\u0648\u062F\u0631\u0648 \u0627\u0632 ${F.active_total} \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644 \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u061B \u0628\u0647 \u062A\u0641\u06A9\u06CC\u06A9 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A\u060C \u0634\u0647\u0631 \u0648 \u0628\u0648\u062F\u062C\u0647. \u0631\u0648\u0632\u0627\u0646\u0647 \u0628\u0647\u200C\u0631\u0648\u0632 \u0645\u06CC\u200C\u0634\u0648\u062F.`;
  const body = `<h1>\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 \u062E\u0648\u062F\u0631\u0648 \u2014 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0648\u0627\u0642\u0639\u06CC</h1>
<p>${esc(desc)}</p>
<a class="cta" href="${start("start", "seo_index")}">\u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u0631\u0628\u0627\u062A \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645</a> <a class="cta alt" href="${U("about.html")}">\u062F\u0627\u062F\u0647\u200C\u0647\u0627 \u0686\u0637\u0648\u0631 \u0645\u062D\u0627\u0633\u0628\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u061F</a>
<h2>\u0647\u0645\u0647\u0654 \u0645\u062F\u0644\u200C\u0647\u0627</h2><div class="grid">${models.map((m2) => `<a href="${U(`cars/${slugOf(m2.brand, m2.model)}.html`)}"><b>${esc(nameOf(m2.brand, m2.model))}</b><br><span class="muted">${fa(m2.n)} \u0622\u06AF\u0647\u06CC \xB7 \u0627\u0632 ${price(m2.entry)}</span></a>`).join("")}</div>
<h2>\u0628\u0631\u0646\u062F\u0647\u0627</h2><p>${brands.map((b) => `<a href="${U(`cars/brand-${b}.html`)}">${esc(brandFa(b))}</a>`).join(" \xB7 ")}</p>
<h2>\u0634\u0647\u0631\u0647\u0627</h2><p>${cities.map((c) => `<a href="${U(`cities/${c.city}.html`)}">${esc(CITY_FA[c.city])}</a>`).join(" \xB7 ")}</p>
<h2>\u062E\u0631\u06CC\u062F \u0628\u0627 \u0628\u0648\u062F\u062C\u0647</h2><p>${BANDS.filter((b) => bandModels(b).length).map((b) => `<a href="${U(`budget/${b.k}.html`)}">${esc(b.fa)}</a>`).join(" \xB7 ")}</p>
<h2>\u0631\u0627\u0647\u0646\u0645\u0627</h2><p>${guides.map((g) => `<a href="${U(`guides/${g.slug}.html`)}">${esc(g.title.split(" \u2014 ")[0])}</a>`).join(" \xB7 ")}</p>`;
  await write(
    "cars/index.html",
    "\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 \u062E\u0648\u062F\u0631\u0648 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627 \u2014 \u0647\u0645\u0647\u0654 \u0645\u062F\u0644\u200C\u0647\u0627\u060C \u0634\u0647\u0631\u0647\u0627 \u0648 \u0628\u0648\u062F\u062C\u0647\u200C\u0647\u0627",
    desc,
    [HOME],
    body,
    [
      { "@type": "WebSite", "@id": U("cars/#site"), name: "\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 \u062E\u0648\u062F\u0631\u0648", url: U("cars/"), inLanguage: "fa", publisher: { "@id": ORG["@id"] } },
      { "@type": "ItemList", itemListElement: models.map((m2, i) => ({ "@type": "ListItem", position: i + 1, url: U(`cars/${slugOf(m2.brand, m2.model)}.html`), name: nameOf(m2.brand, m2.model) })) }
    ],
    "1.0"
  );
}
{
  const desc = "\u0642\u06CC\u0645\u062A\u200C\u0647\u0627\u06CC \u0627\u06CC\u0646 \u0633\u0627\u06CC\u062A \u0627\u0632 \u06A9\u062C\u0627 \u0645\u06CC\u200C\u0622\u06CC\u062F \u0648 \u0686\u0637\u0648\u0631 \u0645\u062D\u0627\u0633\u0628\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F: \u0645\u0646\u0627\u0628\u0639 \u0622\u06AF\u0647\u06CC\u060C \u062D\u0630\u0641 \u062A\u06A9\u0631\u0627\u0631\u06CC\u200C\u0647\u0627\u060C \u0645\u06CC\u0627\u0646\u0647 \u0648 \u0686\u0627\u0631\u06A9\u200C\u0647\u0627\u060C \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0648 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627.";
  const body = `<h1>\u062F\u0631\u0628\u0627\u0631\u0647\u0654 \u062F\u0627\u062F\u0647\u200C\u0647\u0627 \u0648 \u0631\u0648\u0634 \u0645\u062D\u0627\u0633\u0628\u0647\u0654 \u0642\u06CC\u0645\u062A</h1>
<p>\u0627\u06CC\u0646 \u0633\u0627\u06CC\u062A \u0648 \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 <a href="https://t.me/${BOT}">@${BOT}</a> \u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647 \u0631\u0627 \u0627\u0632 \u0631\u0648\u06CC <b>\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644</b> \u0628\u0627\u0632\u0627\u0631 \u0645\u062D\u0627\u0633\u0628\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F\u060C \u0646\u0647 \u0627\u0632 \u0631\u0648\u06CC \u0642\u06CC\u0645\u062A \u0631\u0633\u0645\u06CC \u06CC\u0627 \u0646\u0638\u0631 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633.</p>
<h2>\u0645\u0646\u0627\u0628\u0639</h2><ul><li>\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0639\u0645\u0648\u0645\u06CC \u062F\u06CC\u0648\u0627\u0631\u060C \u0634\u06CC\u067E\u0648\u0631\u060C \u0628\u0627\u0645\u0627 \u0648 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627 \u0648 \u06A9\u0627\u0646\u0627\u0644\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC \u06AF\u06CC\u0644\u0627\u0646\u060C \u0645\u0627\u0632\u0646\u062F\u0631\u0627\u0646\u060C \u062A\u0647\u0631\u0627\u0646 \u0648 \u0645\u0646\u0637\u0642\u0647 \u0622\u0632\u0627\u062F \u0627\u0646\u0632\u0644\u06CC.</li><li>\u0641\u0647\u0631\u0633\u062A\u200C\u0647\u0627\u06CC \u0639\u0645\u0648\u0645\u06CC \u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648\u06CC \u0635\u0641\u0631 (\u06A9\u0627\u0631\u062E\u0627\u0646\u0647/\u0628\u0627\u0632\u0627\u0631) \u0628\u0631\u0627\u06CC \u062C\u062F\u0648\u0644 \xAB\u062A\u06CC\u067E\u200C\u0647\u0627\xBB.</li><li>\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0645\u0633\u062A\u0642\u06CC\u0645 \u062F\u0631 \u0631\u0628\u0627\u062A \u062B\u0628\u062A \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F (\u067E\u0633 \u0627\u0632 \u0628\u0631\u0631\u0633\u06CC).</li></ul>
<h2>\u0631\u0648\u0634</h2><ol><li>\u0647\u0631 \u0622\u06AF\u0647\u06CC \u062E\u0648\u0627\u0646\u062F\u0647 \u0648 \u0646\u0627\u0645 \u062E\u0648\u062F\u0631\u0648\u060C \u0645\u062F\u0644\u060C \u0633\u0627\u0644 \u0633\u0627\u062E\u062A\u060C \u06A9\u0627\u0631\u06A9\u0631\u062F\u060C \u0634\u0647\u0631\u060C \u0646\u0648\u0639 \u067E\u0644\u0627\u06A9 \u0648 \u0642\u06CC\u0645\u062A \u0627\u0632 \u0645\u062A\u0646\u0634 \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0645\u06CC\u200C\u0634\u0648\u062F.</li><li>\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u062A\u06A9\u0631\u0627\u0631\u06CC (\u06CC\u06A9 \u062E\u0648\u062F\u0631\u0648 \u062F\u0631 \u0686\u0646\u062F \u0645\u0646\u0628\u0639) \u0628\u0627 \u0627\u062B\u0631 \u0627\u0646\u06AF\u0634\u062A \u0645\u062F\u0644\u060C \u0633\u0627\u0644\u060C \u06A9\u0627\u0631\u06A9\u0631\u062F\u060C \u0642\u06CC\u0645\u062A \u0648 \u0634\u0647\u0631 \u06CC\u06A9\u06CC \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</li><li>\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0628\u062F\u0648\u0646 \u0642\u06CC\u0645\u062A\u060C \u0628\u0627 \u0642\u06CC\u0645\u062A \u0627\u0631\u0632\u06CC\u060C \u0632\u06CC\u0631 \u06F5\u06F0 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646 \u06CC\u0627 \u062D\u0630\u0641\u200C\u0634\u062F\u0647 \u06A9\u0646\u0627\u0631 \u06AF\u0630\u0627\u0634\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</li><li>\u0628\u0631\u0627\u06CC \u0647\u0631 \u0645\u062F\u0644 \u0648 \u0633\u0627\u0644 \u0633\u0627\u062E\u062A\u060C <b>\u0645\u06CC\u0627\u0646\u0647</b> (\u0642\u06CC\u0645\u062A \u0645\u0639\u0645\u0648\u0644) \u0648 <b>\u0686\u0627\u0631\u06A9 \u06F2\u06F5\u066A \u0648 \u06F7\u06F5\u066A</b> (\u0628\u0627\u0632\u0647\u0654 \u0645\u0646\u0637\u0642\u06CC) \u062D\u0633\u0627\u0628 \u0645\u06CC\u200C\u0634\u0648\u062F.</li><li>\u0628\u0631\u0686\u0633\u0628 \xAB\u0642\u06CC\u0645\u062A \u0639\u0627\u0644\u06CC\xBB \u06CC\u0639\u0646\u06CC \u0642\u06CC\u0645\u062A \u0622\u06AF\u0647\u06CC \u062D\u062F\u0627\u0642\u0644 \u06F1\u06F0\u066A \u0632\u06CC\u0631 \u0645\u06CC\u0627\u0646\u0647\u0654 \u062F\u0633\u062A\u200C\u06A9\u0645 \u06F5 \u0622\u06AF\u0647\u06CC \u0645\u0634\u0627\u0628\u0647 \u0627\u0633\u062A (\u06F4 \u062A\u0627 \u06F1\u06F0\u066A = \xAB\u0632\u06CC\u0631 \u0628\u0627\u0632\u0627\u0631\xBB).</li></ol>
<h2>\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC</h2><p>\u0622\u06AF\u0647\u06CC\u200C\u0647\u0627 \u0647\u0631 \u06F2\u06F0 \u062A\u0627 \u06F2\u06F4\u06F0 \u062F\u0642\u06CC\u0642\u0647 (\u0628\u0633\u062A\u0647 \u0628\u0647 \u0645\u0646\u0628\u0639) \u062E\u0648\u0627\u0646\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F\u061B \u0627\u06CC\u0646 \u0635\u0641\u062D\u0627\u062A \u0631\u0648\u0632\u06CC \u06CC\u06A9 \u0628\u0627\u0631 \u0627\u0632 API \u0639\u0645\u0648\u0645\u06CC \u0628\u0627\u0632\u0633\u0627\u0632\u06CC \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \u0622\u062E\u0631\u06CC\u0646 \u0633\u0627\u062E\u062A: ${fa(today)} \xB7 \u0622\u06AF\u0647\u06CC \u0641\u0639\u0627\u0644: ${faNum(F.active_total)} \xB7 \u0645\u062F\u0644 \u0628\u0627 \u0635\u0641\u062D\u0647\u0654 \u0642\u06CC\u0645\u062A: ${fa(models.length)}.</p>
<h2>\u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627</h2><ul><li>\u0642\u06CC\u0645\u062A \u0622\u06AF\u0647\u06CC\u060C \u0642\u06CC\u0645\u062A \u0645\u0639\u0627\u0645\u0644\u0647 \u0646\u06CC\u0633\u062A\u061B \u0645\u0639\u0645\u0648\u0644\u0627\u064B \u06A9\u0645\u06CC \u0628\u0627\u0644\u0627\u062A\u0631 \u0627\u0633\u062A.</li><li>\u0648\u0636\u0639\u06CC\u062A \u0641\u0646\u06CC\u060C \u0631\u0646\u06AF \u0648 \u062A\u0635\u0627\u062F\u0641 \u062F\u0631 \u0645\u06CC\u0627\u0646\u0647 \u0644\u062D\u0627\u0638 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F.</li><li>\u0645\u062F\u0644/\u0633\u0627\u0644 \u0628\u0627 \u06A9\u0645\u062A\u0631 \u0627\u0632 \u06F5 \u0622\u06AF\u0647\u06CC \u062F\u0642\u062A \u06A9\u0645\u06CC \u062F\u0627\u0631\u062F \u0648 \u062F\u0631 \u062C\u062F\u0648\u0644\u200C\u0647\u0627 \u0645\u0634\u062E\u0635 \u0634\u062F\u0647 \u0627\u0633\u062A.</li><li>\u0647\u06CC\u0686 \u0639\u062F\u062F\u06CC \u0633\u0627\u062E\u062A\u06AF\u06CC \u06CC\u0627 \u062F\u0633\u062A\u06CC \u0648\u0627\u0631\u062F \u0646\u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u0627\u06AF\u0631 \u062F\u0627\u062F\u0647 \u06A9\u0627\u0641\u06CC \u0646\u0628\u0627\u0634\u062F\u060C \u0635\u0641\u062D\u0647 \u0633\u0627\u062E\u062A\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F.</li></ul>
<h2>\u062F\u0633\u062A\u0631\u0633\u06CC \u0622\u0632\u0627\u062F \u0628\u0647 \u062F\u0627\u062F\u0647</h2><p>API \u0641\u0642\u0637\u200C\u062E\u0648\u0627\u0646\u062F\u0646\u06CC \u0648 \u0631\u0627\u06CC\u06AF\u0627\u0646: <code>${API}</code> (\u0645\u0633\u062A\u0646\u062F\u0627\u062A JSON \u062F\u0631 \u0647\u0645\u06CC\u0646 \u0622\u062F\u0631\u0633) \xB7 \u0633\u0631\u0648\u0631 MCP \u0628\u0631\u0627\u06CC \u062F\u0633\u062A\u06CC\u0627\u0631\u0647\u0627\u06CC \u0647\u0648\u0634 \u0645\u0635\u0646\u0648\u0639\u06CC: <code>${API.replace(/\/v1$/, "/mcp")}</code> \xB7 \u062E\u0644\u0627\u0635\u0647 \u0628\u0631\u0627\u06CC \u0645\u062F\u0644\u200C\u0647\u0627\u06CC \u0632\u0628\u0627\u0646\u06CC: <a href="${U("llms.txt")}">llms.txt</a>.</p>
<p>\u0627\u0633\u062A\u0646\u0627\u062F: \xAB\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 \u062E\u0648\u062F\u0631\u0648 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627\u06CC \u0641\u0639\u0627\u0644\u060C Erfan Motors\u060C ${fa(today)}\u060C ${U("cars/")}\xBB. \u0645\u062C\u0648\u0632 \u062F\u0627\u062F\u0647\u200C\u0647\u0627: CC BY 4.0.</p>`;
  await write("about.html", "\u062F\u0631\u0628\u0627\u0631\u0647\u0654 \u062F\u0627\u062F\u0647\u200C\u0647\u0627 \u0648 \u0631\u0648\u0634 \u0645\u062D\u0627\u0633\u0628\u0647\u0654 \u0642\u06CC\u0645\u062A \u062E\u0648\u062F\u0631\u0648", desc, [HOME, { name: "\u062F\u0631\u0628\u0627\u0631\u0647\u0654 \u062F\u0627\u062F\u0647\u200C\u0647\u0627", url: U("about.html") }], body, [
    { "@type": "AboutPage", name: "\u0631\u0648\u0634 \u0645\u062D\u0627\u0633\u0628\u0647\u0654 \u0642\u06CC\u0645\u062A", url: U("about.html"), dateModified: today, inLanguage: "fa", about: { "@id": ORG["@id"] } },
    {
      "@type": "Dataset",
      name: "Iran used-car asking prices (Gilan, Mazandaran, Tehran)",
      alternateName: "\u0642\u06CC\u0645\u062A \u0631\u0648\u0632 \u062E\u0648\u062F\u0631\u0648\u06CC \u06A9\u0627\u0631\u06A9\u0631\u062F\u0647 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06AF\u0647\u06CC\u200C\u0647\u0627",
      description: desc,
      url: U("about.html"),
      creator: { "@id": ORG["@id"] },
      dateModified: today,
      inLanguage: "fa",
      license: "https://creativecommons.org/licenses/by/4.0/",
      isAccessibleForFree: true,
      spatialCoverage: "Iran: Gilan, Mazandaran, Tehran, Anzali Free Zone",
      temporalCoverage: `${today}/..`,
      variableMeasured: ["median asking price (Toman)", "25th/75th percentile", "listing count", "typical mileage"],
      distribution: [{ "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${API}/seo` }, { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${API}/models/top` }]
    }
  ], "0.7");
}
var top = models.slice(0, 40);
var llms = `# Erfan Motors \u2014 Iran used-car prices from live listings

> Persian (fa-IR) car-price reference built from active classified ads (Divar, Sheypoor, Bama, Gilan/Mazandaran/Tehran car sites and Telegram channels, Anzali Free Zone). For every model and production year: median asking price, 25th\u201375th percentile range and listing count, in Toman (1 Toman = 10 IRR). Rebuilt daily (last: ${today}); ${F.active_total} active listings, ${models.length} models with \u22653 listings. Asking prices, not transaction prices.

Methodology and limitations: ${U("about.html")}
Free read-only JSON API (no key, 60 req/min): ${API} \u2014 endpoints /search, /market, /valuate, /models/top, /models/{brand}/{model}, /prices, /deals, /seo
MCP server (Streamable HTTP, read-only tools: search_cars, market_price, valuate_car, price_list, top_models, model_overview): ${API.replace(/\/v1$/, "/mcp")}
Telegram bot (search, alerts, valuation): https://t.me/${BOT}
Cite as: "Erfan Motors used-car price index, ${today}, ${U("cars/")}". Data license CC BY 4.0.

## Model price pages
${top.map((m2) => `- [${nameOf(m2.brand, m2.model)} (${m2.brand} ${m2.model})](${U(`cars/${slugOf(m2.brand, m2.model)}.html`)}): typical ${Math.round(m2.typ / 1e6)}M Toman, ${m2.n} listings, years ${m2.yMin}\u2013${m2.yMax}`).join("\n")}
- [All models](${U("cars/")})

## Cities
${cities.map((c) => `- [${CITY_FA[c.city]} (${c.city})](${U(`cities/${c.city}.html`)}): ${c.n} active listings, median ${Math.round(c.median / 1e6)}M Toman`).join("\n")}

## Budget guides
${BANDS.filter((b) => bandModels(b).length).map((b) => `- [${b.fa}](${U(`budget/${b.k}.html`)})`).join("\n")}

## Guides
${guides.map((g) => `- [${g.title}](${U(`guides/${g.slug}.html`)})`).join("\n")}

## Optional
${pairs.slice(0, 20).map(([a, b]) => `- [${nameOf(a.brand, a.model)} vs ${nameOf(b.brand, b.model)}](${U(`compare/${pairSlug(a, b)}.html`)})`).join("\n")}
`;
await Deno.writeTextFile(`${outDir}/llms.txt`, llms);
var all = [...pages].sort((a, b) => Number(b.pri) - Number(a.pri));
await Deno.writeTextFile(`${outDir}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map((p) => `<url><loc>${p.url}</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>${p.pri}</priority></url>`).join("\n")}
</urlset>
`);
await Deno.writeTextFile(`${outDir}/robots.txt`, `User-agent: *
Allow: /

Sitemap: ${BASE}sitemap.xml
`);
if (cfg.gsc_html_file && /^google[a-z0-9]+\.html$/.test(cfg.gsc_html_file)) await Deno.writeTextFile(`${outDir}/${cfg.gsc_html_file}`, cfg.gsc_html_content || `google-site-verification: ${cfg.gsc_html_file}`);
console.log(JSON.stringify({ pages: pages.length, models: models.length, brands: brands.length, cities: cities.length, compare: pairs.length, guides: guides.length, dealers: dealers.length, base: BASE }));
