import type { Lang } from "@/lib/i18n";

export type PageKey =
  | "company"
  | "weAre"
  | "homeSub"
  | "about"
  | "whoWeAre"
  | "aboutBody"
  | "aiMarketing"
  | "aiMarketingBody"
  | "websites"
  | "websitesBody"
  | "execution"
  | "executionBody"
  | "contact"
  | "getInTouch"
  | "contactUs";

export const pages: Record<PageKey, Record<Lang, string>> = {
  company: {
    en: "Company", hi: "कंपनी", mr: "कंपनी", gu: "કંપની", zh: "公司", ja: "会社", ar: "الشركة", es: "Compañía", fr: "Entreprise",
  },
  weAre: {
    en: "We are", hi: "हम हैं", mr: "आम्ही आहोत", gu: "અમે છીએ", zh: "我们是", ja: "私たちは", ar: "نحن", es: "Somos", fr: "Nous sommes",
  },
  homeSub: {
    en: "We build AI-powered products and online experiences that help modern businesses research, plan, and grow — from marketing to their full online footprint.",
    hi: "हम AI-संचालित उत्पाद और ऑनलाइन अनुभव बनाते हैं जो आधुनिक व्यवसायों को शोध, योजना और विकास में मदद करते हैं।",
    mr: "आम्ही AI-चालित उत्पाद आणि ऑनलाइन अनुभव तयार करतो जे आधुनिक व्यवसायांना संशोधन, नियोजन आणि वाढीस मदत करतात.",
    gu: "અમે AI-સંચાલિત ઉત્પાદનો અને ઑનલાઇન અનુભવો બનાવીએ છીએ જે આધુનિક વ્યવસાયોને સંશોધન, આયોજન અને વૃદ્ધિમાં મદદ કરે છે.",
    zh: "我们打造 AI 驱动的产品和线上体验，帮助现代企业研究、规划和成长。",
    ja: "私たちは現代のビジネスの調査、計画、成長を支援する AI 駆動の製品とオンライン体験を構築します。",
    ar: "نبني منتجات وتجارب رقمية مدعومة بالذكاء الاصطناعي تساعد الشركات الحديثة على البحث والتخطيط والنمو.",
    es: "Construimos productos y experiencias en línea impulsados por IA que ayudan a los negocios modernos a investigar, planificar y crecer.",
    fr: "Nous créons des produits et des expériences en ligne propulsés par l'IA qui aident les entreprises modernes à rechercher, planifier et croître.",
  },
  about: {
    en: "About", hi: "हमारे बारे में", mr: "आमच्याबद्दल", gu: "અમારા વિશે", zh: "关于", ja: "概要", ar: "حول", es: "Nosotros", fr: "À propos",
  },
  whoWeAre: {
    en: "Who we are", hi: "हम कौन हैं", mr: "आम्ही कोण आहोत", gu: "અમે કોણ છીએ", zh: "我们是谁", ja: "私たちについて", ar: "من نحن", es: "Quiénes somos", fr: "Qui nous sommes",
  },
  aboutBody: {
    en: "We started NoxusWare to give growing businesses the strategy and execution that usually takes a full marketing, design, and engineering team — in one place, without the overhead.",
    hi: "हमने NoxusWare इसलिए शुरू किया ताकि बढ़ते व्यवसायों को वह रणनीति और निष्पादन मिले जिसके लिए आमतौर पर पूरी टीम चाहिए — एक ही जगह पर।",
    mr: "वाढत्या व्यवसायांना सहसा पूर्ण टीम लागणारी रणनीती आणि अंमलबजावणी एकाच ठिकाणी मिळावी म्हणून आम्ही NoxusWare सुरू केले.",
    gu: "વધતા વ્યવસાયોને સામાન્ય રીતે આખી ટીમ જોઈતી વ્યૂહરચના અને અમલ એક જ જગ્યાએ મળે તે માટે અમે NoxusWare શરૂ કર્યું.",
    zh: "我们创立 NoxusWare，让成长型企业在一个地方就能获得通常需要完整团队才能完成的战略与执行。",
    ja: "成長企業が通常フルチームを必要とする戦略と実行を 1 か所で得られるように、私たちは NoxusWare を始めました。",
    ar: "أنشأنا NoxusWare لنمنح الشركات النامية الاستراتيجية والتنفيذ الذي يتطلب عادة فريقًا كاملًا — في مكان واحد.",
    es: "Creamos NoxusWare para dar a las empresas en crecimiento la estrategia y ejecución que normalmente requiere un equipo completo — en un solo lugar.",
    fr: "Nous avons créé NoxusWare pour offrir aux entreprises en croissance la stratégie et l'exécution qui nécessitent normalement une équipe complète — en un seul endroit.",
  },
  aiMarketing: {
    en: "AI marketing", hi: "AI मार्केटिंग", mr: "AI मार्केटिंग", gu: "AI માર્કેટિંગ", zh: "AI 营销", ja: "AI マーケティング", ar: "التسويق بالذكاء الاصطناعي", es: "Marketing con IA", fr: "Marketing IA",
  },
  aiMarketingBody: {
    en: "Research, strategy, budgets, and KPIs generated in one pass.", hi: "शोध, रणनीति, बजट और KPI एक ही बार में।", mr: "संशोधन, रणनीती, बजेट आणि KPI एकाच वेळी.", gu: "સંશોધન, વ્યૂહરચના, બજેટ અને KPI એક જ વારમાં.", zh: "一次生成研究、策略、预算和 KPI。", ja: "調査、戦略、予算、KPI を一度に生成。", ar: "البحث والاستراتيجية والميزانيات ومؤشرات الأداء دفعة واحدة.", es: "Investigación, estrategia, presupuestos y KPIs en una sola pasada.", fr: "Recherche, stratégie, budgets et KPIs générés en une seule fois.",
  },
  websites: {
    en: "Websites", hi: "वेबसाइटें", mr: "वेबसाइट", gu: "વેબસાઇટ્સ", zh: "网站", ja: "ウェブサイト", ar: "المواقع", es: "Sitios web", fr: "Sites web",
  },
  websitesBody: {
    en: "Clean, fast, production-ready sites that carry your brand.", hi: "स्वच्छ, तेज़, उत्पादन-तैयार वेबसाइटें।", mr: "स्वच्छ, जलद, उत्पादन-सज्ज वेबसाइट.", gu: "સ્વચ્છ, ઝડપી, ઉત્પાદન-તૈયાર વેબસાઇટ્સ.", zh: "干净、快速、可上线的品牌网站。", ja: "クリーンで高速、本番対応のサイト。", ar: "مواقع نظيفة وسريعة وجاهزة للإنتاج تحمل علامتك.", es: "Sitios limpios, rápidos y listos para producción.", fr: "Des sites propres, rapides et prêts pour la production.",
  },
  execution: {
    en: "Execution", hi: "निष्पादन", mr: "अंमलबजावणी", gu: "અમલ", zh: "执行", ja: "実行", ar: "التنفيذ", es: "Ejecución", fr: "Exécution",
  },
  executionBody: {
    en: "We stay through launch and keep improving the plan.", hi: "हम लॉन्च तक साथ रहते हैं और योजना सुधारते रहते हैं।", mr: "आम्ही लाँचपर्यंत सोबत राहतो आणि योजना सुधारत राहतो.", gu: "અમે લોન્ચ સુધી સાથે રહીએ છીએ અને યોજના સુધારતા રહીએ છીએ.", zh: "我们从发布到持续优化全程陪伴。", ja: "公開まで寄り添い、計画を改善し続けます。", ar: "نبقى حتى الإطلاق ونواصل تحسين الخطة.", es: "Nos quedamos hasta el lanzamiento y seguimos mejorando el plan.", fr: "Nous restons jusqu'au lancement et améliorons continuellement le plan.",
  },
  contact: {
    en: "Contact", hi: "संपर्क", mr: "संपर्क", gu: "સંપર્ક", zh: "联系", ja: "お問い合わせ", ar: "اتصل", es: "Contacto", fr: "Contact",
  },
  getInTouch: {
    en: "Get in touch", hi: "संपर्क करें", mr: "संपर्क साधा", gu: "સંપર્ક કરો", zh: "联系我们", ja: "お問い合わせ", ar: "تواصل معنا", es: "Ponte en contacto", fr: "Contactez-nous",
  },
  contactUs: {
    en: "Contact us", hi: "संपर्क करें", mr: "आमच्याशी संपर्क करा", gu: "અમારો સંપર્ક કરો", zh: "联系我们", ja: "お問い合わせ", ar: "اتصل بنا", es: "Contáctanos", fr: "Contactez-nous",
  },
};

export function tp(lang: Lang, key: PageKey): string {
  return pages[key][lang] ?? pages[key].en;
}
