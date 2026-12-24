import type { Lang } from "@/lib/i18n";

/** Words of the header, the footer and the "page not found" page. */
type ShellText = {
  menu: string;
  language: string;
  services: string;
  company: string;
  contact: string;
  terms: string;
  privacy: string;
  rights: string;
  builtFor: string;
  missing: {
    title: string;
    lead: string;
    home: string;
    leedza: string;
    contact: string;
  };
};

const text: Record<Lang, ShellText> = {
  en: {
    menu: "Menu",
    language: "Language",
    services: "Services",
    company: "Company",
    contact: "Contact",
    terms: "Terms & Conditions",
    privacy: "Privacy Policy",
    rights: "All rights reserved.",
    builtFor: "Built for modern businesses",
    missing: {
      title: "This page is not here.",
      lead: "The link may be old, or the address may have a typing mistake.",
      home: "Go to the home page",
      leedza: "See Leedza",
      contact: "Contact us",
    },
  },
  hi: {
    menu: "मेन्यू",
    language: "भाषा",
    services: "सेवाएँ",
    company: "कंपनी",
    contact: "संपर्क",
    terms: "नियम और शर्तें",
    privacy: "गोपनीयता नीति",
    rights: "सर्वाधिकार सुरक्षित।",
    builtFor: "आधुनिक व्यवसायों के लिए बनाया गया",
    missing: {
      title: "यह पेज यहाँ नहीं है।",
      lead: "हो सकता है लिंक पुराना हो या पता लिखने में कोई गलती हुई हो।",
      home: "होम पेज पर जाएँ",
      leedza: "Leedza देखें",
      contact: "हमसे संपर्क करें",
    },
  },
  mr: {
    menu: "मेनू",
    language: "भाषा",
    services: "सेवा",
    company: "कंपनी",
    contact: "संपर्क",
    terms: "अटी व शर्ती",
    privacy: "गोपनीयता धोरण",
    rights: "सर्व हक्क राखीव.",
    builtFor: "आधुनिक व्यवसायांसाठी तयार केलेले",
    missing: {
      title: "हे पेज इथे नाही.",
      lead: "लिंक जुनी असेल किंवा पत्ता लिहिताना चूक झाली असेल.",
      home: "होम पेजवर जा",
      leedza: "Leedza पाहा",
      contact: "आमच्याशी संपर्क करा",
    },
  },
  gu: {
    menu: "મેનૂ",
    language: "ભાષા",
    services: "સેવાઓ",
    company: "કંપની",
    contact: "સંપર્ક",
    terms: "નિયમો અને શરતો",
    privacy: "ગોપનીયતા નીતિ",
    rights: "સર્વ હક સુરક્ષિત.",
    builtFor: "આધુનિક વ્યવસાયો માટે બનાવેલું",
    missing: {
      title: "આ પેજ અહીં નથી.",
      lead: "લિંક જૂની હોઈ શકે અથવા સરનામું લખવામાં ભૂલ થઈ હોઈ શકે.",
      home: "હોમ પેજ પર જાઓ",
      leedza: "Leedza જુઓ",
      contact: "અમારો સંપર્ક કરો",
    },
  },
  zh: {
    menu: "菜单",
    language: "语言",
    services: "服务",
    company: "公司",
    contact: "联系",
    terms: "条款与条件",
    privacy: "隐私政策",
    rights: "保留所有权利。",
    builtFor: "为现代企业打造",
    missing: {
      title: "找不到这个页面。",
      lead: "链接可能已过期，或者网址输入有误。",
      home: "返回首页",
      leedza: "了解 Leedza",
      contact: "联系我们",
    },
  },
  ja: {
    menu: "メニュー",
    language: "言語",
    services: "サービス",
    company: "会社",
    contact: "お問い合わせ",
    terms: "利用規約",
    privacy: "プライバシーポリシー",
    rights: "無断転載を禁じます。",
    builtFor: "現代のビジネスのために",
    missing: {
      title: "このページは見つかりません。",
      lead: "リンクが古いか、アドレスの入力に誤りがあるかもしれません。",
      home: "ホームへ戻る",
      leedza: "Leedza を見る",
      contact: "お問い合わせ",
    },
  },
  ar: {
    menu: "القائمة",
    language: "اللغة",
    services: "الخدمات",
    company: "الشركة",
    contact: "اتصل بنا",
    terms: "الشروط والأحكام",
    privacy: "سياسة الخصوصية",
    rights: "جميع الحقوق محفوظة.",
    builtFor: "مصمَّم للشركات الحديثة",
    missing: {
      title: "هذه الصفحة غير موجودة.",
      lead: "قد يكون الرابط قديمًا، أو قد يكون في العنوان خطأ في الكتابة.",
      home: "الذهاب إلى الصفحة الرئيسية",
      leedza: "تعرّف على Leedza",
      contact: "اتصل بنا",
    },
  },
  es: {
    menu: "Menú",
    language: "Idioma",
    services: "Servicios",
    company: "Empresa",
    contact: "Contacto",
    terms: "Términos y condiciones",
    privacy: "Política de privacidad",
    rights: "Todos los derechos reservados.",
    builtFor: "Hecho para negocios modernos",
    missing: {
      title: "Esta página no está aquí.",
      lead: "Puede que el enlace sea antiguo o que la dirección tenga un error.",
      home: "Ir a la página de inicio",
      leedza: "Ver Leedza",
      contact: "Contáctanos",
    },
  },
  fr: {
    menu: "Menu",
    language: "Langue",
    services: "Services",
    company: "Entreprise",
    contact: "Contact",
    terms: "Conditions générales",
    privacy: "Politique de confidentialité",
    rights: "Tous droits réservés.",
    builtFor: "Conçu pour les entreprises modernes",
    missing: {
      title: "Cette page n’existe pas.",
      lead: "Le lien est peut-être ancien, ou l’adresse contient une faute de frappe.",
      home: "Aller à la page d’accueil",
      leedza: "Voir Leedza",
      contact: "Contactez-nous",
    },
  },
};

export const getShellText = (lang: Lang) => text[lang];
