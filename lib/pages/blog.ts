import type { Lang } from "@/lib/i18n";

type Call = { title: string; body: string; action: string };

type T = {
  title: string;
  lead: string;
  more: string;
  readNext: string;
  back: string;
  minutes: (n: number) => string;
  /** Read out by screen readers for a table that scrolls sideways. */
  table: string;
  /** End of the index. */
  ask: Call;
  /** End of an article about marketing. */
  leedza: Call;
  /** End of an article about websites. */
  website: Call;
  /** End of an article about social media and local listings. */
  social: Call;
};

const text: Record<Lang, T> = {
  en: {
    title: "Marketing and websites, explained plainly.",
    lead: "Practical guides for small businesses: how to plan, what to spend on and what to check before you launch.",
    more: "More articles",
    readNext: "Read next",
    back: "All articles",
    minutes: (n) => `${n} min read`,
    table: "Table, scrolls sideways",
    ask: {
      title: "Working on something similar?",
      body: "Tell us what you are planning and where you are stuck.",
      action: "Write to us",
    },
    leedza: {
      title: "Want a plan for your own products?",
      body: "Leedza reads your website and writes a 3-month marketing plan for each product or service.",
      action: "See Leedza",
    },
    website: {
      title: "Need a website built?",
      body: "Noxusware also designs and builds websites. See how we work.",
      action: "See website work",
    },
    social: {
      title: "Want help with your pages?",
      body: "Noxusware can plan the month, make the posts and help with replies.",
      action: "See social media help",
    },
  },
  hi: {
    title: "मार्केटिंग और वेबसाइट, आसान भाषा में।",
    lead: "छोटे कारोबारों के लिए काम की गाइड: योजना कैसे बनाएँ, पैसा कहाँ लगाएँ और लॉन्च से पहले क्या जांचें।",
    more: "और लेख",
    readNext: "आगे पढ़ें",
    back: "सभी लेख",
    minutes: (n) => `${n} मिनट का लेख`,
    table: "तालिका, दाएँ-बाएँ स्क्रॉल होती है",
    ask: {
      title: "आप भी ऐसा ही कुछ कर रहे हैं?",
      body: "हमें बताएँ कि आपकी योजना क्या है और आप कहाँ अटके हैं।",
      action: "हमें लिखें",
    },
    leedza: {
      title: "अपने उत्पाद के लिए योजना चाहिए?",
      body: "Leedza आपकी वेबसाइट पढ़कर हर उत्पाद या सेवा के लिए 3 महीने की मार्केटिंग योजना लिखता है।",
      action: "Leedza देखें",
    },
    website: {
      title: "वेबसाइट बनवानी है?",
      body: "Noxusware वेबसाइट डिज़ाइन भी करता है और बनाता भी है। देखें कि हम कैसे काम करते हैं।",
      action: "वेबसाइट का काम देखें",
    },
    social: {
      title: "अपने सोशल पेज में मदद चाहिए?",
      body: "Noxusware महीने की योजना बना सकता है, पोस्ट तैयार कर सकता है और जवाब देने में मदद कर सकता है।",
      action: "सोशल मीडिया सेवा देखें",
    },
  },
  mr: {
    title: "मार्केटिंग आणि वेबसाइट, सोप्या भाषेत.",
    lead: "लहान व्यवसायांसाठी उपयोगी मार्गदर्शक: नियोजन कसे करायचे, पैसे कुठे खर्च करायचे आणि लाँच करण्यापूर्वी काय तपासायचे.",
    more: "आणखी लेख",
    readNext: "पुढे वाचा",
    back: "सर्व लेख",
    minutes: (n) => `${n} मिनिटांचा लेख`,
    table: "तक्ता, आडवा स्क्रोल होतो",
    ask: {
      title: "तुम्हीही असेच काही करत आहात?",
      body: "तुमचे नियोजन काय आहे आणि तुम्ही कुठे अडकला आहात ते आम्हाला सांगा.",
      action: "आम्हाला लिहा",
    },
    leedza: {
      title: "तुमच्या उत्पादनांसाठी योजना हवी आहे?",
      body: "Leedza तुमची वेबसाइट वाचते आणि प्रत्येक उत्पादन किंवा सेवेसाठी 3 महिन्यांची मार्केटिंग योजना लिहिते.",
      action: "Leedza पाहा",
    },
    website: {
      title: "वेबसाइट बनवून हवी आहे?",
      body: "Noxusware वेबसाइट डिझाइन करते आणि तयारही करते. आम्ही कसे काम करतो ते पाहा.",
      action: "वेबसाइटचे काम पाहा",
    },
    social: {
      title: "तुमच्या सोशल पेजसाठी मदत हवी आहे?",
      body: "Noxusware महिन्याचे नियोजन करू शकते, पोस्ट तयार करू शकते आणि उत्तरे देण्यात मदत करू शकते.",
      action: "सोशल मीडिया सेवा पाहा",
    },
  },
  gu: {
    title: "માર્કેટિંગ અને વેબસાઇટ, સરળ ભાષામાં.",
    lead: "નાના વ્યવસાયો માટે ઉપયોગી માર્ગદર્શિકાઓ: આયોજન કેવી રીતે કરવું, પૈસા ક્યાં ખર્ચવા અને લૉન્ચ પહેલાં શું તપાસવું.",
    more: "વધુ લેખો",
    readNext: "આગળ વાંચો",
    back: "બધા લેખો",
    minutes: (n) => `${n} મિનિટનો લેખ`,
    table: "કોષ્ટક, આડું સ્ક્રોલ થાય છે",
    ask: {
      title: "તમે પણ આવું જ કંઈક કરી રહ્યા છો?",
      body: "તમારું આયોજન શું છે અને તમે ક્યાં અટક્યા છો તે અમને જણાવો.",
      action: "અમને લખો",
    },
    leedza: {
      title: "તમારાં ઉત્પાદનો માટે યોજના જોઈએ છે?",
      body: "Leedza તમારી વેબસાઇટ વાંચે છે અને દરેક ઉત્પાદન કે સેવા માટે 3 મહિનાની માર્કેટિંગ યોજના લખે છે.",
      action: "Leedza જુઓ",
    },
    website: {
      title: "વેબસાઇટ બનાવવી છે?",
      body: "Noxusware વેબસાઇટ ડિઝાઇન પણ કરે છે અને બનાવે પણ છે. અમે કેવી રીતે કામ કરીએ છીએ તે જુઓ.",
      action: "વેબસાઇટનું કામ જુઓ",
    },
    social: {
      title: "તમારાં સોશિયલ પેજ માટે મદદ જોઈએ છે?",
      body: "Noxusware મહિનાનું આયોજન કરી શકે, પોસ્ટ બનાવી શકે અને જવાબ આપવામાં મદદ કરી શકે.",
      action: "સોશિયલ મીડિયા સેવા જુઓ",
    },
  },
  zh: {
    title: "把营销和网站讲明白。",
    lead: "写给小企业的实用指南：如何做计划、钱花在哪里、上线前要检查什么。",
    more: "更多文章",
    readNext: "接着读",
    back: "全部文章",
    minutes: (n) => `阅读约 ${n} 分钟`,
    table: "表格，可左右滑动",
    ask: {
      title: "您也在做类似的事吗？",
      body: "告诉我们您的计划，以及卡在了哪里。",
      action: "联系我们",
    },
    leedza: {
      title: "想为自己的产品做一份计划？",
      body: "Leedza 会阅读您的网站，为每个产品或服务写出 3 个月的营销计划。",
      action: "了解 Leedza",
    },
    website: {
      title: "需要做网站？",
      body: "Noxusware 也设计和开发网站。看看我们怎么做。",
      action: "查看网站服务",
    },
    social: {
      title: "需要有人帮忙打理主页？",
      body: "Noxusware 可以规划整月内容、制作帖子，并协助回复。",
      action: "查看社交媒体服务",
    },
  },
  ja: {
    title: "マーケティングとウェブサイトを、わかりやすく。",
    lead: "小さな会社のための実用ガイドです。計画の立て方、お金の使い道、公開前の確認点をまとめています。",
    more: "ほかの記事",
    readNext: "次に読む",
    back: "記事一覧",
    minutes: (n) => `約${n}分で読めます`,
    table: "表、横にスクロールできます",
    ask: {
      title: "似たことに取り組んでいますか？",
      body: "計画の内容と、困っている点をお聞かせください。",
      action: "お問い合わせ",
    },
    leedza: {
      title: "自社の商品にも計画が必要ですか？",
      body: "Leedzaはあなたのサイトを読み取り、商品やサービスごとに3か月のマーケティングプランを作成します。",
      action: "Leedzaを見る",
    },
    website: {
      title: "ウェブサイトを作りたいですか？",
      body: "Noxuswareはウェブサイトのデザインと制作も行っています。進め方をご覧ください。",
      action: "ウェブサイト制作を見る",
    },
    social: {
      title: "SNSの運用でお困りですか？",
      body: "Noxuswareは1か月の計画、投稿の制作、返信のお手伝いができます。",
      action: "SNS運用サービスを見る",
    },
  },
  ar: {
    title: "التسويق والمواقع بشرح واضح.",
    lead: "أدلة عملية للشركات الصغيرة: كيف تخطط، وأين تنفق، وما الذي تراجعه قبل الإطلاق.",
    more: "مقالات أخرى",
    readNext: "اقرأ أيضًا",
    back: "كل المقالات",
    minutes: (n) => `مدة القراءة: ${n} د`,
    table: "جدول يمكن تمريره أفقيًا",
    ask: {
      title: "هل تعمل على شيء مشابه؟",
      body: "أخبرنا بما تخطط له وأين توقفت.",
      action: "راسلنا",
    },
    leedza: {
      title: "هل تريد خطة لمنتجاتك؟",
      body: "يقرأ Leedza موقعك ويكتب خطة تسويق لمدة 3 أشهر لكل منتج أو خدمة.",
      action: "تعرّف على Leedza",
    },
    website: {
      title: "هل تحتاج إلى موقع؟",
      body: "تصمم Noxusware المواقع وتبنيها أيضًا. اطّلع على طريقة عملنا.",
      action: "اطّلع على خدمة المواقع",
    },
    social: {
      title: "هل تحتاج إلى مساعدة في صفحاتك؟",
      body: "يمكن لـ Noxusware التخطيط للشهر وإعداد المنشورات والمساعدة في الردود.",
      action: "اطّلع على خدمة وسائل التواصل",
    },
  },
  es: {
    title: "Marketing y sitios web, explicados con claridad.",
    lead: "Guías prácticas para pequeñas empresas: cómo planificar, en qué gastar y qué revisar antes del lanzamiento.",
    more: "Más artículos",
    readNext: "Sigue leyendo",
    back: "Todos los artículos",
    minutes: (n) => `${n} min de lectura`,
    table: "Tabla, se desplaza hacia los lados",
    ask: {
      title: "¿Trabajas en algo parecido?",
      body: "Cuéntanos qué estás planeando y en qué punto te has atascado.",
      action: "Escríbenos",
    },
    leedza: {
      title: "¿Quieres un plan para tus productos?",
      body: "Leedza lee tu sitio web y escribe un plan de marketing de 3 meses para cada producto o servicio.",
      action: "Ver Leedza",
    },
    website: {
      title: "¿Necesitas un sitio web?",
      body: "Noxusware también diseña y desarrolla sitios web. Mira cómo trabajamos.",
      action: "Ver sitios web",
    },
    social: {
      title: "¿Quieres ayuda con tus redes?",
      body: "Noxusware puede planificar el mes, crear las publicaciones y ayudar con las respuestas.",
      action: "Ver gestión de redes",
    },
  },
  fr: {
    title: "Le marketing et les sites web, expliqués simplement.",
    lead: "Des guides pratiques pour les petites entreprises : comment planifier, où dépenser et que vérifier avant le lancement.",
    more: "Autres articles",
    readNext: "À lire ensuite",
    back: "Tous les articles",
    minutes: (n) => `${n} min de lecture`,
    table: "Tableau, défile horizontalement",
    ask: {
      title: "Vous travaillez sur un sujet proche ?",
      body: "Dites-nous ce que vous préparez et où vous bloquez.",
      action: "Nous écrire",
    },
    leedza: {
      title: "Envie d’un plan pour vos produits ?",
      body: "Leedza lit votre site et rédige un plan marketing de 3 mois pour chaque produit ou service.",
      action: "Voir Leedza",
    },
    website: {
      title: "Besoin d’un site web ?",
      body: "Noxusware conçoit et développe aussi des sites web. Découvrez notre façon de travailler.",
      action: "Voir les sites web",
    },
    social: {
      title: "Besoin d’aide pour vos réseaux ?",
      body: "Noxusware peut planifier le mois, créer les publications et aider à répondre.",
      action: "Voir la gestion des réseaux",
    },
  },
};

export const getBlogText = (lang: Lang) => text[lang];
