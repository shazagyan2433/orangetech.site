/**
 * Orange Tech — High-Tech Cyber Design System & Interactive Architecture
 */

let PHONE_RAW = "07515453655";
let WHATSAPP_URL = "https://wa.me/9647739790043";
let CONTACT_INTL = "9647739790043";
let siteApiPayload = null;
const FEEDBACK_FALLBACK = "assets/feedback/placeholder.svg";

const translations = {
  ku: {
    dir: "rtl",
    fontClass: "font-rtl",
    brandSubtitle: "Orange Tech",
    heroName: "شازیار وشیار — Orange Tech",
    badge: "گەشەپێدەری فول ستاک و پسپۆڕی بازاڕکردنی دیجیتاڵ",
    availableStatus: "ئامادەم بۆ وەرگرتنی پرۆژەی نوێ",
    availableDot: "بەردەست بۆ کار",
    tabAll: "هەموو",
    tabServices: "خزمەتگوزارییەکان",
    tabCourses: "کۆرسەکان",
    tabFeedbacks: "ئەنجام و فیدباک",
    tabPayments: "پارەدان",
    sectionServices: "خزمەتگوزارییە پێشکەوتووەکان",
    sectionServicesSub: "چارەسەری تەکنەلۆژی و بازاڕکردنی مۆدێرن بە دیزاینی پێشکەوتوو",
    sectionCourses: "ماستەرکلاس و کۆرسە تایبەتەکان",
    sectionCoursesSub: "فێربوونی پراکتیکی بۆ ئاستی نێودەوڵەتی بە نوێترین ستاندارد",
    sectionFeedbacks: "ئەنجامی کەمپەینەکانی سپۆنسەر",
    sectionFeedbacksSub: "بەڵگە و ئەنجامی سەلمێنراوی سەدان کەمپەینی ڕاستەقینە بۆ کڕیاران",
    sectionSocial: "تۆڕە کۆمەڵایەتییەکان",
    sectionSocialSub: "لە گشت پلاتفۆڕمەکان پەیوەندیمان پێوە بکەن بۆ نوێترین خزمەتگوزاری و ئۆفەرەکان",
    socialTiktokTitle: "تیک تۆک",
    socialTiktokHandle: "@orange_tech0",
    socialSnapTitle: "سناپچات",
    socialSnapHandle: "orangetech0",
    socialFbPageTitle: "پەیجی فەیسبووک",
    socialFbPageBadge: "Orange Tech (پەیجی فەرمی)",
    socialFbProfileTitle: "فەیسبووکی شەخسی",
    socialFbProfileBadge: "شازیار وشیار (تایبەت)",
    sectionPayments: "ڕێگاکانی پارەدان و حەواڵە",
    service1Label: "تەکنەلۆژیا و سیستم",
    service1Title: "دروستکردنی وێبسایت و ئەپڵیکەیشن بە بەرزترین ئاست",
    service1Desc: "دیزاینی تایبەت، خێرایی بێوێنە و بەستنەوەی سیستمی داتابەیسی پێشکەوتوو بە نوێترین تەکنەلۆژیا.",
    service2Label: "گەشەی بازرگانی",
    service2Title: "سپۆنسەرکردنی پرۆفێشناڵ و بەڕێوەبردنی کەمپەین",
    service2Desc: "تارگێتکردنی وردی کڕیار لەسەر مێتا، تیکتۆک، و سناپچات بۆ بەدەستهێنانی بەرزترین قازانج و فرۆش.",
    service3Label: "پاراستن و ئەمنییەت",
    service3Title: "چارەسەرکردن و پاراستنی تەواوی سۆشیاڵ میدیا",
    service3Desc: "سکیوریتی بەهێز، چارەسەری کێشە تەکنیکییەکان و گەشەپێدانی فەرمیی پەیج و ئەکاونتەکان.",
    serviceCta: "داواکردنی خزمەتگوزاری",
    waService1: "سڵاو، دەمەوێت داوای خزمەتگوزاری دروستکردنی وێبسایت و ئەپڵیکەیشن بکەم — Orange Tech",
    waService2: "سڵاو، دەمەوێت داوای خزمەتگوزاری سپۆنسەرکردن و بەڕێوەبردنی کەمپەین بکەم — Orange Tech",
    waService3: "سڵاو، دەمەوێت داوای خزمەتگوزاری چارەسەر و پاراستنی سۆشیاڵ میدیا بکەم — Orange Tech",
    course1Title: "کۆرسی فوول ستاک بە ژیری دەستکرد (AI)",
    course1Desc: "فێربوونی دروستکردنی وێبسایت، ئەپ و سیستم بە نوێترین تەکنەلۆژیای سەردەم و AI",
    course1Badge: "تۆمارکردن کراوەیە • +١٥٠ فێرخواز",
    course2Title: "کۆرسی ئەدڤانسی سپۆنسەرکردن",
    course2Desc: "شارەزابوونی تەواوی نهێنییەکانی ڕێکلامی بەهێز بۆ هەموو پلاتفۆرمەکان بە سیستەمی CBO",
    course2Badge: "ئاستی پێشکەوتوو • +١٠٠ فێرخواز",
    course3Title: "کۆرسی هەرزانکردنی فەرمیی سۆشیاڵ میدیا",
    course3Desc: "ڕێگە یاسایی و فەرمییەکان بۆ دەستکەوتنی باشترین ئۆفەر و کرێدیت",
    course3Badge: "ڕێگەی فەرمی • +٥٠ فێرخواز",
    courseEnroll: "بەشداریکردن لە کۆرس",
    waCourse1: "سڵاو، دەمەوێت بەشداری لە کۆرسی فوول ستاک بە AI بکەم — Orange Tech",
    waCourse2: "سڵاو، دەمەوێت بەشداری لە کۆرسی ئەدڤانسی سپۆنسەرکردن بکەم — Orange Tech",
    waCourse3: "سڵاو، دەمەوێت بەشداری لە کۆرسی هەرزانکردنی فەرمیی سۆشیاڵ میدیا بکەم — Orange Tech",
    galleryHint: "بۆ بینینی قەبارەی تەواو کلیک لەسەر کارتەکان بکە",
    galleryIntro: "ئەنجامی کەمپەینی سەرکەوتوو",
    gallery1: "ئەنجامی کەمپەینی فرۆش ١",
    gallery2: "ئەنجامی کەمپەینی سپۆنسەر ٢",
    gallery3: "ئەنجامی کەمپەینی بەهێز ٣",
    gallery4: "ئەنجامی سەرکەوتوو ٤",
    gallery5: "ئەنجامی سپۆنسەری تیکتۆک ٥",
    gallery6: "ئەنجامی فرۆشتنی بەردەوام ٦",
    gallery7: "ئەنجامی گەورەی بازاڕکردن ٧",
    gallery8: "ئەنجامی کەمپەینی مێتا ٨",
    gallery9: "ئەنجامی کەمپەینی سناپچات ٩",
    gallery10: "ئەنجامی گشتی ١٠",
    paymentAlert: "⚠️ تکایە پێشەکی پارە وەردەگیرێت بۆ زۆربەی کارەکان، بۆیە وێنەی وەسڵەکەت لەگەڵ داواکارییەکەت بنێرە.",
    paymentFib: "بانکی یەکەمی عێراق (FIB)",
    paymentFibRef: "PQ4R-XN5K-BEZE",
    paymentFastpay: "FastPay (فاست پەی)",
    paymentQi: "Qi Card (ماستەرکارد)",
    paymentQiCaption: "SHAZIAR WASHYAR",
    copyNumber: "کۆپیکردنی ژمارە",
    copied: "کۆپی کرا!",
    copiedToast: "ژمارەکە بەسەرکەوتوویی کۆپیکرا!",
    whatsapp: "واتسئاپ",
    telegram: "تێلێگرام",
    call: "پەیوەندی",
    close: "داخستن",
    enroll: "تۆمارکردن",
    navHome: "سەرەتا",
    navWhatsapp: "واتسئاپ",
    navTelegram: "تێلێگرام",
    footerTitle: "شازیار وشیار — Orange Tech",
    footerBadge: "دامەزرێنەر و گەشەپێدەری فول ستاک & پسپۆڕی دیجیتاڵ مارکێتینگ",
    footerAboutTitle: "دەربارەی من و ئەزموون",
    footerBio: "بە ئەزموونی زیاتر لە ٤ ساڵ خزمەتکردنی بەردەوام لە بواری سۆشیاڵ میدیا، ڕێکلامی بەهێز (سپۆنسەر)، گەشەپێدانی سیستم و فێرکردنی سەدان فێرخواز لە کۆرسە پیشەییەکانماندا.",
    footerStat1: "٤+ ساڵ ئەزموونی پرۆفێشناڵ",
    footerStat2: "شارەزایی تەواو لە گشت بوارەکانی سۆشیاڵ میدیا",
    footerStat3: "+٣٠٠ فێرخوازی پێگەیەنراو",
    footerLocation: "عێراق — کوردستان، سلێمانی (Sulaymaniyah, Kurdistan)",
    footerCopyright: "© 2026 تەواوی مافەکان پارێزراوە بۆ Orange Tech | شازیار وشیار",
    techStackTitle: "تەکنەلۆژیا و کەرەستە بەکارهاتووەکان",
    payTabFib: "FIB Bank",
    payTabFastpay: "FastPay",
    payTabQi: "Qi Card",
  },
  ar: {
    dir: "rtl",
    fontClass: "font-rtl",
    brandSubtitle: "Orange Tech",
    heroName: "شازیار وشیار — Orange Tech",
    badge: "مطور فول ستاك ومتخصص في التسويق الرقمي",
    availableStatus: "متاح للمشاريع الجديدة والتطوير",
    availableDot: "متاح للعمل",
    tabAll: "الكل",
    tabServices: "الخدمات",
    tabCourses: "الدورات",
    tabFeedbacks: "النتائج والتقييمات",
    tabPayments: "الدفع",
    sectionServices: "الخدمات الاحترافية",
    sectionServicesSub: "حلول تقنية وتسويقية متقدمة لأفضل العلامات التجارية والشركات",
    sectionCourses: "ماستركلاس ودورات تدريبية",
    sectionCoursesSub: "تعليم عملي وتطبيقي وفق أحدث المعايير العالمية",
    sectionFeedbacks: "نتائج وإحصائيات الحملات الإعلانية",
    sectionFeedbacksSub: "بيانات حية وأدلة موثقة لمئات الحملات الناجحة",
    sectionSocial: "منصات التواصل الاجتماعي",
    sectionSocialSub: "تواصل معنا عبر مختلف المنصات للاطلاع على أحدث الخدمات والعروض الحصرية",
    socialTiktokTitle: "تيك توك",
    socialTiktokHandle: "@orange_tech0",
    socialSnapTitle: "سناب شات",
    socialSnapHandle: "orangetech0",
    socialFbPageTitle: "صفحة فيسبوك",
    socialFbPageBadge: "Orange Tech (الصفحة الرسمية)",
    socialFbProfileTitle: "فيسبوك شخصي",
    socialFbProfileBadge: "شازیار وشیار (شخصي)",
    sectionPayments: "طرق الدفع والتحويل",
    service1Label: "الأنظمة والتقنية",
    service1Title: "تطوير مواقع وتطبيقات بأعلى المعايير",
    service1Desc: "تصميم مخصص فائق السرعة، وربط أنظمة قواعد بيانات متطورة بأحدث التقنيات الحديثة.",
    service2Label: "النمو التسويقي",
    service2Title: "إعلانات احترافية وإدارة حملات موجهة",
    service2Desc: "استهداف فائق الدقة على ميتا، تيك توك وسناب شات لتحقيق أعلى مبيعات وأفضل عائد.",
    service3Label: "الحماية والأمان",
    service3Title: "حلول وحماية متكاملة لمنصات التواصل",
    service3Desc: "أمان متقدم، حل المشاكل التقنية واسترجاع الحسابات وتطوير الصفحات رسمياً.",
    serviceCta: "طلب الخدمة",
    waService1: "مرحباً، أريد طلب خدمة إنشاء موقع وتطبيق — Orange Tech",
    waService2: "مرحباً، أريد طلب خدمة الإعلانات وإدارة الحملات — Orange Tech",
    waService3: "مرحباً، أريد طلب خدمة حلول وحماية السوشيال ميديا — Orange Tech",
    course1Title: "دورة فول ستاك بالذكاء الاصطناعي",
    course1Desc: "تعلم بناء المواقع والتطبيقات والأنظمة بأحدث التقنيات وأدوات الذكاء الاصطناعي",
    course1Badge: "التسجيل مفتوح • +١٥٠ متعلم",
    course2Title: "دورة الإعلانات الممولة المتقدمة",
    course2Desc: "إتقان أسرار الإعلانات القوية لجميع المنصات باستخدام استراتيجيات CBO الموسعة",
    course2Badge: "مستوى متقدم • +١٠٠ متعلم",
    course3Title: "دورة التوفير الرسمي في السوشيال ميديا",
    course3Desc: "طرق قانونية ورسمية للحصول على أفضل العروض والاعتمادات الإعلانية",
    course3Badge: "طرق رسمية • +٥٠ متعلم",
    courseEnroll: "الانضمام للدورة",
    waCourse1: "مرحباً، أريد الانضمام لدورة فول ستاك بالذكاء الاصطناعي — Orange Tech",
    waCourse2: "مرحباً، أريد الانضمام لدورة الإعلانات المتقدمة — Orange Tech",
    waCourse3: "مرحباً، أريد الانضمام لدورة التوفير الرسمي — Orange Tech",
    galleryHint: "انقر على الصور للتكبير وعرض التفاصيل",
    galleryIntro: "جانب من أعمال ونتائج عملائنا الكرام",
    gallery1: "نتيجة حملة مبيعات ١",
    gallery2: "نتيجة إعلان ممول ٢",
    gallery3: "نتيجة حملة تفاعل ٣",
    gallery4: "نتيجة مميزة ٤",
    gallery5: "نتيجة حملة تيك توك ٥",
    gallery6: "نتيجة مبيعات مستمرة ٦",
    gallery7: "نتيجة تسويق واسعة ٧",
    gallery8: "نتيجة حملة ميتا ٨",
    gallery9: "نتيجة حملة سناب شات ٩",
    gallery10: "نتيجة شاملة ١٠",
    paymentAlert: "⚠️ يُطلب دفع مقدم لمعظم أعمالنا، نرجو إرسال صورة وصل الدفع عند طلب الخدمة.",
    paymentFib: "المصرف العراقي الأول (FIB)",
    paymentFibRef: "PQ4R-XN5K-BEZE",
    paymentFastpay: "FastPay (فاست بي)",
    paymentQi: "Qi Card (كي كارد)",
    paymentQiCaption: "SHAZIAR WASHYAR",
    copyNumber: "نسخ الرقم",
    copied: "تم النسخ!",
    copiedToast: "تم نسخ الرقم بنجاح إلى الحافظة!",
    whatsapp: "واتساب",
    telegram: "تيليجرام",
    call: "اتصال",
    close: "إغلاق",
    enroll: "التسجيل",
    navHome: "الرئيسية",
    navWhatsapp: "واتساب",
    navTelegram: "تيليجرام",
    footerTitle: "شازیار وشیار — Orange Tech",
    footerBadge: "مؤسس ومطور فول ستاك وخبير التسويق الرقمي",
    footerAboutTitle: "نبذة عني وخبرتي",
    footerBio: "خبرة تفوق 4 سنوات من العمل الناجح في إدارة وتطوير السوشيال ميديا، إطلاق الحملات الممولة، وتطوير المنظومات التقنية، وتخريج مئات الطلاب في دوراتنا الحصرية.",
    footerStat1: "+4 سنوات خبرة احترافية",
    footerStat2: "إتقان كامل لجميع منصات التواصل",
    footerStat3: "+300 متدرب ومتعلم",
    footerLocation: "العراق — كردستان، السليمانية (Sulaymaniyah, Kurdistan)",
    footerCopyright: "© 2026 جميع الحقوق محفوظة لـ Orange Tech | شازیار وشیار",
    techStackTitle: "التقنيات والأدوات المستخدمة",
    payTabFib: "FIB Bank",
    payTabFastpay: "FastPay",
    payTabQi: "Qi Card",
  },
  en: {
    dir: "ltr",
    fontClass: "font-ltr",
    brandSubtitle: "Orange Tech",
    heroName: "Shazyar Wshyar — Orange Tech",
    badge: "Full Stack Developer & Digital Marketing Specialist",
    availableStatus: "Available for new projects & contracts",
    availableDot: "Available for work",
    tabAll: "All",
    tabServices: "Services",
    tabCourses: "Courses",
    tabFeedbacks: "Campaign Results",
    tabPayments: "Payments",
    sectionServices: "Specialized Services",
    sectionServicesSub: "High-end engineering & data-driven marketing for ambitious brands",
    sectionCourses: "Masterclasses & Courses",
    sectionCoursesSub: "Elite hands-on courses designed to accelerate your technical career",
    sectionFeedbacks: "Campaign Results & Proof",
    sectionFeedbacksSub: "Verified live proofs and metrics from dozens of scaled client campaigns",
    sectionSocial: "Social Channels & Connect",
    sectionSocialSub: "Connect with us across all channels for latest updates, tech insights & offers",
    socialTiktokTitle: "TikTok",
    socialTiktokHandle: "@orange_tech0",
    socialSnapTitle: "Snapchat",
    socialSnapHandle: "orangetech0",
    socialFbPageTitle: "Facebook Page",
    socialFbPageBadge: "Orange Tech (Official Page)",
    socialFbProfileTitle: "Personal Facebook",
    socialFbProfileBadge: "Shazyar Wshyar (Personal)",
    sectionPayments: "Payment & Transfer Methods",
    service1Label: "Engineering & Cloud",
    service1Title: "Full-Stack Web & Mobile Applications",
    service1Desc: "Custom high-performance design, ultra-fast TTFB, and scalable database architecture with Next.js & modern stacks.",
    service2Label: "Growth & Performance",
    service2Title: "Performance Marketing & Campaign Scaling",
    service2Desc: "Precision targeting across Meta, TikTok, and Snapchat to drive maximum conversions, ROAS, and qualified leads.",
    service3Label: "Security & Page Growth",
    service3Title: "Social Media Care & Cyber Protection",
    service3Desc: "Enterprise-grade protection, rapid account recovery, technical fixes, and verified growth strategies.",
    serviceCta: "Request Service",
    waService1: "Hi, I'd like to request custom web & application development — Orange Tech",
    waService2: "Hi, I'd like to request performance ads & campaign scaling — Orange Tech",
    waService3: "Hi, I'd like to request social media support & cybersecurity — Orange Tech",
    course1Title: "Full Stack AI Masterclass",
    course1Desc: "Master building full-stack web applications, AI integrations, and backend architectures from scratch.",
    course1Badge: "Enrollment Open • +150 Learners",
    course2Title: "Advanced Ad Scaling Masterclass",
    course2Desc: "Deep dive into multi-channel paid acquisition, pixel setup, CBO scaling, and creative optimization.",
    course2Badge: "Advanced Level • +100 Learners",
    course3Title: "Official Social Media Cost-Saving",
    course3Desc: "Legal, official methods to acquire promotional credits and optimize marketing budgets.",
    course3Badge: "Official Credits • +50 Learners",
    courseEnroll: "Enroll Now",
    waCourse1: "Hi, I want to enroll in the Full Stack AI Masterclass — Orange Tech",
    waCourse2: "Hi, I want to enroll in the Advanced Sponsoring course — Orange Tech",
    waCourse3: "Hi, I want to enroll in the Social Cost-Saving course — Orange Tech",
    galleryHint: "Click any card to expand full resolution results",
    galleryIntro: "Major Client Campaign Performance",
    gallery1: "Sponsor Campaign Result 1",
    gallery2: "Sponsor Campaign Result 2",
    gallery3: "Sponsor Campaign Result 3",
    gallery4: "Sponsor Campaign Result 4",
    gallery5: "Sponsor Campaign Result 5",
    gallery6: "Sponsor Campaign Result 6",
    gallery7: "Sponsor Campaign Result 7",
    gallery8: "Sponsor Campaign Result 8",
    gallery9: "Sponsor Campaign Result 9",
    gallery10: "Sponsor Campaign Result 10",
    paymentAlert: "⚠️ Upfront payment is required for most engagements. Please provide a transfer receipt screenshot.",
    paymentFib: "First Iraqi Bank (FIB)",
    paymentFibRef: "PQ4R-XN5K-BEZE",
    paymentFastpay: "FastPay",
    paymentQi: "Qi Card",
    paymentQiCaption: "SHAZIAR WASHYAR",
    copyNumber: "Copy Number",
    copied: "Copied!",
    copiedToast: "Account number copied to clipboard!",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    call: "Call",
    close: "Close",
    enroll: "Enroll",
    navHome: "Home",
    navWhatsapp: "WhatsApp",
    navTelegram: "Telegram",
    footerTitle: "Shazyar Wshyar — Orange Tech",
    footerBadge: "Founder, Full Stack Developer & Digital Strategist",
    footerAboutTitle: "About & Engineering Background",
    footerBio: "Over 4 years of continuous, proven excellence in full-stack architecture, paid acquisition, high-impact growth campaigns, and training hundreds of developers and marketers.",
    footerStat1: "4+ Years Professional Experience",
    footerStat2: "Complete Cross-Platform Social Expertise",
    footerStat3: "+300 Graduates & Students",
    footerLocation: "Iraq — Kurdistan, Sulaymaniyah",
    footerCopyright: "© 2026 Orange Tech | Shazyar Wshyar. All rights reserved.",
    techStackTitle: "Core Technologies & Tools",
    payTabFib: "FIB Bank",
    payTabFastpay: "FastPay",
    payTabQi: "Qi Card",
  },
};

const STORAGE_KEY = "orange-tech-lang";
let currentLang = localStorage.getItem(STORAGE_KEY) || "ku";
let activeTab = "all";

function t(key) {
  return translations[currentLang]?.[key] ?? translations.en?.[key] ?? key;
}

function applyTranslations() {
  const dict = translations[currentLang] || translations.ku;
  document.documentElement.lang = currentLang === "ku" ? "ckb" : currentLang === "ar" ? "ar" : "en";
  document.documentElement.dir = dict.dir;
  document.body.classList.remove("font-rtl", "font-ltr");
  document.body.classList.add(dict.fontClass);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  document.querySelectorAll(".copy-btn .copy-tooltip").forEach((tooltip) => {
    tooltip.textContent = t("copied");
  });

  updateWhatsAppLinks();
  refreshFeedbackCaptions();
}

function refreshFeedbackCaptions() {
  document.querySelectorAll(".feedback-card-clean .feedback-caption").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
}

function whatsAppHref(messageKey) {
  if (!messageKey) return WHATSAPP_URL;
  const msg = t(messageKey);
  return `${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`;
}

function updateWhatsAppLinks() {
  document.querySelectorAll("[data-href-whatsapp]").forEach((a) => {
    const key = a.getAttribute("data-wa-i18n");
    a.href = whatsAppHref(key);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  if (siteApiPayload) {
    renderServicesFromApi(siteApiPayload.services);
    renderCoursesFromApi(siteApiPayload.courses);
    renderProjectsFromApi(siteApiPayload.projects);
  }
  applyTranslations();
  contactLinks();
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function initLanguageSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
}

/* ==========================================================================
   Automated Cyber Particles & Continuous Floating Background
   ========================================================================== */
function initCyberCanvas() {
  const canvas = document.getElementById("cyber-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: -1000, y: -1000 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
  }

  function createParticles() {
    particles = [];
    const count = Math.min(Math.floor((width * height) / 16000), 75);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.35 - Math.random() * 0.45, // continuously float upwards
        radius: Math.random() * 1.8 + 1,
        baseAlpha: Math.random() * 0.25 + 0.15,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }
  }

  let frameCount = 0;

  function render() {
    frameCount++;
    ctx.clearRect(0, 0, width, height);

    // Update & draw particles continuously
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Wrap edges
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Pulsating alpha
      const currentAlpha = p.baseAlpha + Math.sin(frameCount * p.pulseSpeed + p.pulseOffset) * 0.1;

      // Subtle interaction if mouse is nearby
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const isNearMouse = dist < 140;

      ctx.fillStyle = isNearMouse ? "rgba(251, 146, 60, 0.75)" : `rgba(249, 115, 22, ${Math.max(currentAlpha, 0.08)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, isNearMouse ? p.radius * 1.5 : p.radius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle constellation lines between nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const lineDx = p.x - p2.x;
        const lineDy = p.y - p2.y;
        const lineDist = Math.sqrt(lineDx * lineDx + lineDy * lineDy);

        if (lineDist < 100) {
          const lineAlpha = (1 - lineDist / 100) * 0.12;
          ctx.strokeStyle = `rgba(249, 115, 22, ${lineAlpha})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener("mouseleave", () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  resize();
  render();
}

/* ==========================================================================
   Section Filter Tabs
   ========================================================================== */
function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const sections = {
    services: document.getElementById("section-services"),
    courses: document.getElementById("section-courses"),
    feedbacks: document.getElementById("section-feedbacks"),
    social: document.getElementById("section-social"),
    payments: document.getElementById("section-payments"),
  };

  function updateFilter(tab) {
    activeTab = tab;
    buttons.forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));

    Object.entries(sections).forEach(([key, el]) => {
      if (!el) return;
      let show = tab === "all" || tab === key;
      if (key === "social") {
        show = tab === "all" || tab === "feedbacks" || tab === "payments";
      }
      el.classList.toggle("hidden-filter", !show);
      if (show) {
        el.classList.add("section-fade-in");
        setTimeout(() => el.classList.remove("section-fade-in"), 400);
      }
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => updateFilter(btn.dataset.tab));
  });

  updateFilter("all");
}

/* ==========================================================================
   Toast Notifications
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById("app-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "app-toast";
    toast.className = "app-toast";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <div class="toast-inner">
      <span class="toast-icon">
        <svg class="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
      </span>
      <span class="toast-text">${message}</span>
    </div>
  `;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* ==========================================================================
   Clipboard Copy
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy || PHONE_RAW;
      const clean = text.replace(/\s/g, "");
      try {
        await navigator.clipboard.writeText(clean);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = clean;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const tooltip = btn.querySelector(".copy-tooltip");
      if (tooltip) {
        tooltip.classList.add("show");
        setTimeout(() => tooltip.classList.remove("show"), 2000);
      }
      showToast(t("copiedToast") || "ژمارەکە کۆپیکرا!");
    });
  });
}

/* ==========================================================================
   Spotlight Cursor-Following Border Glow
   ========================================================================== */
function initSpotlightCards() {
  const cards = document.querySelectorAll(".service-tech-card, .course-tech-card, .feedback-card-clean");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
function initScrollAnimations() {
  const targets = document.querySelectorAll(".reveal-on-scroll");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Horizontal Swipeable Carousel (Sponsor Proofs)
   ========================================================================== */
function initFeedbackCarousel() {
  const container = document.getElementById("feedback-carousel");
  const track = document.getElementById("feedback-track");
  const btnPrev = document.getElementById("carousel-prev");
  const btnNext = document.getElementById("carousel-next");
  const dotsContainer = document.getElementById("carousel-dots");
  if (!container || !track) return;

  const items = track.querySelectorAll(".feedback-card-clean");
  if (!items.length) return;

  if (dotsContainer) {
    dotsContainer.innerHTML = "";
    items.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = `carousel-dot ${idx === 0 ? "active" : ""}`;
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.addEventListener("click", () => {
        items[idx].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      });
      dotsContainer.appendChild(dot);
    });
  }

  function updateActiveDot() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll(".carousel-dot");
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let closestIdx = 0;
    let minDiff = Infinity;
    items.forEach((item, idx) => {
      const rect = item.getBoundingClientRect();
      const itemCenter = rect.left + rect.width / 2;
      const diff = Math.abs(containerCenter - itemCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === closestIdx);
    });
  }

  container.addEventListener("scroll", updateActiveDot, { passive: true });

  const isRtl = () => document.documentElement.dir === "rtl";

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      const amount = container.clientWidth * 0.75;
      container.scrollBy({ left: isRtl() ? amount : -amount, behavior: "smooth" });
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      const amount = container.clientWidth * 0.75;
      container.scrollBy({ left: isRtl() ? -amount : amount, behavior: "smooth" });
    });
  }
}

/* ==========================================================================
   Payment Tabs Switcher
   ========================================================================== */
function initPaymentTabs() {
  const tabBtns = document.querySelectorAll(".payment-subtab-btn");
  const cards = document.querySelectorAll(".payment-panel");
  if (!tabBtns.length || !cards.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-payment-target");
      tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        const isMatch = card.getAttribute("data-payment-panel") === target;
        card.classList.toggle("active", isMatch);
        if (isMatch) {
          card.classList.add("payment-fade-in");
          setTimeout(() => card.classList.remove("payment-fade-in"), 300);
        }
      });
    });
  });
}

/* ==========================================================================
   Modals & Lightbox
   ========================================================================== */
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("open");
  document.body.style.overflow = "";
}

function initModals() {
  document.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", () => {
      const modal = el.closest(".modal-backdrop");
      if (modal) closeModal(modal.id);
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal.id);
    });
  });

  document.getElementById("btn-home")?.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
    }
  });
}

function attachFeedbackImageFallback(img) {
  const intended = img.getAttribute("data-full-src") || img.src;
  img.dataset.fullSrc = intended;
  img.addEventListener("error", () => {
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = "1";
      img.src = FEEDBACK_FALLBACK;
      img.dataset.fullSrc = FEEDBACK_FALLBACK;
      img.classList.add("is-placeholder");
    }
  });
}

function initFeedbackGrid() {
  const grid = document.getElementById("feedback-track");
  if (!grid) return;

  grid.querySelectorAll("img").forEach(attachFeedbackImageFallback);
  refreshFeedbackCaptions();
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function initGallery() {
  const track = document.getElementById("feedback-track");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  if (!track) return;

  const openItem = (item) => {
    const img = item.querySelector("img");
    const src = img?.dataset.fullSrc || item.dataset.full || img?.currentSrc || img?.src;
    const capKey = item.dataset.i18nCaption;
    if (lightboxImg && src) {
      lightboxImg.src = src;
      lightboxImg.classList.toggle("is-placeholder", img?.classList.contains("is-placeholder"));
    }
    if (lightboxCaption && capKey) lightboxCaption.textContent = t(capKey);
    openModal("modal-lightbox");
  };

  track.addEventListener("click", (e) => {
    const item = e.target.closest(".feedback-card-clean");
    if (item && track.contains(item)) openItem(item);
  });

  track.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const item = e.target.closest(".feedback-card-clean");
    if (item && track.contains(item)) {
      e.preventDefault();
      openItem(item);
    }
  });
}

function initLucide() {
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

function secureExternalLinks() {
  document.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach((a) => {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
}

function contactLinks() {
  const tg = `https://t.me/+${CONTACT_INTL}`;
  const tel = `tel:+${CONTACT_INTL}`;

  updateWhatsAppLinks();
  document.querySelectorAll("[data-href-telegram]").forEach((a) => {
    a.href = tg;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
  document.querySelectorAll("[data-href-tel]").forEach((a) => {
    a.href = tel;
  });

  secureExternalLinks();
}

function initFloatingDock() {
  const dock = document.getElementById("bottom-floating-nav");
  if (!dock) return;

  const links = dock.querySelectorAll(".nav-action");
  links.forEach((link) => {
    link.addEventListener("click", () => {
      link.classList.add("nav-bounce");
      setTimeout(() => link.classList.remove("nav-bounce"), 400);
    });
  });
}

function pickI18n(value, lang) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.en ?? value.ku ?? value.ar ?? "";
}

function mergeApiTranslations(apiTranslations) {
  if (!apiTranslations || typeof apiTranslations !== "object") return;
  for (const lang of ["ku", "ar", "en"]) {
    translations[lang] = translations[lang] || {};
    for (const [key, block] of Object.entries(apiTranslations)) {
      if (block && typeof block === "object") {
        translations[lang][key] = block[lang] ?? translations[lang][key];
      }
    }
  }
}

function renderServicesFromApi(services) {
  const grid = document.querySelector(".services-equal-grid");
  if (!grid || !Array.isArray(services) || !services.length) return;

  grid.innerHTML = services
    .map((service, index) => {
      const label = pickI18n(service.label, currentLang);
      const title = pickI18n(service.title, currentLang);
      const desc = pickI18n(service.description, currentLang);
      const highlight = pickI18n(service.highlight?.text, currentLang);
      const highlightColor = service.highlight?.color === "orange" ? "text-orange-400" : "text-emerald-400";
      const bullets = (service.featureBullets || [])
        .map((b) => `<span class="tech-pill">${b}</span>`)
        .join("");
      const waKey = `waService${index + 1}`;
      if (service.whatsappMessage) {
        ["ku", "ar", "en"].forEach((lang) => {
          translations[lang][waKey] = pickI18n(service.whatsappMessage, lang);
        });
      }
      return `
        <article class="service-tech-card group">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="floating-3d-icon"><i data-lucide="${service.iconName || "layers"}" class="w-7 h-7"></i></span>
              <span class="service-badge-pill"><span class="badge-dot-amber"></span><span>${label}</span></span>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 leading-snug group-hover:text-orange-400 transition-colors">${title}</h3>
            <p class="text-sm text-slate-300 leading-relaxed mb-6">${desc}</p>
            <div class="flex flex-wrap gap-1.5 mb-6">${bullets}</div>
          </div>
          <div>
            <div class="pt-4 border-t border-white/[0.08] mb-4">
              <span class="inline-flex items-center gap-2 text-xs font-semibold ${highlightColor}">
                <i data-lucide="${service.highlight?.icon || "zap"}" class="w-3.5 h-3.5"></i>
                <span>${highlight}</span>
              </span>
            </div>
            <a data-href-whatsapp data-wa-i18n="${waKey}" href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="btn-neon-pill w-full">
              <i data-lucide="message-circle" class="w-4 h-4 text-orange-400"></i>
              <span data-i18n="serviceCta">${t("serviceCta")}</span>
            </a>
          </div>
        </article>`;
    })
    .join("");
}

function renderCoursesFromApi(courses) {
  const grid = document.querySelector(".courses-equal-grid");
  if (!grid || !Array.isArray(courses) || !courses.length) return;

  grid.innerHTML = courses
    .map((course, index) => {
      const name = pickI18n(course.name, currentLang);
      const desc = pickI18n(course.description, currentLang);
      const badge = pickI18n(course.badgeText, currentLang);
      const waKey = `waCourse${index + 1}`;
      if (course.whatsappMessage) {
        ["ku", "ar", "en"].forEach((lang) => {
          translations[lang][waKey] = pickI18n(course.whatsappMessage, lang);
        });
      }
      const tags = (course.featureTags || course.features || [])
        .map((tag) => (typeof tag === "string" ? tag : pickI18n(tag, currentLang)))
        .map((tag) => `<span class="tech-pill">${tag}</span>`)
        .join("");
      const banner =
        course.bannerUrl ||
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80";
      return `
        <article class="course-tech-card group">
          <div class="course-banner-wrap">
            <img src="${banner}" alt="" class="course-banner-img" loading="lazy" />
            <div class="course-banner-overlay"></div>
            <span class="course-floating-icon"><i data-lucide="${course.iconName || "cpu"}" class="w-6 h-6"></i></span>
          </div>
          <div class="course-card-body">
            <span class="course-enroll-badge">${badge}</span>
            <h3 class="text-lg font-bold text-white mb-2">${name}</h3>
            <p class="text-sm text-slate-300 mb-4 leading-relaxed">${desc}</p>
            <div class="flex flex-wrap gap-1.5 mb-5">${tags}</div>
            <a data-href-whatsapp data-wa-i18n="${waKey}" href="${WHATSAPP_URL}" class="btn-neon-pill w-full">
              <span data-i18n="courseEnroll">${t("courseEnroll")}</span>
            </a>
          </div>
        </article>`;
    })
    .join("");
}

function renderProjectsFromApi(projects) {
  const track = document.getElementById("feedback-track");
  if (!track || !Array.isArray(projects) || !projects.length) return;

  track.innerHTML = projects
    .map((project, index) => {
      const caption = pickI18n(project.caption || project.title, currentLang);
      const chipNum = index + 1;
      return `
        <div class="feedback-card-clean group" data-feedback-index="${index}" data-full="${project.imageUrl}" role="button" tabindex="0">
          <div class="feedback-media">
            <img src="${project.imageUrl}" data-full-src="${project.imageUrl}" alt="${caption}" loading="lazy" class="feedback-img-clean" />
            <div class="feedback-overlay-clean"></div>
            <div class="feedback-chip-clean">
              <i data-lucide="badge-check" class="w-3.5 h-3.5"></i>
              <span>ئەنجامی سپۆنسەری سەرکەوتوو #${chipNum}</span>
            </div>
          </div>
          <div class="feedback-footer-clean">
            <span class="feedback-verified"><i data-lucide="shield-check" class="w-3 h-3"></i> سەلمێنراو</span>
            <p class="feedback-caption">${caption}</p>
            <span class="feedback-expand-hint"><i data-lucide="maximize-2" class="w-3 h-3"></i> کلیک بکە بۆ گەورەکردن</span>
          </div>
        </div>`;
    })
    .join("");

  track.querySelectorAll("img").forEach(attachFeedbackImageFallback);
}

function applySiteSettingsFromApi(site) {
  if (!site) return;

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.dataset.copy = site.phonePaymentRaw || PHONE_RAW;
  });
  document.querySelectorAll(".payment-phone-display").forEach((el) => {
    const display = site.phoneSecondary || site.phonePrimary;
    if (display) el.textContent = display;
  });

  const social = site.socialLinks || {};
  const map = [
    ["tiktok", 'a[data-social="tiktok"]'],
    ["snapchat", 'a[data-social="snapchat"]'],
    ["facebookPage", 'a[data-social="facebook-page"]'],
    ["facebookProfile", 'a[data-social="facebook-profile"]'],
    ["instagram", 'a[data-social="instagram"]'],
  ];
  map.forEach(([key, selector]) => {
    const url = social[key]?.url;
    if (!url) return;
    document.querySelectorAll(selector).forEach((a) => {
      a.href = url;
    });
  });

  const stack = site.techStack || [];
  const stackEl = document.querySelector(".footer-tech-stack");
  if (stackEl && stack.length) {
    stackEl.innerHTML = stack.map((label) => `<span class="tech-pill">${label}</span>`).join("");
  }
}

async function loadSiteFromApi() {
  try {
    const res = await fetch("/api/public/content", { cache: "no-store" });
    if (!res.ok) return false;
    siteApiPayload = await res.json();
    mergeApiTranslations(siteApiPayload.translations);
    if (siteApiPayload.contact) {
      PHONE_RAW = siteApiPayload.contact.phonePaymentRaw || PHONE_RAW;
      WHATSAPP_URL = siteApiPayload.contact.whatsappUrl || WHATSAPP_URL;
      CONTACT_INTL = siteApiPayload.contact.whatsappIntl || CONTACT_INTL;
    }
    if (siteApiPayload.hero?.avatarUrl) {
      const heroImg = document.querySelector("#home img");
      if (heroImg) heroImg.src = siteApiPayload.hero.avatarUrl;
    }
    renderServicesFromApi(siteApiPayload.services);
    renderCoursesFromApi(siteApiPayload.courses);
    renderProjectsFromApi(siteApiPayload.projects);
    applySiteSettingsFromApi(siteApiPayload.site);
    return true;
  } catch {
    return false;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadSiteFromApi();
  initCyberCanvas();
  contactLinks();
  initLanguageSwitcher();
  initTabs();
  initCopyButtons();
  initSpotlightCards();
  initScrollAnimations();
  initFeedbackCarousel();
  initPaymentTabs();
  initFloatingDock();
  initModals();
  initGallery();
  initFeedbackGrid();
  applyTranslations();
  initLucide();
});
