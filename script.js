/**
 * Orange Tech — High-Tech Cyber Design System & Interactive Architecture
 */
import { initScrollLinkedMotion, prepare3DCardShells } from "./scroll-linked.js";
import { initServicesSequentialReveal } from "./services-sequential-reveal.js";
import { initPaymentsSequentialReveal } from "./payments-sequential-reveal.js";
import { initTrustManifestReveal } from "./trust-manifest-reveal.js";
import { CAMPAIGN_PROOF_RECORDS } from "./shared/campaign-proof-records.js";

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
    sectionServices: "خزمەتگوزارییە پێشکەشکردووەکان",
    sectionServicesSub: "چارەسەری تەکنەلۆژی و بازاڕکردنی مۆدێرن بە دیزاینی پێشکەوتوو",
    heroAgencyBadge: "ئاژانسی دیجیتاڵی و تەکنەلۆژیای پێشکەوتوو",
    heroStat1: "+250",
    heroStat2: "+150",
    heroStat3: "+500",
    heroStat1Label: "خوێندکاری ڕاهێنراو",
    heroStat2Label: "پڕۆژە و سیستەم",
    heroStat3Label: "کەمپەینی سپۆنسەر",
    heroStat4Label: "پشتگیری ڕاستەوخۆ",
    heroCtaPrimary: "داواکردنی خزمەتگوزاری / پەیوەندی",
    heroCtaSecondary: "بینینی کۆرس و بەرهەمەکان",
    heroCtaWa: "سڵاو، دەمەوێت پەیوەندی لەگەڵ Orange Tech بکەم بۆ خزمەتگوزاری",
    heroCap1Title: "وێبسایت و ئەپ",
    heroCap1Sub: "Web & Mobile Apps",
    heroCap2Title: "سپۆنسەری مێتا و تیکتۆک",
    heroCap2Sub: "Meta & TikTok Ads",
    heroCap3Title: "ژیری دەستکرد (AI)",
    heroCap3Sub: "AI Automation",
    heroCap4Title: "پاراستنی هەژمار",
    heroCap4Sub: "Account Security",
    heroCap5Title: "سیستەمی کاشێر (POS)",
    heroCap5Sub: "Smart POS Systems",
    heroCap6Title: "کۆرسی پڕۆفیشناڵ",
    heroCap6Sub: "Masterclasses",
    serviceMoreInfo: "زانیاری زیاتر / داواکردن",
    popularRibbon: "پڕفرۆشترین",
    verifiedLong: "ئەنجامی سەلمێنراو • Verified",
    courseMetaDefault: "ڤیدیۆی تۆمارکراو • پشتگیری تایبەت",
    courseEnrollHint: "پەیوەندی خێرا لە ڕێگەی واتسئاپ / تێلێگرام یان پارەدان بە FIB",
    coursePayFib: "زانیاری پارەدانی FIB",
    sectionPaymentsSub: "بەشداریکردن لە ڕێگەی FIB، واتسئاپ و تێلێگرام — پەیوەندی ڕاستەوخۆ",
    footerNavTitle: "بەشەکان",
    dockResults: "ئەنجام",
    sectionCourses: "ماستەرکلاس و کۆرسە تایبەتەکان",
    sectionCoursesSub: "فێربوونی پراکتیکی بۆ ئاستی نێودەوڵەتی بە نوێترین ستاندارد",
    sectionFeedbacks: "ئەنجامی کەمپەینەکانی سپۆنسەر",
    sectionFeedbacksSub: "بەڵگەی ڕاستەقینەی سەرکەوتنی کەمپەینەکانمان لە Instagram و Facebook",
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
    servicesTrustBadge: "متمانە، وردبینی و کوالێتی • Orange Tech",
    servicesTrustH1a: "متمانەی ",
    servicesTrustH1b: "کڕیارەکانمان",
    servicesTrustH1c: " گەورەترین سەرمایە و نهێنیی ",
    servicesTrustH1d: "سەرکەوتنی ئێمەیە",
    servicesTrustP1a:
      "لە ئۆرەنج تێک، ئێمە تەنها خزمەتگوزارییەک پێشکەش ناکەین، بەڵکو هاوبەشێکی ڕاستەقینەی گەشەکردنی کارەکەتین. هەموو پڕۆژەیەکی وێبسایت، ئەپلیکەیشن و کەمپەینی سپۆنسەر بە ئەوپەڕی ",
    servicesTrustP1b: "متمانە، شەفافیەت و بەرپرسیارێتییەوە",
    servicesTrustP1c: " جێبەجێ دەکەین.",
    servicesTrustP2a:
      "هەر کڕیارێک بۆ ئێمە بایەخێکی تایبەتی هەیە؛ پێش دەستپێکردن بە وردی گوێ لە ئامانجەکانت دەگرین، باشترین ستراتیژت بۆ دادەنێین، و دوای تەواوبوونی کارەکەش ",
    servicesTrustP2b: "بەردەوام لەگەڵت دەبین",
    servicesTrustP2c: " تا دڵنیا دەبینەوە لە بەدەستهێنانی بەرزترین ئەنجام و قازانج.",
    servicesGuarantee1Title: "متمانە و دڵنیایی ١٠٠٪",
    servicesGuarantee1Desc: "پاراستنی تەواوی زانیاری، داتا و نهێنیی کارەکانت بە بەرزترین ئاست.",
    servicesGuarantee2Title: "گرنگیدانی تایبەت بە کڕیار",
    servicesGuarantee2Desc: "ڕاوێژ و پلانی تایبەت بەپێی پێداویستی و ئامانجی بزنسەکەت.",
    servicesGuarantee3Title: "کوالێتی و خێرایی ستاندارد",
    servicesGuarantee3Desc: "جێبەجێکردن بە نوێترین تەکنەلۆژیای جیهانی و وردبینیی تەواو.",
    servicesGuarantee4Title: "پشتگیریی بەردەوام دوای کار",
    servicesGuarantee4Desc: "هەمیشە لەگەڵتین بۆ هاوکاری، چاودێری و پەرەپێدانی زیاتر.",
    servicesTrustMetric1Value: "٥+ ساڵ",
    servicesTrustMetric1Label: "ئەزموونی کرداری",
    servicesTrustMetric2Value: "٩٩٪",
    servicesTrustMetric2Label: "ڕەزامەندیی کڕیاران",
    servicesTrustMetric3Value: "٢٤/٧",
    servicesTrustMetric3Label: "وەڵامدانەوە و پشتگیری",
    servicesTrustGuaranteesHeading: "بنەما و گەرەنتییەکانمان:",
    servicesTrustWorkflowTitle: "چۆنیەتی کارکردنمان لەگەڵ تۆ:",
    servicesTrustStep1Num: "٠١",
    servicesTrustStep1Title: "ڕاوێژ و تێگەیشتن",
    servicesTrustStep1Desc: "شیکردنەوەی وردی ئامانج و پێداویستییەکانی بزنسەکەت",
    servicesTrustStep2Num: "٠٢",
    servicesTrustStep2Title: "ستراتیژ و دیزاین",
    servicesTrustStep2Desc: "داڕشتنی پلانی تەکنیکی یان کەمپەینی سپۆنسەری ئامانجدار",
    servicesTrustStep3Num: "٠٣",
    servicesTrustStep3Title: "جێبەجێکردنی پڕۆفیشناڵ",
    servicesTrustStep3Desc: "بنیاتنانی سیستم یان بەڕێوەبردنی ڕیکلام بە بەرزترین کوالێتی",
    servicesTrustStep4Num: "٠٤",
    servicesTrustStep4Title: "چاودێری و گەشەپێدان",
    servicesTrustStep4Desc: "بەدواداچوونی بەردەوام تا گەیشتن بە بەرزترین قازانج",
    waService1: "سڵاو، دەمەوێت داوای خزمەتگوزاری دروستکردنی وێبسایت و ئەپڵیکەیشن بکەم — Orange Tech",
    waService2: "سڵاو، دەمەوێت داوای خزمەتگوزاری سپۆنسەرکردن و بەڕێوەبردنی کەمپەین بکەم — Orange Tech",
    waService3: "سڵاو، دەمەوێت داوای خزمەتگوزاری چارەسەر و پاراستنی سۆشیاڵ میدیا بکەم — Orange Tech",
    course1Title: "کۆرسی فوول ستاک بە ژیری دەستکرد (AI)",
    course1Desc: "فێربوونی دروستکردنی وێبسایت، ئەپ و سیستم بە نوێترین تەکنەلۆژیای سەردەم و AI",
    course1Badge: "بەردەستە بۆ بەشداریکردن • +٢٠٠ فێرخواز",
    course2Title: "کۆرسی سپۆنسەری سۆشیاڵ میدیاکان",
    course2Desc: "شارەزابوونی تەواوی نهێنییەکانی سپۆنسەری بەهێز بۆ هەموو پلاتفۆرمەکان بە سیستەمی CBO",
    course2Badge: "ئاستی پێشکەوتوو • +١٠٠ فێرخواز",
    course3Title: "کۆرسی هەرزانکردنی ئۆفەرەکانی سۆشیاڵ میدیا",
    course3Desc: "ڕێگە یاسایی و فەرمییەکان بۆ دەستکەوتنی باشترین ئۆفەر و کرێدیت",
    course3Badge: "ڕێگەی فەرمی • +٥٠ فێرخواز",
    courseEnroll: "بەشداریکردن لە کۆرس",
    waCourse1: "سڵاو، دەمەوێت بەشداری لە کۆرسی فوول ستاک بە AI بکەم — Orange Tech",
    waCourse2: "سڵاو، دەمەوێت بەشداری لە کۆرسی سپۆنسەری سۆشیاڵ میدیاکان بکەم — Orange Tech",
    waCourse3: "سڵاو، دەمەوێت بەشداری لە کۆرسی هەرزانکردنی فەرمیی سۆشیاڵ میدیا بکەم — Orange Tech",
    galleryHint: "بۆ بینینی قەبارەی تەواو کلیک لەسەر کارتەکان بکە",
    galleryZoom: "گەورەکردن",
    proofVerified: "ئەنجامی سەلمێنراو",
    proofMetaTag: "Instagram & Facebook",
    galleryIntro: "ئەنجامی سپۆنسەر",
    gallery1: "ئەنجامی سپۆنسەر",
    gallery2: "ئەنجامی سپۆنسەر",
    gallery3: "ئەنجامی سپۆنسەر",
    gallery4: "ئەنجامی سپۆنسەر",
    gallery5: "ئەنجامی سپۆنسەر",
    gallery6: "ئەنجامی سپۆنسەر",
    gallery7: "ئەنجامی سپۆنسەر",
    gallery8: "ئەنجامی سپۆنسەر",
    gallery9: "ئەنجامی سپۆنسەر",
    gallery10: "ئەنجامی سپۆنسەر",
    paymentAlert: "تکایە پێشەکی پارە وەردەگیرێت بۆ زۆربەی کارەکان، بۆیە وێنەی وەسڵەکەت لەگەڵ داواکارییەکەت بنێرە.",
    paymentNoticeTitle: "تێبینی",
    paymentSendReceiptWa: "واتسئاپ — ناردنی وەسڵ",
    paymentSendReceiptTg: "تێلێگرام — ناردنی وەسڵ",
    paymentFib: "بانکی یەکەمی عێراق (FIB)",
    paymentFibRef: "PQ4R-XN5K-BEZE",
    paymentFibCaption: "Orange Tech FIB",
    paymentFastpay: "فاست پەی (FastPay)",
    paymentFastpayCaption: "Orange Tech FastPay",
    paymentQi: "کی کارد (Qi Card)",
    paymentQiCaption: "Orange Tech Qi Card",
    copyNumber: "کۆپیکردنی ژمارە",
    copied: "کۆپی کرا ✓",
    copiedToast: "ژمارەکە بەسەرکەوتوویی کۆپیکرا!",
    whatsapp: "واتسئاپ",
    mobileDrawerWa: "پەیوەندی ڕاستەوخۆ – واتساپ",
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
    sectionServices: "الخدمات المقدمة",
    sectionServicesSub: "حلول تقنية وتسويقية متقدمة لأفضل العلامات التجارية والشركات",
    heroAgencyBadge: "وكالة رقمية وتقنية متقدمة",
    heroStat1: "+250",
    heroStat2: "+150",
    heroStat3: "+500",
    heroStat1Label: "متدرب",
    heroStat2Label: "مشروع ونظام",
    heroStat3Label: "حملة إعلانية",
    heroStat4Label: "دعم مباشر 24/7",
    heroCtaPrimary: "طلب خدمة / تواصل",
    heroCtaSecondary: "عرض الدورات والمنتجات",
    heroCtaWa: "مرحباً، أريد التواصل مع Orange Tech لطلب خدمة",
    heroCap1Title: "مواقع وتطبيقات",
    heroCap1Sub: "Web & Mobile Apps",
    heroCap2Title: "إعلانات ميتا وتيك توك",
    heroCap2Sub: "Meta & TikTok Ads",
    heroCap3Title: "الذكاء الاصطناعي",
    heroCap3Sub: "AI Automation",
    heroCap4Title: "أمان الحسابات",
    heroCap4Sub: "Account Security",
    heroCap5Title: "نظام كاشير (POS)",
    heroCap5Sub: "Smart POS Systems",
    heroCap6Title: "دورات احترافية",
    heroCap6Sub: "Masterclasses",
    serviceMoreInfo: "المزيد / طلب",
    popularRibbon: "الأكثر طلباً",
    verifiedLong: "نتيجة موثقة • Verified",
    courseMetaDefault: "فيديو مسجل • دعم خاص",
    courseEnrollHint: "تواصل سريع عبر واتساب/تيليجرام أو الدفع عبر FIB",
    coursePayFib: "معلومات الدفع FIB",
    sectionPaymentsSub: "الانضمام عبر FIB وواتساب وتيليجرام",
    footerNavTitle: "الأقسام",
    dockResults: "نتائج",
    sectionCourses: "ماستركلاس ودورات تدريبية",
    sectionCoursesSub: "تعليم عملي وتطبيقي وفق أحدث المعايير العالمية",
    sectionFeedbacks: "نتائج وإحصائيات الحملات الإعلانية",
    sectionFeedbacksSub: "دليل حقيقي لنجاح حملاتنا على Instagram و Facebook",
    galleryZoom: "تكبير",
    proofVerified: "نتيجة موثقة",
    proofMetaTag: "Instagram & Facebook",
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
    servicesTrustBadge: "ثقة ودقة وجودة • Orange Tech",
    servicesTrustH1a: "ثقة ",
    servicesTrustH1b: "عملائنا",
    servicesTrustH1c: " هي أكبر رأسمال وسر ",
    servicesTrustH1d: "نجاحنا",
    servicesTrustP1a: "في Orange Tech نحن شريك حقيقي لنمو عملك. كل موقع وتطبيق وحملة ننفذها بأقصى ",
    servicesTrustP1b: "ثقة وشفافية ومسؤولية",
    servicesTrustP1c: ".",
    servicesTrustP2a: "كل عميل له أولوية؛ نستمع لأهدافك ونضع أفضل استراتيجية، وبعد التسليم ",
    servicesTrustP2b: "نبقى معك",
    servicesTrustP2c: " لضمان أعلى النتائج والعائد.",
    servicesGuarantee1Title: "ثقة واطمئنان ١٠٠٪",
    servicesGuarantee1Desc: "حماية كاملة لمعلومات وسرية عملك",
    servicesGuarantee2Title: "اهتمام خاص بكل عميل",
    servicesGuarantee2Desc: "استشارة وخطة مخصصة لاحتياج عملك",
    servicesGuarantee3Title: "جودة وسرعة بمعيار عالمي",
    servicesGuarantee3Desc: "تنفيذ بأحدث التقنيات",
    servicesGuarantee4Title: "دعم مستمر بعد التسليم",
    servicesGuarantee4Desc: "جاهزون دائماً للمساعدة والتطوير",
    servicesTrustMetric1Value: "+٥ سنوات",
    servicesTrustMetric1Label: "خبرة عملية",
    servicesTrustMetric2Value: "٩٩٪",
    servicesTrustMetric2Label: "رضا العملاء",
    servicesTrustMetric3Value: "٢٤/٧",
    servicesTrustMetric3Label: "استجابة ودعم",
    servicesTrustGuaranteesHeading: "مبادئنا وضماناتنا:",
    servicesTrustWorkflowTitle: "كيف نعمل معك:",
    servicesTrustStep1Num: "٠١",
    servicesTrustStep1Title: "استشارة وفهم:",
    servicesTrustStep1Desc: "تحليل دقيق لأهداف واحتياجات عملك",
    servicesTrustStep2Num: "٠٢",
    servicesTrustStep2Title: "استراتيجية وتصميم:",
    servicesTrustStep2Desc: "خطة تقنية أو حملة إعلانية موجهة",
    servicesTrustStep3Num: "٠٣",
    servicesTrustStep3Title: "تنفيذ احترافي:",
    servicesTrustStep3Desc: "بناء النظام أو إدارة الإعلانات بأعلى جودة",
    servicesTrustStep4Num: "٠٤",
    servicesTrustStep4Title: "متابعة وتطوير:",
    servicesTrustStep4Desc: "متابعة مستمرة حتى أعلى عائد وربح",
    waService1: "مرحباً، أريد طلب خدمة إنشاء موقع وتطبيق — Orange Tech",
    waService2: "مرحباً، أريد طلب خدمة الإعلانات وإدارة الحملات — Orange Tech",
    waService3: "مرحباً، أريد طلب خدمة حلول وحماية السوشيال ميديا — Orange Tech",
    course1Title: "دورة فول ستاك بالذكاء الاصطناعي",
    course1Desc: "تعلم بناء المواقع والتطبيقات والأنظمة بأحدث التقنيات وأدوات الذكاء الاصطناعي",
    course1Badge: "متاح للتسجيل • +٢٠٠ متعلم",
    course2Title: "دورة رعاية وسائل التواصل الاجتماعي",
    course2Desc: "إتقان أسرار الرعاية القوية لجميع المنصات باستخدام نظام CBO",
    course2Badge: "مستوى متقدم • +١٠٠ متعلم",
    course3Title: "دورة التوفير الرسمي في السوشيال ميديا",
    course3Desc: "طرق قانونية ورسمية للحصول على أفضل العروض والاعتمادات الإعلانية",
    course3Badge: "طرق رسمية • +٥٠ متعلم",
    courseEnroll: "الانضمام للدورة",
    waCourse1: "مرحباً، أريد الانضمام لدورة فول ستاك بالذكاء الاصطناعي — Orange Tech",
    waCourse2: "مرحباً، أريد الانضمام لدورة رعاية وسائل التواصل الاجتماعي — Orange Tech",
    waCourse3: "مرحباً، أريد الانضمام لدورة التوفير الرسمي — Orange Tech",
    galleryHint: "انقر على الصور للتكبير وعرض التفاصيل",
    galleryIntro: "نتيجة الرعاية",
    gallery1: "نتيجة الرعاية",
    gallery2: "نتيجة الرعاية",
    gallery3: "نتيجة الرعاية",
    gallery4: "نتيجة الرعاية",
    gallery5: "نتيجة الرعاية",
    gallery6: "نتيجة الرعاية",
    gallery7: "نتيجة الرعاية",
    gallery8: "نتيجة الرعاية",
    gallery9: "نتيجة الرعاية",
    gallery10: "نتيجة الرعاية",
    paymentAlert: "يُطلب دفع مقدم لمعظم أعمالنا، نرجو إرسال صورة وصل الدفع عند طلب الخدمة.",
    paymentNoticeTitle: "ملاحظة",
    paymentSendReceiptWa: "واتساب — إرسال الإيصال",
    paymentSendReceiptTg: "تيليجرام — إرسال الإيصال",
    paymentFib: "المصرف العراقي الأول (FIB)",
    paymentFibRef: "PQ4R-XN5K-BEZE",
    paymentFibCaption: "Orange Tech FIB",
    paymentFastpay: "فاست باي (FastPay)",
    paymentFastpayCaption: "Orange Tech FastPay",
    paymentQi: "كي كارد (Qi Card)",
    paymentQiCaption: "Orange Tech Qi Card",
    copyNumber: "نسخ الرقم",
    copied: "تم النسخ!",
    copiedToast: "تم نسخ الرقم بنجاح إلى الحافظة!",
    whatsapp: "واتساب",
    mobileDrawerWa: "تواصل مباشر — واتساب",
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
    sectionServices: "Featured Services",
    sectionServicesSub: "High-end engineering & data-driven marketing for ambitious brands",
    heroAgencyBadge: "Advanced Digital & Technology Agency",
    heroStat1: "+250",
    heroStat2: "+150",
    heroStat3: "+500",
    heroStat1Label: "Students trained",
    heroStat2Label: "Projects & systems",
    heroStat3Label: "Sponsor campaigns",
    heroStat4Label: "24/7 direct support",
    heroCtaPrimary: "Request service / Contact",
    heroCtaSecondary: "View courses & products",
    heroCtaWa: "Hi, I'd like to contact Orange Tech for a service",
    heroCap1Title: "Web & mobile apps",
    heroCap1Sub: "Web & Mobile Apps",
    heroCap2Title: "Meta & TikTok ads",
    heroCap2Sub: "Meta & TikTok Ads",
    heroCap3Title: "AI automation",
    heroCap3Sub: "AI Automation",
    heroCap4Title: "Account security",
    heroCap4Sub: "Account Security",
    heroCap5Title: "Smart POS systems",
    heroCap5Sub: "Smart POS Systems",
    heroCap6Title: "Professional courses",
    heroCap6Sub: "Masterclasses",
    serviceMoreInfo: "More info / Request",
    popularRibbon: "Popular",
    verifiedLong: "Verified result • Verified",
    courseMetaDefault: "Recorded video • Private support",
    courseEnrollHint: "Instant WhatsApp/Telegram enrollment or pay via FIB",
    coursePayFib: "FIB payment details",
    sectionPaymentsSub: "Enroll via FIB, WhatsApp & Telegram",
    footerNavTitle: "Sections",
    dockResults: "Results",
    sectionCourses: "Masterclasses & Courses",
    sectionCoursesSub: "Elite hands-on courses designed to accelerate your technical career",
    sectionFeedbacks: "Campaign Results & Proof",
    sectionFeedbacksSub: "Real proof of campaign wins on Instagram & Facebook",
    galleryZoom: "Expand",
    proofVerified: "Verified result",
    proofMetaTag: "Instagram & Facebook",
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
    servicesTrustBadge: "Trust, precision & quality • Orange Tech",
    servicesTrustH1a: "Our ",
    servicesTrustH1b: "clients' trust",
    servicesTrustH1c: " is our greatest asset and the secret of ",
    servicesTrustH1d: "our success",
    servicesTrustP1a:
      "At Orange Tech we are a true growth partner—not just a vendor. Every website, app, and ad campaign is delivered with ",
    servicesTrustP1b: "trust, transparency, and accountability",
    servicesTrustP1c: ".",
    servicesTrustP2a:
      "Every client matters; we listen to your goals, craft the right strategy, and after launch we ",
    servicesTrustP2b: "stay with you",
    servicesTrustP2c: " until you see the strongest results and ROI.",
    servicesGuarantee1Title: "100% trust & confidence",
    servicesGuarantee1Desc: "Full protection of your data and business privacy",
    servicesGuarantee2Title: "Dedicated care per client",
    servicesGuarantee2Desc: "Tailored consulting and plans for your business",
    servicesGuarantee3Title: "Quality & speed at global standard",
    servicesGuarantee3Desc: "Built with modern world-class technology",
    servicesGuarantee4Title: "Ongoing support after delivery",
    servicesGuarantee4Desc: "Always ready to help you grow further",
    servicesTrustMetric1Value: "5+ yrs",
    servicesTrustMetric1Label: "Hands-on experience",
    servicesTrustMetric2Value: "99%",
    servicesTrustMetric2Label: "Client satisfaction",
    servicesTrustMetric3Value: "24/7",
    servicesTrustMetric3Label: "Response & support",
    servicesTrustGuaranteesHeading: "Our principles & guarantees:",
    servicesTrustWorkflowTitle: "How we work with you:",
    servicesTrustStep1Num: "01",
    servicesTrustStep1Title: "Consult & understand:",
    servicesTrustStep1Desc: "Deep review of your business goals and needs",
    servicesTrustStep2Num: "02",
    servicesTrustStep2Title: "Strategy & design:",
    servicesTrustStep2Desc: "Technical plan or targeted ad campaign blueprint",
    servicesTrustStep3Num: "03",
    servicesTrustStep3Title: "Professional delivery:",
    servicesTrustStep3Desc: "System build or ad ops at top-tier quality",
    servicesTrustStep4Num: "04",
    servicesTrustStep4Title: "Monitor & grow:",
    servicesTrustStep4Desc: "Ongoing follow-up until maximum profit",
    waService1: "Hi, I'd like to request custom web & application development — Orange Tech",
    waService2: "Hi, I'd like to request performance ads & campaign scaling — Orange Tech",
    waService3: "Hi, I'd like to request social media support & cybersecurity — Orange Tech",
    course1Title: "Full Stack AI Masterclass",
    course1Desc: "Master building full-stack web applications, AI integrations, and backend architectures from scratch.",
    course1Badge: "Available to enroll • +200 Learners",
    course2Title: "Social Media Sponsoring Course",
    course2Desc: "Master powerful sponsoring secrets for every platform with CBO system strategies.",
    course2Badge: "Advanced Level • +100 Learners",
    course3Title: "Official Social Media Cost-Saving",
    course3Desc: "Legal, official methods to acquire promotional credits and optimize marketing budgets.",
    course3Badge: "Official Credits • +50 Learners",
    courseEnroll: "Enroll Now",
    waCourse1: "Hi, I want to enroll in the Full Stack AI Masterclass — Orange Tech",
    waCourse2: "Hi, I want to enroll in the Social Media Sponsoring course — Orange Tech",
    waCourse3: "Hi, I want to enroll in the Social Cost-Saving course — Orange Tech",
    galleryHint: "Click any card to expand full resolution results",
    galleryIntro: "Sponsor result",
    gallery1: "Sponsor result",
    gallery2: "Sponsor result",
    gallery3: "Sponsor result",
    gallery4: "Sponsor result",
    gallery5: "Sponsor result",
    gallery6: "Sponsor result",
    gallery7: "Sponsor result",
    gallery8: "Sponsor result",
    gallery9: "Sponsor result",
    gallery10: "Sponsor result",
    paymentAlert: "Upfront payment is required for most engagements. Please provide a transfer receipt screenshot.",
    paymentNoticeTitle: "Notice",
    paymentSendReceiptWa: "WhatsApp — send receipt",
    paymentSendReceiptTg: "Telegram — send receipt",
    paymentFib: "First Iraqi Bank (FIB)",
    paymentFibRef: "PQ4R-XN5K-BEZE",
    paymentFibCaption: "Orange Tech FIB",
    paymentFastpay: "FastPay",
    paymentFastpayCaption: "Orange Tech FastPay",
    paymentQi: "Qi Card",
    paymentQiCaption: "Orange Tech Qi Card",
    copyNumber: "Copy Number",
    copied: "Copied!",
    copiedToast: "Account number copied to clipboard!",
    whatsapp: "WhatsApp",
    mobileDrawerWa: "Direct contact — WhatsApp",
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
let serviceCache = [];
let courseCache = [];

const DEFAULT_COURSE_PRICES = ["150000", "100000", "30000"];

const STATIC_SERVICE_BULLETS = [
  ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Node.js", "Cloud DB"],
  ["Meta Ads", "TikTok Ads", "Snapchat", "CBO Scaling", "Pixel API"],
  ["Account Recovery", "2FA Security", "Blue Tick Verification", "Anti-Ban"],
];

function translationTriplet(key) {
  return {
    ku: translations.ku?.[key] ?? "",
    ar: translations.ar?.[key] ?? "",
    en: translations.en?.[key] ?? "",
  };
}

function getCourseForModal(index) {
  if (courseCache[index]) return courseCache[index];
  const n = index + 1;
  if (n < 1 || n > 3) return null;
  return {
    name: translationTriplet(`course${n}Title`),
    description: translationTriplet(`course${n}Desc`),
    badgeText: translationTriplet(`course${n}Badge`),
    price: DEFAULT_COURSE_PRICES[index],
    currency: "IQD",
  };
}

function getServiceForModal(index) {
  if (serviceCache[index]) return serviceCache[index];
  const n = index + 1;
  if (n < 1 || n > 3) return null;
  return {
    title: translationTriplet(`service${n}Title`),
    description: translationTriplet(`service${n}Desc`),
    featureBullets: STATIC_SERVICE_BULLETS[index] || [],
  };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatPrice(price, currency = "IQD") {
  if (price == null || price === "") return "";
  const num = Number(price);
  const body = Number.isFinite(num) ? num.toLocaleString("en-US") : String(price);
  return `${body} ${currency}`;
}

function formatPricePillHtml(price, currency = "IQD") {
  if (price == null || price === "") return "";
  const num = Number(price);
  const body = Number.isFinite(num) ? num.toLocaleString("en-US") : String(price);
  return `<span class="course-price-amount">${escapeHtml(body)}</span> <span class="course-price-currency">${escapeHtml(currency)}</span>`;
}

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

function feedbackCaptionKeyForIndex(index) {
  return index === 0 ? "galleryIntro" : `gallery${index}`;
}

function refreshFeedbackCaptions() {
  document.querySelectorAll(".feedback-card-clean .proof-card-title[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll(".feedback-card-clean .feedback-caption[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll(".feedback-card-clean[data-i18n-caption]").forEach((card) => {
    const key = card.getAttribute("data-i18n-caption");
    const el = card.querySelector(".proof-card-title.feedback-caption, .feedback-caption");
    if (key && el) el.textContent = t(key);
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
    renderHeroFromApi(siteApiPayload.hero);
    renderServicesFromApi(siteApiPayload.services);
    renderCoursesFromApi(siteApiPayload.courses);
    renderProjectsFromApi(siteApiPayload.projects);
  }
  applyTranslations();
  contactLinks();
  document.documentElement.dataset.countFx = "";
  initCountUp();
  initScrollAnimations();
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function initLanguageSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
}

/* ==========================================================================
   Section Filter Tabs
   ========================================================================== */
function initTabs() {
  document.querySelectorAll(".section-block[data-section], #section-social").forEach((el) => {
    el.classList.remove("hidden-filter");
  });
  activeTab = "all";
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
   Cursor spotlight, scroll progress, card tilt, scroll reveal
   ========================================================================== */
function initCursorSpotlight() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.documentElement.dataset.cursorFx === "1") return;
  document.documentElement.dataset.cursorFx = "1";

  const root = document.documentElement;
  let tx = window.innerWidth * 0.5;
  let ty = window.innerHeight * 0.18;
  let x = tx;
  let y = ty;
  let raf = 0;

  function tick() {
    x += (tx - x) * 0.14;
    y += (ty - y) * 0.14;
    root.style.setProperty("--mouse-x", `${x}px`);
    root.style.setProperty("--mouse-y", `${y}px`);
    if (Math.abs(tx - x) > 0.35 || Math.abs(ty - y) > 0.35) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = 0;
    }
  }

  window.addEventListener(
    "mousemove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { passive: true }
  );
}

function initScrollProgress() {
  const bar = document.querySelector(".scroll-progress-bar");
  if (!bar || bar.dataset.bound === "1") return;
  bar.dataset.bound = "1";

  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${p})`;
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

function initSpotlightCards() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = document.querySelectorAll(
    ".service-tech-card, .bento-service-card, .course-tech-card, .case-study-card, .payment-hub-card, .social-hub-card"
  );
  cards.forEach((card) => {
    if (card.dataset.fxBound === "1") return;
    card.dataset.fxBound = "1";
    if (getComputedStyle(card).position === "static") {
      card.style.position = "relative";
    }

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
      if (reduce) return;
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      card.style.setProperty("--tilt-x", `${(-py * 6).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(px * 7).toFixed(2)}deg`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

let motionObserver = null;

function motionTargets() {
  return document.querySelectorAll(
    ".services-equal-grid > *, .courses-equal-grid > *, .carousel-wrapper, .social-hub-card"
  );
}

let centerObserver = null;

function initScrollAnimations() {
  motionTargets().forEach((el) => el.classList.add("is-inview", "is-centered"));
}

function initStoryDots() {
  const dots = document.querySelectorAll(".story-dot");
  if (!dots.length) return;
  const map = [
    { id: "home", key: "home" },
    { id: "section-services", key: "services" },
    { id: "section-courses", key: "courses" },
    { id: "section-feedbacks", key: "feedbacks" },
    { id: "section-payments", key: "payments" },
  ];
  const visible = new Map();

  function paint(active) {
    dots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.dot === active);
    });
  }

  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const found = map.find((s) => s.id === entry.target.id);
        if (!found) return;
        if (entry.isIntersecting) visible.set(found.key, entry.intersectionRatio);
        else visible.delete(found.key);
      });
      let active = "home";
      let best = 0;
      visible.forEach((ratio, key) => {
        if (ratio >= best) {
          best = ratio;
          active = key;
        }
      });
      paint(active);
    },
    { rootMargin: "-38% 0px -48% 0px", threshold: [0.08, 0.2, 0.4] }
  );
  map.forEach((s) => {
    const el = document.getElementById(s.id);
    if (el) observer.observe(el);
  });
}

function initShowcaseTilt() {
  const card = document.getElementById("agency-showcase");
  if (!card || card.dataset.tilt === "1") return;
  card.dataset.tilt = "1";
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty("--sx", `${(-py * 7).toFixed(2)}deg`);
    card.style.setProperty("--sy", `${(px * 9).toFixed(2)}deg`);
  });
  card.addEventListener("mouseleave", () => {
    card.style.setProperty("--sx", "0deg");
    card.style.setProperty("--sy", "0deg");
  });
}

function initHorizonAndBurst() {
  const dome = document.querySelector(".horizon-dome-fill");
  const burst = document.querySelector(".geo-burst");
  if (document.documentElement.dataset.horizonFx === "1") return;
  document.documentElement.dataset.horizonFx = "1";

  let ticking = false;
  function update() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, y / max) : 0;
    document.documentElement.style.setProperty("--scroll-p", p.toFixed(3));
    if (dome) {
      const scale = 1 + Math.min(0.55, Math.max(0, y / (vh * 1.35)) * 0.55);
      dome.style.setProperty("--dome-scale", scale.toFixed(3));
    }
    if (burst) {
      const rect = burst.getBoundingClientRect();
      const burstP = 1 - Math.min(1, Math.max(0, rect.top / (vh * 0.92)));
      burst.style.setProperty("--burst", burstP.toFixed(3));
    }
    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

function initHeroParallax() {
  const sats = document.querySelectorAll("[data-parallax]");
  if (!sats.length || !document.documentElement.classList.contains("motion")) return;
  if (document.documentElement.dataset.parallaxFx === "1") return;
  document.documentElement.dataset.parallaxFx = "1";

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      sats.forEach((el) => {
        const factor = Number(el.dataset.parallax) || 0;
        el.style.setProperty("--par-y", `${(y * factor).toFixed(1)}px`);
      });
    },
    { passive: true }
  );
}

function parseCountMeta(raw) {
  const text = String(raw || "").trim();
  if (!text) return null;
  if (/24\s*\/\s*7/.test(text)) return { target: 24, prefix: "", suffix: "/7" };
  const match = text.match(/([^\d]*)(\d+)([^\d]*)/);
  if (!match) return null;
  return { target: Number(match[2]), prefix: match[1] || "", suffix: match[3] || "" };
}

function animateCount(el, meta, duration) {
  const start = performance.now();
  el.textContent = `${meta.prefix}0${meta.suffix}`;
  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - t) ** 3;
    const value = Math.round(meta.target * eased);
    el.textContent = `${meta.prefix}${value}${meta.suffix}`;
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function initCountUp() {
  if (document.documentElement.dataset.countFx === "1") return;
  document.documentElement.dataset.countFx = "1";
  const nodes = document.querySelectorAll(".hero-stat-value");
  nodes.forEach((el, i) => {
    const attrTarget = el.getAttribute("data-count");
    const meta = attrTarget
      ? {
          target: Number(attrTarget),
          prefix: el.getAttribute("data-prefix") || "",
          suffix: el.getAttribute("data-suffix") || "",
        }
      : parseCountMeta(el.textContent);
    if (!meta || !Number.isFinite(meta.target)) return;
    if (!document.documentElement.classList.contains("motion")) {
      el.textContent = `${meta.prefix}${meta.target}${meta.suffix}`;
      return;
    }
    window.setTimeout(() => animateCount(el, meta, 1100), i * 90);
  });
}

/* ==========================================================================
   Horizontal Swipeable Carousel (Sponsor Proofs)
   ========================================================================== */
function feedbackShowcaseCards() {
  const stage = document.getElementById("feedback-parallax-stage");
  if (!stage) return [];
  return [...stage.querySelectorAll(".feedback-card-clean")].sort(
    (a, b) => Number(a.dataset.feedbackIndex || 0) - Number(b.dataset.feedbackIndex || 0)
  );
}

function layoutFeedbackShowcase() {
  const stage = document.getElementById("feedback-parallax-stage");
  const source = document.getElementById("feedback-track");
  const desktop = document.getElementById("feedback-track-desktop");
  const mobile = document.getElementById("feedback-track-mobile");
  if (!stage || !desktop || !mobile) return;

  const pool = feedbackShowcaseCards();
  const fromSource = source ? [...source.querySelectorAll(".feedback-card-clean")] : [];
  const cards = pool.length ? pool : fromSource;
  if (!cards.length) return;

  const mobileMq = window.matchMedia("(max-width: 767px)").matches;
  const target = mobileMq ? mobile : desktop;
  const idle = mobileMq ? desktop : mobile;
  idle.textContent = "";
  target.textContent = "";

  cards.forEach((card) => {
    card.classList.add("feedback-stage-card");
    card.style.opacity = "1";
    card.style.transform = "";
    card.style.pointerEvents = "auto";
    card.style.cursor = "pointer";
    card.classList.remove("is-spotlight");
    target.appendChild(card);
  });
  source?.remove();
}

function initMobileFeedbackSnap() {
  const scroller = document.getElementById("feedback-mobile-scroller");
  const dotsWrap = document.getElementById("feedback-snap-dots");
  const prev = document.getElementById("feedback-snap-prev");
  const next = document.getElementById("feedback-snap-next");
  if (!scroller) return;
  const bindOnce = scroller.dataset.snapBound !== "1";
  if (bindOnce) scroller.dataset.snapBound = "1";

  function cards() {
    return [...scroller.querySelectorAll(".feedback-card-clean")];
  }

  function activeIndex() {
    const list = cards();
    if (!list.length) return 0;
    const center = scroller.scrollLeft + scroller.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    list.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const d = Math.abs(cardCenter - center);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  }

  function scrollToIndex(index) {
    const list = cards();
    if (!list.length) return;
    const i = Math.max(0, Math.min(list.length - 1, index));
    const card = list[i];
    const left = card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2;
    scroller.scrollTo({ left, behavior: "smooth" });
    paintDots(i);
  }

  function paintDots(active) {
    if (!dotsWrap) return;
    const n = cards().length;
    dotsWrap.querySelectorAll(".feedback-snap-dot").forEach((dot, i) => {
      dot.classList.toggle("is-active", i === active);
    });
  }

  function rebuildDots() {
    if (!dotsWrap) return;
    const n = cards().length;
    dotsWrap.innerHTML = "";
    for (let i = 0; i < n; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "feedback-snap-dot";
      dot.addEventListener("click", () => scrollToIndex(i));
      dotsWrap.appendChild(dot);
    }
    paintDots(activeIndex());
  }

  if (bindOnce) {
    prev?.addEventListener("click", () => {
      scrollToIndex(activeIndex() - 1);
    });
    next?.addEventListener("click", () => {
      scrollToIndex(activeIndex() + 1);
    });
    scroller.addEventListener(
      "scroll",
      () => {
        paintDots(activeIndex());
      },
      { passive: true }
    );
  }

  rebuildDots();
  window.__feedbackSnap = { rebuildDots, scrollToIndex };
}

function initFeedbackDualParallax() {
  layoutFeedbackShowcase();
  const desktop = document.getElementById("feedback-track-desktop");
  if (!desktop) {
    initFeedbackCarouselLegacy();
    return;
  }
  desktop.style.direction = "ltr";
  window.__feedbackParallax = { glide: 0 };
  initMobileFeedbackSnap();
  window.__feedbackSnap?.rebuildDots?.();
  if (typeof lucide !== "undefined") lucide.createIcons();
  window.__scrollLinkedKick?.();

  if (!window.__feedbackLayoutResizeBound) {
    window.__feedbackLayoutResizeBound = true;
    window.addEventListener("resize", () => {
      layoutFeedbackShowcase();
      initMobileFeedbackSnap();
      window.__feedbackSnap?.rebuildDots?.();
      window.__scrollLinkedKick?.();
    });
  }
}

function initFeedbackCarouselLegacy() {
  const track = document.getElementById("feedback-track");
  if (!track) return;
  const container = document.getElementById("feedback-carousel");
  const btnPrev = document.getElementById("carousel-prev");
  const btnNext = document.getElementById("carousel-next");
  if (!container) return;

  track.querySelectorAll(".feedback-card-clean").forEach((item) => {
    item.style.transform = "";
    item.style.opacity = "";
    item.style.left = "";
    item.style.top = "";
    item.style.zIndex = "";
    item.style.pointerEvents = "";
    item.classList.remove("is-center");
  });

  const state = (window.__proofGlide = window.__proofGlide || { paused: false, timer: null });
  const parallax = (window.__proofParallax = window.__proofParallax || { extra: 0 });

  function stepSize() {
    const card = container.querySelector(".feedback-card-clean");
    return (card?.getBoundingClientRect().width || 300) + 24;
  }

  function nudge(delta) {
    const max = Math.max(0, track.scrollWidth - container.clientWidth);
    parallax.extra = Math.max(-max, Math.min(max, (parallax.extra || 0) + delta));
    window.__scrollLinkedKick?.();
  }

  if (container.dataset.glideBound === "1") return;
  container.dataset.glideBound = "1";

  const amount = () => Math.max(240, stepSize());
  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      state.paused = true;
      nudge(document.documentElement.dir === "rtl" ? -amount() : amount());
    });
  }
  if (btnNext) {
    btnNext.addEventListener("click", () => {
      state.paused = true;
      nudge(document.documentElement.dir === "rtl" ? amount() : -amount());
    });
  }

  let drag = null;
  container.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    drag = { x: e.clientX, extra: parallax.extra || 0, id: e.pointerId };
    container.setPointerCapture(e.pointerId);
  });
  container.addEventListener("pointermove", (e) => {
    if (!drag) return;
    parallax.extra = drag.extra + (e.clientX - drag.x);
    window.__scrollLinkedKick?.();
  });
  const endDrag = () => {
    drag = null;
  };
  container.addEventListener("pointerup", endDrag);
  container.addEventListener("pointercancel", endDrag);
}

/* ==========================================================================
   Payment Tabs Switcher
   ========================================================================== */
function lockPaymentCopy() {
  const labels = {
    ku: {
      paymentFib: "بانکی یەکەمی عێراق (FIB)",
      paymentFastpay: "فاست پەی (FastPay)",
      paymentQi: "کی کارد (Qi Card)",
      paymentFibCaption: "Orange Tech FIB",
      paymentFastpayCaption: "Orange Tech FastPay",
      paymentQiCaption: "Orange Tech Qi Card",
    },
    ar: {
      paymentFib: "بنك العراق الأول (FIB)",
      paymentFastpay: "فاست باي (FastPay)",
      paymentQi: "كي كارد (Qi Card)",
      paymentFibCaption: "Orange Tech FIB",
      paymentFastpayCaption: "Orange Tech FastPay",
      paymentQiCaption: "Orange Tech Qi Card",
    },
    en: {
      paymentFib: "First Iraqi Bank (FIB)",
      paymentFastpay: "FastPay",
      paymentQi: "Qi Card",
      paymentFibCaption: "Orange Tech FIB",
      paymentFastpayCaption: "Orange Tech FastPay",
      paymentQiCaption: "Orange Tech Qi Card",
    },
  };
  for (const lang of ["ku", "ar", "en"]) {
    translations[lang] = translations[lang] || {};
    Object.assign(translations[lang], labels[lang]);
  }
}

function initPaymentTabs() {
  const grid = document.getElementById("payment-glass-grid");
  if (!grid) return;
  const orbit = window.__payOrbit;
  if (orbit?.timer) window.clearInterval(orbit.timer);
  document.querySelectorAll(".payment-glass-card, .payment-panel").forEach((card) => {
    card.classList.add("active");
    card.style.opacity = "1";
    card.style.pointerEvents = "auto";
    card.style.zIndex = "";
  });
  window.__scrollLinkedKick?.();
}

/* ==========================================================================
   Modals & Lightbox
   ========================================================================== */
const MODAL_PORTAL_IDS = ["modal-service", "modal-course", "modal-lightbox"];

function mountModalPortal() {
  let root = document.getElementById("modal-portal-root");
  if (!root) {
    root = document.createElement("div");
    root.id = "modal-portal-root";
    root.setAttribute("aria-hidden", "true");
    document.body.appendChild(root);
  }
  if (root.parentElement !== document.body) {
    document.body.appendChild(root);
  }
  MODAL_PORTAL_IDS.forEach((modalId) => {
    const modal = document.getElementById(modalId);
    if (modal && modal.parentElement !== root) root.appendChild(modal);
  });
  document.body.appendChild(root);
}

function openModal(id) {
  mountModalPortal();
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("open");
  modal.scrollTop = 0;
  document.documentElement.classList.add("modal-open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("open");
  const anyOpen = MODAL_PORTAL_IDS.some((mid) => document.getElementById(mid)?.classList.contains("open"));
  if (!anyOpen) {
    document.documentElement.classList.remove("modal-open");
    document.body.style.overflow = "";
  }
  if (id === "modal-lightbox" && window.__proofGlide) {
    window.__proofGlide.paused = false;
  }
}

function initModals() {
  mountModalPortal();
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
  const grid = document.getElementById("feedback-parallax-stage") || document.getElementById("feedback-track");
  if (!grid) return;

  grid.querySelectorAll("img").forEach(attachFeedbackImageFallback);
  refreshFeedbackCaptions();
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function initGallery() {
  const stage = document.getElementById("feedback-parallax-stage");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");
  if (!stage) return;

  const state = (window.__lightboxState = window.__lightboxState || { index: 0 });

  function showAt(index) {
    const items = feedbackShowcaseCards();
    if (!items.length) return;
    state.index = Math.max(0, Math.min(items.length - 1, index));
    const item = items[state.index];
    const img = item.querySelector("img");
    const src = img?.dataset.fullSrc || item.dataset.full || img?.currentSrc || img?.src;
    const capKey = item.dataset.i18nCaption;
    if (lightboxImg && src) {
      lightboxImg.src = src;
      lightboxImg.classList.toggle("is-placeholder", img?.classList.contains("is-placeholder"));
    }
    if (lightboxCaption && capKey) lightboxCaption.textContent = t(capKey);
    openModal("modal-lightbox");
  }

  function openItem(item) {
    const items = feedbackShowcaseCards();
    const idx = items.indexOf(item);
    showAt(idx >= 0 ? idx : 0);
  }

  if (stage.dataset.galleryBound !== "1") {
    stage.dataset.galleryBound = "1";
    stage.addEventListener(
      "click",
      (e) => {
        const item = e.target.closest(".feedback-card-clean");
        if (!item || !stage.contains(item)) return;
        e.preventDefault();
        e.stopPropagation();
        openItem(item);
      },
      true
    );
    stage.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const item = e.target.closest(".feedback-card-clean");
      if (item && stage.contains(item)) {
        e.preventDefault();
        openItem(item);
      }
    });
  }

  btnPrev?.addEventListener("click", (e) => {
    e.stopPropagation();
    const items = feedbackShowcaseCards();
    showAt((state.index - 1 + items.length) % items.length);
  });
  btnNext?.addEventListener("click", (e) => {
    e.stopPropagation();
    const items = feedbackShowcaseCards();
    showAt((state.index + 1) % items.length);
  });

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("modal-lightbox");
    if (!modal?.classList.contains("open")) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      btnPrev?.click();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      btnNext?.click();
    }
  });
}

function initMobileTapBounce() {
  if (!window.matchMedia("(max-width: 899px)").matches) return;
  const selector =
    ".service-tech-card, .course-tech-card, .payment-glass-card, .btn-neon-pill, .btn-glass, .feedback-stage-card, .hero-pill-tag";
  document.querySelectorAll(selector).forEach((el) => {
    if (el.dataset.tapBound === "1") return;
    el.dataset.tapBound = "1";
    el.classList.add("spatial-tap-target");
    const press = () => {
      el.classList.add("tap-active");
      window.__scrollLinkedKick?.();
    };
    const release = () => {
      el.classList.remove("tap-active");
      window.__scrollLinkedKick?.();
    };
    el.addEventListener("touchstart", press, { passive: true });
    el.addEventListener("touchend", release, { passive: true });
    el.addEventListener("touchcancel", release, { passive: true });
    el.addEventListener("mousedown", press);
    el.addEventListener("mouseup", release);
    el.addEventListener("mouseleave", release);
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

function initHeaderHeadroom() {
  const wrap = document.querySelector(".header-pill-wrap");
  if (!wrap || wrap.dataset.headroom === "1") return;
  wrap.dataset.headroom = "1";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastScrollY = Math.max(0, window.scrollY);
  let ticking = false;

  function paint() {
    if (reduce || document.body.classList.contains("is-mobile-nav-open")) {
      wrap.classList.remove("is-headroom-hidden");
      lastScrollY = Math.max(0, window.scrollY);
      ticking = false;
      return;
    }

    const y = Math.max(0, window.scrollY);
    if (y < 40) {
      wrap.classList.remove("is-headroom-hidden");
    } else if (y > lastScrollY && y > 80) {
      wrap.classList.add("is-headroom-hidden");
    } else if (y < lastScrollY) {
      wrap.classList.remove("is-headroom-hidden");
    }
    lastScrollY = y;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(paint);
      }
    },
    { passive: true }
  );
  paint();
}

function initMobileHeaderMenu() {
  const root = document.getElementById("mobile-nav-root");
  const backdrop = document.getElementById("mobile-nav-backdrop");
  const panel = document.getElementById("mobile-nav-panel");
  const toggle = document.getElementById("header-menu-toggle");
  const closeBtn = document.getElementById("mobile-nav-close");
  if (!root || !panel || !toggle) return;

  const isMobileHeader = () => window.matchMedia("(max-width: 1023px)").matches;

  const setOpen = (open) => {
    if (!isMobileHeader()) {
      root.classList.remove("is-open");
      root.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-mobile-nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      return;
    }
    root.classList.toggle("is-open", open);
    root.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("is-mobile-nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", "Open menu");
    if (open && typeof lucide !== "undefined") lucide.createIcons();
  };

  toggle.addEventListener("click", () => {
    setOpen(!root.classList.contains("is-open"));
  });

  closeBtn?.addEventListener("click", () => setOpen(false));
  backdrop?.addEventListener("click", () => setOpen(false));

  root.querySelectorAll("[data-scroll-to]").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("is-open")) setOpen(false);
  });
}

function initHeaderNavSpy() {
  const links = document.querySelectorAll("[data-nav-section]");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const sectionMap = [
    { id: "home", key: "home" },
    { id: "section-services", key: "services" },
    { id: "section-courses", key: "courses" },
    { id: "section-feedbacks", key: "feedbacks" },
    { id: "section-payments", key: "payments" },
  ];
  const visible = new Map();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const found = sectionMap.find((s) => s.id === entry.target.id);
        if (!found) return;
        if (entry.isIntersecting) visible.set(found.key, entry.intersectionRatio);
        else visible.delete(found.key);
      });
      let active = "home";
      let best = 0;
      visible.forEach((ratio, key) => {
        if (ratio >= best) {
          best = ratio;
          active = key;
        }
      });
      links.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.navSection === active);
      });
    },
    { rootMargin: "-42% 0px -48% 0px", threshold: [0.05, 0.15, 0.35] }
  );

  sectionMap.forEach(({ id }) => {
    const node = document.getElementById(id);
    if (node) observer.observe(node);
  });
}

function initSmoothScrollLinks() {
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-scroll-to]");
    if (!el) return;
    const id = el.getAttribute("data-scroll-to");
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (el.hasAttribute("data-modal-close-payment")) {
      closeModal("modal-course");
    }
  });
}

function setPaymentPanelPhone(panel, displayPhone) {
  if (!panel || !displayPhone) return;
  const display = panel.querySelector(".payment-phone-display");
  const btn = panel.querySelector(".copy-btn");
  if (display) display.textContent = displayPhone;
  if (btn) btn.dataset.copy = displayPhone.replace(/\s/g, "");
}

function applyPaymentPanelsFromSite(site) {
  if (!site) return;
  const fib = document.querySelector('[data-payment-panel="fib"]');
  const fast = document.querySelector('[data-payment-panel="fastpay"]');
  const qi = document.querySelector('[data-payment-panel="qi"]');

  const secondary = site.phoneSecondary || "0751 545 3655";
  const primary = site.phonePrimary || fib?.dataset.phoneDisplay || "0773 979 0043";

  setPaymentPanelPhone(fib, primary);
  setPaymentPanelPhone(fast, secondary);
  setPaymentPanelPhone(qi, secondary);

  (site.paymentMethods || []).forEach((method) => {
    const panel = document.querySelector(`[data-payment-panel="${method.slug}"]`);
    if (!panel || !method.phoneDisplay) return;
    if (method.slug === "fib") setPaymentPanelPhone(panel, site.phonePrimary || method.phoneDisplay);
    else setPaymentPanelPhone(panel, method.phoneDisplay);
  });
}

function wireModalCourseContactLinks() {
  const wa = document.getElementById("modal-course-wa");
  const tg = document.getElementById("modal-course-tg");
  if (wa) {
    wa.href = whatsAppHref(wa.getAttribute("data-wa-i18n"));
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
  }
  const tgUrl = siteApiPayload?.contact?.telegramUrl || "https://t.me/+9647739790043";
  if (tg) {
    tg.href = tgUrl;
    tg.target = "_blank";
    tg.rel = "noopener noreferrer";
  }
}

function openServiceModal(service, waKey) {
  const title = document.getElementById("modal-service-title");
  const desc = document.getElementById("modal-service-desc");
  const list = document.getElementById("modal-service-features");
  const wa = document.getElementById("modal-service-wa");
  if (!service || !title || !desc || !list) return;

  title.textContent = pickI18n(service.title, currentLang);
  desc.textContent = pickI18n(service.description, currentLang);
  const bullets = service.featureBullets || [];
  list.innerHTML = bullets
    .map(
      (item) =>
        `<li><i data-lucide="check" class="w-3.5 h-3.5"></i><span>${escapeHtml(
          typeof item === "string" ? item : pickI18n(item, currentLang)
        )}</span></li>`
    )
    .join("");
  if (wa) {
    wa.setAttribute("data-wa-i18n", waKey || "");
    wa.href = whatsAppHref(waKey);
  }
  openModal("modal-service");
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function openCourseModal(course, waKey) {
  const resolved = course || null;
  const title = document.getElementById("modal-course-title");
  const desc = document.getElementById("modal-course-desc");
  const price = document.getElementById("modal-course-price");
  const wa = document.getElementById("modal-course-wa");
  if (!resolved || !title || !desc) return;

  title.textContent = pickI18n(resolved.name, currentLang);
  desc.textContent = pickI18n(resolved.description, currentLang);
  if (price) {
    const formatted = formatPrice(resolved.price, resolved.currency || "IQD");
    price.textContent = formatted || t("courseMetaDefault");
    price.classList.toggle("modal-price", Boolean(formatted));
  }
  if (wa) {
    wa.setAttribute("data-wa-i18n", waKey || "");
  }
  wireModalCourseContactLinks();
  openModal("modal-course");
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function bindDynamicCardActions() {
  if (document.body.dataset.cardActionsBound === "1") return;
  document.body.dataset.cardActionsBound = "1";

  document.addEventListener(
    "click",
    (e) => {
      const enrollBtn = e.target.closest(".btn-enroll-course");
      if (enrollBtn) {
        e.preventDefault();
        e.stopPropagation();
        const idx = Number(enrollBtn.dataset.courseIndex);
        const course = getCourseForModal(idx);
        if (!course) return;
        openCourseModal(course, enrollBtn.dataset.waI18n);
        return;
      }

      const serviceBtn = e.target.closest(".btn-service-info, .btn-open-service-modal");
      if (serviceBtn) {
        e.preventDefault();
        e.stopPropagation();
        const idx = Number(serviceBtn.dataset.serviceIndex);
        const service = getServiceForModal(idx);
        if (!service) return;
        openServiceModal(service, serviceBtn.dataset.waI18n);
      }
    },
    true
  );
}

function refreshCardFx() {
  initSpotlightCards();
  initScrollAnimations();
  initMobileTapBounce();
  prepare3DCardShells();
  window.__scrollLinkedKick?.();
  window.__servicesSeqKick?.();
  if (typeof lucide !== "undefined") lucide.createIcons();
}

function updateHeroPills(services) {
  const wrap = document.getElementById("hero-service-pills");
  if (!wrap) return;
  const pills = (services || [])
    .slice(0, 3)
    .map(
      (s, i) =>
        `<button type="button" class="hero-pill-tag" data-scroll-to="${i === 1 ? "section-courses" : "section-services"}">${escapeHtml(pickI18n(s.label, currentLang))}</button>`
    );
  if (pills.length) wrap.innerHTML = pills.join("");
}

function renderHeroFromApi(hero) {
  if (!hero) return;
  const title = pickI18n(hero.title, currentLang);
  const subtitle = pickI18n(hero.subtitle, currentLang);
  const status = pickI18n(hero.statusText, currentLang);

  const h1 = document.querySelector(".hero-headline");
  const sub = document.querySelector(".hero-subheadline");
  const eyebrow = document.querySelector(".hero-eyebrow");
  const avatar = document.getElementById("hero-avatar");

  if (h1 && title) h1.textContent = title;
  if (sub && subtitle) sub.textContent = subtitle;
  if (eyebrow && status) eyebrow.textContent = status;
  if (avatar && hero.avatarUrl) avatar.src = hero.avatarUrl;

  const statNodes = document.querySelectorAll(".hero-stat-glass");
  const stats = Array.isArray(hero.statistics) ? hero.statistics : [];
  statNodes.forEach((node, index) => {
    const valEl = node.querySelector(".hero-stat-value");
    const labEl = node.querySelector(".hero-stat-label");
    const fromApi = stats[index];
    if (!fromApi) return;
    const text = pickI18n(fromApi.text, currentLang);
    if (labEl && text) labEl.textContent = text;
    if (valEl && fromApi.value) {
      const raw = pickI18n(fromApi.value, currentLang);
      valEl.textContent = raw;
      const meta = parseCountMeta(raw);
      if (meta) {
        valEl.dataset.count = String(meta.target);
        if (meta.target === 24) {
          valEl.dataset.prefix = "";
          valEl.dataset.suffix = "/7";
        } else {
          valEl.dataset.prefix = "+";
          valEl.dataset.suffix = "";
        }
      }
    }
  });
}

function pickI18n(value, lang) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.en ?? value.ku ?? value.ar ?? "";
}

const PROOF_GALLERY_LABELS = {
  ku: "ئەنجامی سپۆنسەر",
  ar: "نتيجة الرعاية",
  en: "Sponsor result",
};

function normalizeProofGalleryLabels() {
  for (const lang of ["ku", "ar", "en"]) {
    translations[lang] = translations[lang] || {};
    const label = PROOF_GALLERY_LABELS[lang];
    translations[lang].galleryIntro = label;
    for (let i = 1; i <= 10; i += 1) {
      translations[lang][`gallery${i}`] = label;
    }
  }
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
  normalizeProofGalleryLabels();
}

function renderServicesFromApi(services) {
  const grid = document.querySelector(".services-equal-grid");
  if (!grid || !Array.isArray(services) || !services.length) return;

  serviceCache = services;
  updateHeroPills(services);

  grid.innerHTML = services
    .map((service, index) => {
      const label = escapeHtml(pickI18n(service.label, currentLang));
      const title = escapeHtml(pickI18n(service.title, currentLang));
      const desc = escapeHtml(pickI18n(service.description, currentLang));
      const highlight = escapeHtml(pickI18n(service.highlight?.text, currentLang));
      const highlightColor = service.highlight?.color === "orange" ? "text-orange-400" : "text-emerald-400";
      const isPopular = index === 1 || service.highlight?.color === "orange";
      const waKey = `waService${index + 1}`;
      const cta = escapeHtml(pickI18n(service.ctaLabel, currentLang) || t("serviceCta"));

      if (service.whatsappMessage) {
        ["ku", "ar", "en"].forEach((lang) => {
          translations[lang][waKey] = pickI18n(service.whatsappMessage, lang);
        });
      }

      const checklist = (service.featureBullets || [])
        .map(
          (b) =>
            `<li><i data-lucide="check" class="w-3.5 h-3.5"></i><span>${escapeHtml(
              typeof b === "string" ? b : pickI18n(b, currentLang)
            )}</span></li>`
        )
        .join("");

      return `
        <article class="service-tech-card service-spotlight-card service-tech-card--compact group" data-service-index="${index}">
          ${isPopular ? `<span class="bento-ribbon">${escapeHtml(t("popularRibbon"))}</span>` : ""}
          <div class="service-card-body">
            <div class="flex items-center justify-between mb-3">
              <span class="floating-3d-icon"><i data-lucide="${service.iconName || "layers"}" class="w-7 h-7"></i></span>
              <span class="service-badge-pill"><span class="badge-dot-amber"></span><span>${label}</span></span>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 leading-snug group-hover:text-orange-400 transition-colors">${title}</h3>
            <p class="text-sm text-slate-300 leading-relaxed mb-3">${desc}</p>
            ${
              checklist
                ? `<ul class="feature-checklist mb-2">${checklist}</ul>`
                : `<div class="flex flex-wrap gap-1.5 mb-2">${(service.featureBullets || [])
                    .map(
                      (b) =>
                        `<span class="tech-pill">${escapeHtml(typeof b === "string" ? b : pickI18n(b, currentLang))}</span>`
                    )
                    .join("")}</div>`
            }
          </div>
          <div class="service-card-footer">
            <span class="inline-flex items-center gap-2 text-xs font-semibold ${highlightColor}">
              <i data-lucide="${service.highlight?.icon || "zap"}" class="w-3.5 h-3.5"></i>
              <span>${highlight}</span>
            </span>
            <button type="button" class="btn-service-cta-primary btn-open-service-modal card-action-btn" data-service-index="${index}" data-wa-i18n="${waKey}">
              <span>${cta}</span>
            </button>
          </div>
        </article>`;
    })
    .join("");

  refreshCardFx();
}

function renderCoursesFromApi(courses) {
  const grid = document.querySelector(".courses-equal-grid");
  if (!grid || !Array.isArray(courses) || !courses.length) return;

  courseCache = courses;

  grid.innerHTML = courses
    .map((course, index) => {
      const name = escapeHtml(pickI18n(course.name, currentLang));
      const desc = escapeHtml(pickI18n(course.description, currentLang));
      const badge = escapeHtml(pickI18n(course.badgeText, currentLang));
      const waKey = `waCourse${index + 1}`;
      if (course.whatsappMessage) {
        ["ku", "ar", "en"].forEach((lang) => {
          translations[lang][waKey] = pickI18n(course.whatsappMessage, lang);
        });
      }
      const tags = (course.featureTags || course.features || [])
        .map((tag) => (typeof tag === "string" ? tag : pickI18n(tag, currentLang)))
        .map((tag) => `<span class="course-meta-tag">${escapeHtml(tag)}</span>`)
        .join("");
      const banner =
        course.bannerUrl ||
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80";
      const priceRaw = course.price ?? DEFAULT_COURSE_PRICES[index % DEFAULT_COURSE_PRICES.length];
      const priceLabel =
        formatPricePillHtml(priceRaw, course.currency) || escapeHtml(t("courseMetaDefault"));

      return `
        <article class="course-tech-card group glass-card">
          <div class="course-banner-wrap">
            <img src="${banner}" alt="" class="course-banner-img" loading="lazy" width="900" height="506" />
            <div class="course-banner-overlay"></div>
            <span class="course-price-pill">${priceLabel}</span>
            ${course.isPopular ? `<span class="bento-ribbon">${escapeHtml(t("popularRibbon"))}</span>` : ""}
          </div>
          <div class="course-card-body">
            ${badge ? `<span class="course-enroll-badge">${badge}</span>` : ""}
            <h3 class="text-lg font-bold text-white">${name}</h3>
            <p class="text-sm text-slate-300 leading-relaxed">${desc}</p>
            <div class="course-meta-tags">${tags || `<span class="course-meta-tag">${escapeHtml(t("courseMetaDefault"))}</span>`}</div>
            <button type="button" class="btn-neon-pill w-full btn-enroll-course card-action-btn" data-course-index="${index}" data-wa-i18n="${waKey}">
              <i data-lucide="play-circle" class="w-4 h-4"></i>
              <span>${escapeHtml(t("courseEnroll"))}</span>
            </button>
          </div>
        </article>`;
    })
    .join("");

  refreshCardFx();
}

function feedbackProofCardHtml(project, index) {
  const capKey = feedbackCaptionKeyForIndex(index);
  const caption = escapeHtml(t(capKey));
  const src = escapeHtml(project.imageUrl);
  const zoom = escapeHtml(t("galleryZoom"));
  const verified = escapeHtml(t("proofVerified"));
  const meta = escapeHtml(t("proofMetaTag"));
  return `
        <div class="feedback-card-clean feedback-stage-card group" data-feedback-index="${index}" data-i18n-caption="${capKey}" data-full="${src}" role="button" tabindex="0">
          <div class="proof-card-visual">
            <img src="${src}" data-full-src="${src}" alt="${caption}" loading="lazy" decoding="async" class="feedback-img-clean" />
            <span class="proof-zoom-badge"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i><span>${zoom}</span></span>
            <span class="proof-verified-badge"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i><span>${verified}</span></span>
          </div>
          <div class="proof-card-footer-minimal">
            <span class="proof-meta-pill" data-i18n="proofMetaTag">${meta}</span>
            <p class="proof-card-title feedback-caption" data-i18n="${capKey}">${caption}</p>
          </div>
        </div>`;
}

function normalizeCampaignProjects(rows) {
  if (!Array.isArray(rows)) return [];
  return rows.filter((p) => p && typeof p.imageUrl === "string" && p.imageUrl.trim().length > 0);
}

function renderProjectsFromApi(projects) {
  const stage = document.getElementById("feedback-parallax-stage");
  if (!stage) return;

  let list = normalizeCampaignProjects(projects);
  if (!list.length) list = CAMPAIGN_PROOF_RECORDS;

  const html = list.map((p, i) => feedbackProofCardHtml(p, i)).join("");
  let legacy = document.getElementById("feedback-track");
  if (!legacy) {
    legacy = document.createElement("div");
    legacy.id = "feedback-track";
    legacy.className = "feedback-migrate-source";
    legacy.setAttribute("aria-hidden", "true");
    stage.appendChild(legacy);
  }
  legacy.innerHTML = html;
  legacy.querySelectorAll("img").forEach(attachFeedbackImageFallback);
  initFeedbackDualParallax();
  refreshCardFx();
}

function applySiteSettingsFromApi(site) {
  if (!site) return;

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    if (btn.closest("[data-payment-panel]")) return;
    btn.dataset.copy = site.phonePaymentRaw || PHONE_RAW;
  });

  applyPaymentPanelsFromSite(site);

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
    lockPaymentCopy();
    if (siteApiPayload.contact) {
      PHONE_RAW = siteApiPayload.contact.phonePaymentRaw || PHONE_RAW;
      WHATSAPP_URL = siteApiPayload.contact.whatsappUrl || WHATSAPP_URL;
      CONTACT_INTL = siteApiPayload.contact.whatsappIntl || CONTACT_INTL;
    }
    renderHeroFromApi(siteApiPayload.hero);
    renderServicesFromApi(siteApiPayload.services);
    renderCoursesFromApi(siteApiPayload.courses);
    renderProjectsFromApi(siteApiPayload.projects);
    applySiteSettingsFromApi(siteApiPayload.site);
    initCopyButtons();
    return true;
  } catch {
    return false;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  lockPaymentCopy();
  normalizeProofGalleryLabels();
  await loadSiteFromApi();
  contactLinks();
  initLanguageSwitcher();
  initTabs();
  initCopyButtons();
  initCursorSpotlight();
  initScrollProgress();
  initHeroParallax();
  initHorizonAndBurst();
  initShowcaseTilt();
  initStoryDots();
  initSpotlightCards();
  initScrollAnimations();
  initFeedbackDualParallax();
  initScrollLinkedMotion();
  initServicesSequentialReveal();
  initPaymentsSequentialReveal();
  initTrustManifestReveal();
  initPaymentTabs();
  initSmoothScrollLinks();
  initMobileHeaderMenu();
  initHeaderHeadroom();
  initHeaderNavSpy();
  bindDynamicCardActions();
  initModals();
  initGallery();
  initFeedbackGrid();
  applyTranslations();
  initCountUp();
  initMobileTapBounce();
  initLucide();
});
