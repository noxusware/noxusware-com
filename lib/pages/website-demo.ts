import type { Lang } from "@/lib/i18n";

/** The words on the example web page. Kept apart from the page copy so the home page can load them alone. */
const demo: Record<Lang, { label: string; title: string; text: string; button: string }> = {
  en: {
    label: "Example page, drawn to show the process.",
    title: "Bags for every day",
    text: "Strong canvas, with room for a laptop.",
    button: "See the bags",
  },
  hi: {
    label: "उदाहरण पेज, प्रक्रिया दिखाने के लिए बनाया गया।",
    title: "हर दिन के बैग",
    text: "मज़बूत कैनवास, लैपटॉप की जगह के साथ।",
    button: "बैग देखें",
  },
  mr: {
    label: "उदाहरण पेज, प्रक्रिया दाखवण्यासाठी बनवलेले.",
    title: "रोजच्या वापराच्या बॅगा",
    text: "मजबूत कॅनव्हास, लॅपटॉपसाठी जागा.",
    button: "बॅगा पाहा",
  },
  gu: {
    label: "ઉદાહરણ પેજ, પ્રક્રિયા બતાવવા માટે બનાવેલું.",
    title: "રોજ માટેની બેગ",
    text: "મજબૂત કૅનવાસ, લેપટોપ માટે જગ્યા સાથે.",
    button: "બેગ જુઓ",
  },
  zh: {
    label: "示例页面，仅用于展示流程。",
    title: "每天都能背的包",
    text: "结实的帆布，放得下笔记本电脑。",
    button: "查看背包",
  },
  ja: {
    label: "流れを説明するために作成したサンプルページです。",
    title: "毎日使えるバッグ",
    text: "丈夫なキャンバス地。ノートパソコンも入ります。",
    button: "バッグを見る",
  },
  ar: {
    label: "صفحة نموذجية أُعدّت لتوضيح مراحل العمل.",
    title: "حقائب لكل يوم",
    text: "قماش متين ومساحة لحاسوب محمول.",
    button: "شاهد الحقائب",
  },
  es: {
    label: "Página de ejemplo, creada para mostrar el proceso.",
    title: "Mochilas para cada día",
    text: "Lona resistente, con espacio para un portátil.",
    button: "Ver mochilas",
  },
  fr: {
    label: "Page d’exemple, créée pour montrer le processus.",
    title: "Des sacs pour tous les jours",
    text: "Toile solide, avec de la place pour un ordinateur portable.",
    button: "Voir les sacs",
  },
};

export const getWebsiteDemo = (lang: Lang) => demo[lang];
