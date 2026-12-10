export type Lang =
  | "en"
  | "hi"
  | "mr"
  | "gu"
  | "zh"
  | "ja"
  | "ar"
  | "es"
  | "fr";

export const languages: {
  code: Lang;
  label: string;
  native: string;
  short: string;
  dir: "ltr" | "rtl";
}[] = [
  { code: "en", label: "English", native: "English", short: "ENG", dir: "ltr" },
  { code: "hi", label: "Hindi", native: "हिन्दी", short: "HIN", dir: "ltr" },
  { code: "mr", label: "Marathi", native: "मराठी", short: "MAR", dir: "ltr" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી", short: "GUJ", dir: "ltr" },
  { code: "zh", label: "Chinese", native: "中文", short: "CHI", dir: "ltr" },
  { code: "ja", label: "Japanese", native: "日本語", short: "JPN", dir: "ltr" },
  { code: "ar", label: "Arabic", native: "العربية", short: "ARA", dir: "rtl" },
  { code: "es", label: "Spanish", native: "Español", short: "SPA", dir: "ltr" },
  { code: "fr", label: "French", native: "Français", short: "FRE", dir: "ltr" },
];

export type Ui = {
  product: string;
  login: string;
  logout: string;
  getStarted: string;
  theme: string;
  builtFor: string;
  research: string;
  strategy: string;
  budget: string;
  launch: string;
  live: string;
  automation: string;
  inProgress: string;
  complete: string;
};

export const ui: Record<Lang, Ui> = {
  en: {
    product: "Product",
    login: "Login",
    logout: "Logout",
    getStarted: "Get Started",
    theme: "Toggle theme",
    builtFor: "Built for modern businesses in",
    research: "Research",
    strategy: "Strategy",
    budget: "Budget",
    launch: "Launch",
    live: "Live",
    automation: "Automation",
    inProgress: "Automation in progress",
    complete: "Automation complete",
  },
  hi: {
    product: "उत्पाद",
    login: "लॉगिन",
    logout: "लॉगआउट",
    getStarted: "शुरू करें",
    theme: "थीम बदलें",
    builtFor: "आधुनिक व्यवसायों के लिए",
    research: "शोध",
    strategy: "रणनीति",
    budget: "बजट",
    launch: "लॉन्च",
    live: "लाइव",
    automation: "स्वचालन",
    inProgress: "स्वचालन जारी है",
    complete: "स्वचालन पूर्ण",
  },
  mr: {
    product: "उत्पाद",
    login: "लॉगिन",
    logout: "लॉगआउट",
    getStarted: "सुरू करा",
    theme: "थीम बदला",
    builtFor: "आधुनिक व्यवसायांसाठी",
    research: "संशोधन",
    strategy: "रणनीती",
    budget: "अंदाजपत्रक",
    launch: "लाँच",
    live: "थेट",
    automation: "ऑटोमेशन",
    inProgress: "ऑटोमेशन सुरू आहे",
    complete: "ऑटोमेशन पूर्ण",
  },
  gu: {
    product: "ઉત્પાદન",
    login: "લોગિન",
    logout: "લોગઆઉટ",
    getStarted: "શરૂ કરો",
    theme: "થીમ બદલો",
    builtFor: "આધુનિક વ્યવસાયો માટે",
    research: "સંશોધન",
    strategy: "વ્યૂહરચના",
    budget: "બજેટ",
    launch: "લોન્ચ",
    live: "લાઇવ",
    automation: "ઓટોમેશન",
    inProgress: "ઓટોમેશન ચાલુ છે",
    complete: "ઓટોમેશન પૂર્ણ",
  },
  zh: {
    product: "产品",
    login: "登录",
    logout: "退出",
    getStarted: "开始",
    theme: "切换主题",
    builtFor: "为现代企业打造",
    research: "研究",
    strategy: "策略",
    budget: "预算",
    launch: "发布",
    live: "实时",
    automation: "自动化",
    inProgress: "自动化进行中",
    complete: "自动化完成",
  },
  ja: {
    product: "製品",
    login: "ログイン",
    logout: "ログアウト",
    getStarted: "始める",
    theme: "テーマ切り替え",
    builtFor: "現代のビジネス向け",
    research: "調査",
    strategy: "戦略",
    budget: "予算",
    launch: "開始",
    live: "ライブ",
    automation: "自動化",
    inProgress: "自動化の実行中",
    complete: "自動化が完了しました",
  },
  ar: {
    product: "المنتج",
    login: "تسجيل الدخول",
    logout: "تسجيل الخروج",
    getStarted: "ابدأ",
    theme: "تبديل المظهر",
    builtFor: "مصمم للأعمال الحديثة",
    research: "بحث",
    strategy: "استراتيجية",
    budget: "ميزانية",
    launch: "إطلاق",
    live: "مباشر",
    automation: "الأتمتة",
    inProgress: "الأتمتة قيد التنفيذ",
    complete: "اكتملت الأتمتة",
  },
  es: {
    product: "Producto",
    login: "Iniciar sesión",
    logout: "Cerrar sesión",
    getStarted: "Empezar",
    theme: "Cambiar tema",
    builtFor: "Hecho para negocios modernos",
    research: "Investigación",
    strategy: "Estrategia",
    budget: "Presupuesto",
    launch: "Lanzar",
    live: "En vivo",
    automation: "Automatización",
    inProgress: "Automatización en curso",
    complete: "Automatización completada",
  },
  fr: {
    product: "Produit",
    login: "Connexion",
    logout: "Déconnexion",
    getStarted: "Commencer",
    theme: "Changer de thème",
    builtFor: "Conçu pour les entreprises modernes",
    research: "Recherche",
    strategy: "Stratégie",
    budget: "Budget",
    launch: "Lancer",
    live: "En direct",
    automation: "Automatisation",
    inProgress: "Automatisation en cours",
    complete: "Automatisation terminée",
  },
};
