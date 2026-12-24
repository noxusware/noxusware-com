import type { Lang } from "@/lib/i18n";

/**
 * Names and links only: the founders want nothing about their jobs here.
 * The black outlines are stand-ins, not the founders. To use real photos, replace the files in `public/team`.
 */
export const founders = [
  {
    name: "Aryan Singh",
    href: "https://www.linkedin.com/in/aryan-singh-9baa73282/",
    outline: { src: "/team/founder-one.webp", width: 1299, height: 1300 },
  },
  {
    name: "Vipul Patil",
    href: "https://www.linkedin.com/in/vipul-r-patil/",
    outline: { src: "/team/founder-two.webp", width: 960, height: 1300 },
  },
];

type TeamText = { title: string; lead: string; founder: string };

const text: Record<Lang, TeamText> = {
  en: { title: "The people behind Noxusware", lead: "Meet our co-founders, and say hello on LinkedIn.", founder: "Co-founder" },
  hi: { title: "Noxusware के पीछे के लोग", lead: "हमारे सह-संस्थापकों से मिलें और LinkedIn पर नमस्ते कहें।", founder: "सह-संस्थापक" },
  mr: { title: "Noxusware मागची माणसे", lead: "आमच्या सह-संस्थापकांना भेटा आणि LinkedIn वर नमस्कार करा.", founder: "सह-संस्थापक" },
  gu: { title: "Noxusware પાછળના લોકો", lead: "અમારા સહ-સ્થાપકોને મળો અને LinkedIn પર નમસ્તે કહો.", founder: "સહ-સ્થાપક" },
  zh: { title: "Noxusware 背后的人", lead: "认识我们的联合创始人，欢迎在 LinkedIn 上打个招呼。", founder: "联合创始人" },
  ja: { title: "Noxusware をつくる人たち", lead: "共同創業者をご紹介します。LinkedIn でお気軽にご連絡ください。", founder: "共同創業者" },
  ar: { title: "الأشخاص وراء Noxusware", lead: "تعرّف على الشركاء المؤسسين وألقِ التحية عليهم عبر LinkedIn.", founder: "شريك مؤسس" },
  es: { title: "Las personas detrás de Noxusware", lead: "Conoce a nuestros cofundadores y salúdalos en LinkedIn.", founder: "Cofundador" },
  fr: { title: "Les personnes derrière Noxusware", lead: "Découvrez nos cofondateurs et dites-leur bonjour sur LinkedIn.", founder: "Cofondateur" },
};

export const getTeamText = (lang: Lang) => text[lang];
