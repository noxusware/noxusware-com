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
};

export const ui: Record<Lang, Ui> = {
  en: {
    product: "Product",
    login: "Login",
    logout: "Logout",
    getStarted: "Get Started",
    theme: "Toggle theme",
  },
  hi: {
    product: "उत्पाद",
    login: "लॉगिन",
    logout: "लॉगआउट",
    getStarted: "शुरू करें",
    theme: "थीम बदलें",
  },
  mr: {
    product: "उत्पादन",
    login: "लॉगिन",
    logout: "लॉगआउट",
    getStarted: "सुरू करा",
    theme: "थीम बदला",
  },
  gu: {
    product: "ઉત્પાદન",
    login: "લોગિન",
    logout: "લોગઆઉટ",
    getStarted: "શરૂ કરો",
    theme: "થીમ બદલો",
  },
  zh: {
    product: "产品",
    login: "登录",
    logout: "退出",
    getStarted: "开始",
    theme: "切换主题",
  },
  ja: {
    product: "製品",
    login: "ログイン",
    logout: "ログアウト",
    getStarted: "始める",
    theme: "テーマ切り替え",
  },
  ar: {
    product: "المنتج",
    login: "تسجيل الدخول",
    logout: "تسجيل الخروج",
    getStarted: "ابدأ",
    theme: "تبديل المظهر",
  },
  es: {
    product: "Producto",
    login: "Iniciar sesión",
    logout: "Cerrar sesión",
    getStarted: "Empezar",
    theme: "Cambiar tema",
  },
  fr: {
    product: "Produit",
    login: "Connexion",
    logout: "Déconnexion",
    getStarted: "Commencer",
    theme: "Changer de thème",
  },
};
