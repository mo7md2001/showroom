/* بيانات الموقع — عدّل من هنا فقط */
const SITE = {
  name: "رَكْبان موتورز",
  nameEn: "RAKBAN MOTORS",
  tagline: "معرض سيارات · مدينة ٦ أكتوبر",
  phone: "201063705088",
  phoneText: "0106 370 5088",
  whatsapp: "201063705088",
  address: "الحي الأول، مدينة ٦ أكتوبر، الجيزة",
  hours: "السبت – الخميس · 10 ص – 9 م",
  hoursFri: "الجمعة · 2 م – 9 م",
  since: 2013,
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B9%D8%B1%D8%B6+%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA+%D9%85%D8%AF%D9%8A%D9%86%D8%A9+6+%D8%A3%D9%83%D8%AA%D9%88%D8%A8%D8%B1"
};

const CARS = [
  {
    id: "bmw-320i", stock: "A-1042", brand: "BMW", brandAr: "بي إم دبليو", model: "320i", modelAr: "320i",
    trim: "Luxury Line", year: 2023, km: 41000, price: 3150000,
    bodyKey: "sedan", body: "سيدان", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "1600 سي سي تيربو", power: "156 حصان",
    color: "أسود", seats: 5, status: "available", tag: "وصل حديثاً",
    desc: "320i موديل 2023 فئة Luxury Line، عداد 41 ألف كم، صيانة دورية بالتوكيل وفواتير محفوظة. العربية بحالة الوكالة من غير أي دهانات، والفرش جلد أصلي زي الجديد.",
    features: ["فتحة سقف بانوراما", "كاميرا خلفية وحساسات", "مقاعد جلد كهرباء بالذاكرة", "شاشة 10.25 بوصة + Apple CarPlay", "مثبت سرعة", "جنوط 18 أصلية"],
    images: ["bmw-320i-1", "bmw-320i-2", "bmw-320i-3"]
  },
  {
    id: "mercedes-c180", stock: "M-2211", brand: "Mercedes", brandAr: "مرسيدس", model: "C180", modelAr: "C180",
    trim: "AMG Line", year: 2022, km: 38500, price: 3290000,
    bodyKey: "sedan", body: "سيدان", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "1500 سي سي تيربو", power: "156 حصان",
    color: "أحمر", seats: 5, status: "available", tag: "",
    desc: "C180 موديل 2022 بفئة AMG Line، عداد 38 ألف كم. عربية ملاكي مش مستعملة شغل، كل الصيانات في التوكيل، والدهان أصلي بالكامل.",
    features: ["بودي كيت AMG", "شاشة MBUX", "كاميرا 360", "فتحة سقف", "إضاءة داخلية محيطية", "جنوط 18 AMG"],
    images: ["c180-1", "c180-2", "c180-3"]
  },
  {
    id: "toyota-corolla", stock: "T-3301", brand: "Toyota", brandAr: "تويوتا", model: "Corolla", modelAr: "كورولا",
    trim: "Comfort", year: 2024, km: 18000, price: 1795000,
    bodyKey: "sedan", body: "سيدان", gearKey: "auto", gear: "أوتوماتيك CVT",
    fuelKey: "petrol", fuel: "بنزين", engine: "1600 سي سي", power: "122 حصان",
    color: "أبيض", seats: 5, status: "available", tag: "عداد قليل",
    desc: "كورولا 2024 فئة Comfort، عداد 18 ألف كم بس، أول يد. عربية اقتصادية في البنزين وقطع غيارها متوفرة في كل حتة.",
    features: ["شاشة لمس + كاميرا خلفية", "تكييف أوتوماتيك", "حساسات ركن", "مثبت سرعة", "مفاتيح سمارت", "جنوط ألومنيوم"],
    images: ["corolla-1", "corolla-2", "corolla-3"]
  },
  {
    id: "hyundai-elantra", stock: "H-1187", brand: "Hyundai", brandAr: "هيونداي", model: "Elantra", modelAr: "إلنترا",
    trim: "Smart", year: 2023, km: 27000, price: 1295000,
    bodyKey: "sedan", body: "سيدان", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "1600 سي سي", power: "128 حصان",
    color: "أبيض", seats: 5, status: "reserved", tag: "",
    desc: "إلنترا 2023 فئة Smart، عداد 27 ألف كم، مالك أول. محجوزة بعربون — بنسجلها هنا للشفافية وبتترجع متاحة لو العربيبة ما اتباعتش.",
    features: ["شاشة 8 بوصة", "كاميرا خلفية", "تكييف أوتوماتيك", "حساسات خلفية", "عجلة قيادة مالتي", "جنوط 16"],
    images: ["elantra-1", "elantra-2", "elantra-3"]
  },
  {
    id: "kia-sportage", stock: "K-2044", brand: "Kia", brandAr: "كيا", model: "Sportage", modelAr: "سبورتاج",
    trim: "LX", year: 2023, km: 31000, price: 1850000,
    bodyKey: "suv", body: "SUV", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "2000 سي سي", power: "155 حصان",
    color: "أبيض", seats: 5, status: "available", tag: "",
    desc: "سبورتاج 2023 الشكل الجديد، عداد 31 ألف كم. عربية عائلية واسعة، صالون نضيف جداً، وماشية 31 ألف بس.",
    features: ["شاشة كبيرة + كاميرا", "تكييف مزدوج", "مقاعد قماش", "حساسات أمامية وخلفية", "مثبت سرعة", "جنوط 17"],
    images: ["sportage-1", "sportage-2", "sportage-3"]
  },
  {
    id: "hyundai-tucson", stock: "H-2019", brand: "Hyundai", brandAr: "هيونداي", model: "Tucson", modelAr: "توسان",
    trim: "Smart", year: 2024, km: 12000, price: 2150000,
    bodyKey: "suv", body: "SUV", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "1600 سي سي تيربو", power: "180 حصان",
    color: "أسود", seats: 5, status: "available", tag: "وصل حديثاً",
    desc: "توسان 2024، عداد 12 ألف كم، مالك أول وضمان الوكيل لسه ساري. العربية عملياً جديدة.",
    features: ["ضمان الوكيل ساري", "شاشة 10.25 بوصة", "كاميرا خلفية", "فتحة سقف", "مقاعد كهرباء", "جنوط 18"],
    images: ["tucson-1", "tucson-2", "tucson-3"]
  },
  {
    id: "skoda-octavia", stock: "S-1420", brand: "Skoda", brandAr: "سكودا", model: "Octavia", modelAr: "أوكتافيا",
    trim: "Style", year: 2023, km: 22000, price: 1690000,
    bodyKey: "sedan", body: "سيدان", gearKey: "auto", gear: "أوتوماتيك DSG",
    fuelKey: "petrol", fuel: "بنزين", engine: "1400 سي سي تيربو", power: "150 حصان",
    color: "أبيض", seats: 5, status: "available", tag: "",
    desc: "أوكتافيا 2023 فئة Style، عداد 22 ألف كم. مساحة صالون كبيرة وشنطة واسعة، موتور تيربو اقتصادي وقوي في نفس الوقت.",
    features: ["شاشة 10 بوصة", "كاميرا خلفية", "تكييف مزدوج", "مثبت سرعة", "حساسات ركن", "جنوط 17"],
    images: ["octavia-1", "octavia-2", "octavia-3"]
  },
  {
    id: "chery-tiggo8", stock: "C-1902", brand: "Chery", brandAr: "شيري", model: "Tiggo 8 Pro", modelAr: "تيجو 8 برو",
    trim: "Comfort", year: 2023, km: 25000, price: 1590000,
    bodyKey: "suv", body: "SUV 7 مقاعد", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "1600 سي سي تيربو", power: "197 حصان",
    color: "أسود", seats: 7, status: "available", tag: "",
    desc: "تيجو 8 برو 2023 سبع مقاعد، عداد 25 ألف كم. تجهيزات كتير مقابل السعر، مناسبة للعيلة الكبيرة.",
    features: ["7 مقاعد", "شاشة مزدوجة 12.3", "كاميرا 360", "فتحة سقف بانوراما", "مقاعد جلد كهرباء", "جنوط 18"],
    images: ["tiggo8-1", "tiggo8-2", "tiggo8-3"]
  },
  {
    id: "mg-zs", stock: "G-0811", brand: "MG", brandAr: "إم جي", model: "ZS", modelAr: "ZS",
    trim: "Luxury", year: 2024, km: 9000, price: 1120000,
    bodyKey: "crossover", body: "كروس أوفر", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "1500 سي سي", power: "120 حصان",
    color: "أبيض", seats: 5, status: "sold", tag: "",
    desc: "إم جي ZS 2024، عداد 9 آلاف كم. اتباعت — بنسيبها معروضة كمرجع للسعر، ولو عايز واحدة زيها بنجيبها لك في أسبوع.",
    features: ["شاشة لمس", "كاميرا خلفية", "فتحة سقف", "تكييف أوتوماتيك", "حساسات ركن", "جنوط 17"],
    images: ["mgzs-1", "mgzs-2", "mgzs-3"]
  },
  {
    id: "peugeot-2008", stock: "P-1765", brand: "Peugeot", brandAr: "بيجو", model: "2008", modelAr: "2008",
    trim: "Allure", year: 2023, km: 20000, price: 1290000,
    bodyKey: "crossover", body: "كروس أوفر", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "1200 سي سي تيربو", power: "130 حصان",
    color: "برتقالي", seats: 5, status: "available", tag: "",
    desc: "بيجو 2008 موديل 2023 فئة Allure، عداد 20 ألف كم. تصميم أوروبي وتجهيزات كاملة، وموتور تيربو اقتصادي.",
    features: ["i-Cockpit", "شاشة لمس 7 بوصة", "كاميرا خلفية", "مثبت سرعة", "حساسات ركن", "جنوط 17"],
    images: ["p2008-1", "p2008-2", "p2008-3"]
  },
  {
    id: "audi-a4", stock: "A-0930", brand: "Audi", brandAr: "أودي", model: "A4", modelAr: "A4",
    trim: "S line", year: 2022, km: 35000, price: 2850000,
    bodyKey: "sedan", body: "سيدان", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "2000 سي سي تيربو", power: "190 حصان",
    color: "أحمر", seats: 5, status: "available", tag: "",
    desc: "A4 موديل 2022 فئة S line، عداد 35 ألف كم. حالة نادرة، صيانة كاملة وفواتير موجودة.",
    features: ["بودي S line", "شاشة MMI", "كاميرا خلفية", "مقاعد جلد رياضية", "فتحة سقف", "جنوط 18"],
    images: ["a4-1", "a4-2", "a4-3"]
  },
  {
    id: "mercedes-glc", stock: "M-0505", brand: "Mercedes", brandAr: "مرسيدس", model: "GLC 300", modelAr: "GLC 300",
    trim: "4MATIC", year: 2023, km: 24000, price: 4150000,
    bodyKey: "suv", body: "SUV", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "2000 سي سي تيربو", power: "258 حصان",
    color: "أبيض", seats: 5, status: "available", tag: "وصل حديثاً",
    desc: "GLC 300 موديل 2023 بدفع رباعي 4MATIC، عداد 24 ألف كم. أعلى فئة متاحة عندنا حالياً.",
    features: ["دفع رباعي 4MATIC", "شاشة MBUX", "كاميرا 360", "فتحة سقف بانوراما", "مقاعد جلد كهرباء", "جنوط 19"],
    images: ["glc-1", "glc-2", "glc-3"]
  },
  {
    id: "nissan-sunny", stock: "N-2277", brand: "Nissan", brandAr: "نيسان", model: "Sunny", modelAr: "صني",
    trim: "SV", year: 2024, km: 15000, price: 985000,
    bodyKey: "sedan", body: "سيدان", gearKey: "auto", gear: "أوتوماتيك CVT",
    fuelKey: "petrol", fuel: "بنزين", engine: "1600 سي سي", power: "118 حصان",
    color: "رمادي", seats: 5, status: "available", tag: "عداد قليل",
    desc: "صني 2024 فئة SV، عداد 15 ألف كم. أرخص عربية في المعرض وأكثرها اقتصادية في التشغيل.",
    features: ["شاشة لمس", "كاميرا خلفية", "تكييف", "حساسات ركن", "مفاتيح سمارت", "جنوط 15"],
    images: ["sunny-1", "sunny-2", "sunny-3"]
  },
  {
    id: "bmw-x1", stock: "X-1140", brand: "BMW", brandAr: "بي إم دبليو", model: "X1", modelAr: "X1",
    trim: "sDrive18i", year: 2023, km: 19000, price: 2590000,
    bodyKey: "suv", body: "SUV", gearKey: "auto", gear: "أوتوماتيك",
    fuelKey: "petrol", fuel: "بنزين", engine: "1500 سي سي تيربو", power: "156 حصان",
    color: "أبيض", seats: 5, status: "available", tag: "",
    desc: "X1 موديل 2023 الشكل الجديد، عداد 19 ألف كم. عربية صغيرة الحجم عملياً في المدينة وواسعة من جوه.",
    features: ["شاشة منحنية iDrive", "كاميرا خلفية", "فتحة سقف بانوراما", "مقاعد كهرباء", "حساسات ركن", "جنوط 18"],
    images: ["x1-1", "x1-2", "x1-3"]
  }
];
