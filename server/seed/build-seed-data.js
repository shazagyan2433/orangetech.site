import { triplet, translations } from "./translations.js";
import { CAMPAIGN_PROOF_RECORDS } from "../../shared/campaign-proof-records.js";

const WHATSAPP_URL = "https://wa.me/9647739790043";
const TELEGRAM_URL = "https://t.me/+9647739790043";
const TEL_URL = "tel:+9647739790043";

export const PROJECT_IMAGES = [
  { image: "assets/feedback/feedback-7.jpg", caption: "galleryIntro" },
  { image: "assets/feedback/feedback-1.jpg", caption: "gallery1" },
  { image: "assets/feedback/feedback-2.jpg", caption: "gallery2" },
  { image: "assets/feedback/feedback-3.jpg", caption: "gallery3" },
  { image: "assets/feedback/feedback-4.jpg", caption: "gallery4" },
  { image: "assets/feedback/feedback-5.jpg", caption: "gallery5" },
  { image: "assets/feedback/feedback-6.jpg", caption: "gallery6" },
  { image: "assets/feedback/feedback-intro.jpg", caption: "gallery7" },
  { image: "assets/feedback/feedback-8.jpg", caption: "gallery8" },
  { image: "assets/feedback/feedback-9.jpg", caption: "gallery9" },
];

export function buildUiLabels() {
  const keys = Object.keys(translations.ku).filter(
    (k) =>
      ![
        "brandSubtitle",
        "heroName",
        "badge",
        "availableStatus",
        "availableDot",
        "footerStat1",
        "footerStat2",
        "footerStat3",
        "footerTitle",
        "footerBadge",
        "footerBio",
        "footerLocation",
        "footerCopyright",
      ].includes(k)
  );
  const labels = {};
  for (const key of keys) {
    labels[key] = triplet(key);
  }
  return labels;
}

const now = () => new Date().toISOString();

/**
 * Default site state — used for PostgreSQL seeding and the local JSON dev store.
 */
export function createInitialStoreState() {
  const services = [
    {
      id: 1,
      sortOrder: 0,
      iconName: "layers",
      label: triplet("service1Label"),
      title: triplet("service1Title"),
      description: triplet("service1Desc"),
      featureBullets: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Node.js", "Cloud DB"],
      highlight: { icon: "zap", color: "emerald", text: triplet("service1Highlight") },
      whatsappMessage: triplet("waService1"),
      ctaLabel: triplet("serviceCta"),
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: 2,
      sortOrder: 1,
      iconName: "trending-up",
      label: triplet("service2Label"),
      title: triplet("service2Title"),
      description: triplet("service2Desc"),
      featureBullets: ["Meta Ads", "TikTok Ads", "Snapchat", "CBO Scaling", "Pixel API"],
      highlight: { icon: "bar-chart-2", color: "orange", text: triplet("service2Highlight") },
      whatsappMessage: triplet("waService2"),
      ctaLabel: triplet("serviceCta"),
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: 3,
      sortOrder: 2,
      iconName: "shield-check",
      label: triplet("service3Label"),
      title: triplet("service3Title"),
      description: triplet("service3Desc"),
      featureBullets: ["Account Recovery", "2FA Security", "Blue Tick Verification", "Anti-Ban"],
      highlight: { icon: "lock", color: "emerald", text: triplet("service3Highlight") },
      whatsappMessage: triplet("waService3"),
      ctaLabel: triplet("serviceCta"),
      createdAt: now(),
      updatedAt: now(),
    },
  ];

  const projects = CAMPAIGN_PROOF_RECORDS.map((record) => ({
    id: record.id,
    sortOrder: record.sortOrder,
    title: record.title,
    description: record.description,
    caption: record.caption,
    imageUrl: record.imageUrl,
    category: record.category,
    liveUrl: record.liveUrl,
    createdAt: now(),
    updatedAt: now(),
  }));

  const packages = [
    {
      id: 1,
      sortOrder: 0,
      kind: "course",
      name: triplet("course1Title"),
      description: triplet("course1Desc"),
      badgeText: triplet("course1Badge"),
      price: "150000",
      currency: "IQD",
      features: [
        { ku: "AI Agents", ar: "AI Agents", en: "AI Agents" },
        { ku: "Full Stack", ar: "Full Stack", en: "Full Stack" },
        { ku: "Cloud DB", ar: "Cloud DB", en: "Cloud DB" },
      ],
      featureTags: ["AI Agents", "Full Stack", "Cloud DB"],
      isPopular: true,
      iconName: "cpu",
      bannerUrl:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
      whatsappMessage: triplet("waCourse1"),
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: 2,
      sortOrder: 1,
      kind: "course",
      name: triplet("course2Title"),
      description: triplet("course2Desc"),
      badgeText: triplet("course2Badge"),
      price: "100000",
      currency: "IQD",
      features: [
        { ku: "Pixel Setup", ar: "Pixel Setup", en: "Pixel Setup" },
        { ku: "Budget Scaling", ar: "Budget Scaling", en: "Budget Scaling" },
        { ku: "ROAS Max", ar: "ROAS Max", en: "ROAS Max" },
      ],
      featureTags: ["Pixel Setup", "Budget Scaling", "ROAS Max"],
      isPopular: false,
      iconName: "bar-chart-3",
      bannerUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      whatsappMessage: triplet("waCourse2"),
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: 3,
      sortOrder: 2,
      kind: "course",
      name: triplet("course3Title"),
      description: triplet("course3Desc"),
      badgeText: triplet("course3Badge"),
      price: "30000",
      currency: "IQD",
      features: [
        { ku: "Official Credits", ar: "Official Credits", en: "Official Credits" },
        { ku: "Cost Optimization", ar: "Cost Optimization", en: "Cost Optimization" },
        { ku: "Ad Safety", ar: "Ad Safety", en: "Ad Safety" },
      ],
      featureTags: ["Official Credits", "Cost Optimization", "Ad Safety"],
      isPopular: false,
      iconName: "badge-percent",
      bannerUrl:
        "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=900&q=80",
      whatsappMessage: triplet("waCourse3"),
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: 4,
      sortOrder: 3,
      kind: "service_package",
      name: {
        ku: "پاکێجی وێبسایت & ئەپ",
        ar: "باقة موقع وتطبيق",
        en: "Web & App Package",
      },
      description: {
        ku: "دروستکردنی وێبسایت یان ئەپلیکەیشنێکی تایبەت بە پەیوەندی نوێترین تەکنەلۆژیا",
        ar: "تطوير موقع أو تطبيق مخصص بأحدث التقنيات",
        en: "Custom website or application with modern stack and deployment",
      },
      badgeText: null,
      price: "1500000",
      currency: "IQD",
      features: [
        { ku: "دیزاینی تایبەت", ar: "تصميم مخصص", en: "Custom design" },
        { ku: "Hosting & SSL", ar: "استضافة و SSL", en: "Hosting & SSL" },
        { ku: "پاڵپشتی ٣٠ ڕۆژ", ar: "دعم 30 يوماً", en: "30-day support" },
      ],
      featureTags: null,
      isPopular: false,
      iconName: "layers",
      bannerUrl: null,
      whatsappMessage: triplet("waService1"),
      createdAt: now(),
      updatedAt: now(),
    },
  ];

  return {
    heroSettings: {
      id: 1,
      avatarUrl: "assets/logo.jpg",
      brandSubtitle: triplet("brandSubtitle"),
      title: triplet("heroName"),
      subtitle: triplet("badge"),
      statusText: triplet("availableStatus"),
      statusDot: triplet("availableDot"),
      statistics: [
        { icon: "badge-check", text: triplet("footerStat1") },
        { icon: "sparkles", text: triplet("footerStat2") },
        { icon: "graduation-cap", text: triplet("footerStat3") },
      ],
      ctaLinks: { whatsappUrl: WHATSAPP_URL, telegramUrl: TELEGRAM_URL, telUrl: TEL_URL },
      uiLabels: buildUiLabels(),
      updatedAt: now(),
    },
    siteSettings: {
      id: 1,
      phonePrimary: "0773 979 0043",
      phoneSecondary: "0751 545 3655",
      phonePaymentRaw: "07515453655",
      whatsappIntl: "9647739790043",
      telegramUrl: TELEGRAM_URL,
      socialLinks: {
        tiktok: {
          url: "https://www.tiktok.com/@orange_tech0?_r=1&_t=ZS-9AAar1vUoEf",
          handle: "@orange_tech0",
          iconPath: "assets/social/icon-tiktok.jpg",
          title: triplet("socialTiktokTitle"),
          badge: triplet("socialTiktokHandle"),
        },
        instagram: {
          url: "",
          handle: "@orange_tech0",
          iconPath: "assets/social/icon-tiktok.jpg",
          title: { ku: "ئینستاگرام", ar: "انستغرام", en: "Instagram" },
          badge: { ku: "@orange_tech0", ar: "@orange_tech0", en: "@orange_tech0" },
        },
        snapchat: {
          url: "https://www.snapchat.com/add/orangetech0?share_id=A3DRneH3YPQ&locale=en-US",
          handle: "orangetech0",
          iconPath: "assets/social/icon-snapchat.jpg",
          title: triplet("socialSnapTitle"),
          badge: triplet("socialSnapHandle"),
        },
        facebookPage: {
          url: "https://www.facebook.com/share/1KL7hMsHMj/",
          iconPath: "assets/social/icon-facebook.jpg",
          title: triplet("socialFbPageTitle"),
          badge: triplet("socialFbPageBadge"),
        },
        facebookProfile: {
          url: "https://www.facebook.com/share/19oHe4YPwC/",
          iconPath: "assets/social/icon-facebook.jpg",
          title: triplet("socialFbProfileTitle"),
          badge: triplet("socialFbProfileBadge"),
        },
      },
      footer: {
        title: triplet("footerTitle"),
        badge: triplet("footerBadge"),
        bio: triplet("footerBio"),
        location: triplet("footerLocation"),
        copyright: triplet("footerCopyright"),
        techStackTitle: triplet("techStackTitle"),
      },
      paymentMethods: [
        {
          slug: "fib",
          tabKey: "payTabFib",
          tabLabel: triplet("payTabFib"),
          name: triplet("paymentFib"),
          ref: "PQ4R-XN5K-BEZE",
          refIsI18n: false,
          refLabel: triplet("paymentFibRef"),
          logoPath: "assets/fib.png",
          qrPath: "assets/payments/qr-fib.jpg",
          phoneDisplay: "0751 545 3655",
        },
        {
          slug: "fastpay",
          tabKey: "payTabFastpay",
          tabLabel: triplet("payTabFastpay"),
          name: triplet("paymentFastpay"),
          ref: "Orange Tech FastPay",
          refIsI18n: false,
          logoPath: "assets/fastpay.png",
          qrPath: "assets/payments/qr-fastpay.png",
          phoneDisplay: "0751 545 3655",
        },
        {
          slug: "qi",
          tabKey: "payTabQi",
          tabLabel: triplet("payTabQi"),
          name: triplet("paymentQi"),
          ref: "SHAZIAR WASHYAR",
          refIsI18n: false,
          caption: triplet("paymentQiCaption"),
          logoPath: "assets/qi-card.png",
          qrPath: "assets/payments/qr-qi.png",
          phoneDisplay: "0751 545 3655",
        },
      ],
      techStack: [
        "Next.js 14",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Meta Ads Manager",
        "Cloudflare",
        "PostgreSQL",
      ],
      updatedAt: now(),
    },
    services,
    projects,
    packages,
    _counters: { services: 4, projects: 11, packages: 5 },
  };
}