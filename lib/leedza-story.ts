import type { Lang } from "@/lib/i18n";

/** Short lines for the scrolling scenes on the Leedza and home pages. The full copy is in `leedza.ts`. */
export type LeedzaStory = {
  /** The hero headline, split over the two sides of the screen. */
  heroStart: string;
  heroEnd: string;
  startTitle: string;
  startBody: string;
  /** One-word names for `LeedzaCopy.get.items`, in the same order. */
  getNames: string[];
  /** The line that slides past, in the pieces that photos go between. */
  bridge: string[];
  tryTitle: string;
  tryBody: string;
  tryLabel: string;
  tryNote: string;
  assistantTitle: string;
  shareTitle: string;
  shareEnd: string;
  /** Link, PDF, calendar. */
  shareNames: string[];
  open: string;
  keep: string;
  /** Home page. */
  homeList: string;
  homeSee: string;
};

const stories: Record<Lang, LeedzaStory> = {
  en: {
    heroStart: "A marketing plan",
    heroEnd: "for every product you sell",
    startTitle: "Start with your website",
    startBody: "Leedza reads it, finds what you sell and turns each product into a plan.",
    getNames: ["Posts", "Ads", "Budget", "Targets", "Images", "Sharing"],
    bridge: ["One website in.", "Three months", "of marketing", "planned."],
    tryTitle: "Try a budget",
    tryBody: "Pick a product, move the slider and see how a sample plan spreads the money over three months.",
    tryLabel: "Budget for 3 months",
    tryNote: "Sample split. Leedza works out yours from your own budget, price and margin.",
    assistantTitle: "Ask your AI assistant about the plan",
    shareTitle: "Plan it once.",
    shareEnd: "Share it",
    shareNames: ["Link", "PDF", "Calendar"],
    open: "Open Leedza",
    keep: "Keep scrolling to open Leedza",
    homeList: "What we make",
    homeSee: "See Leedza",
  },
  hi: {
    heroStart: "एक मार्केटिंग योजना",
    heroEnd: "आपके हर उत्पाद के लिए",
    startTitle: "अपनी वेबसाइट से शुरू करें",
    startBody: "Leedza उसे पढ़ता है, पता लगाता है कि आप क्या बेचते हैं और हर उत्पाद की योजना बनाता है।",
    getNames: ["पोस्ट", "विज्ञापन", "बजट", "लक्ष्य", "इमेज", "साझा करना"],
    bridge: ["एक वेबसाइट।", "तीन महीने की", "मार्केटिंग", "तैयार।"],
    tryTitle: "बजट आज़माएँ",
    tryBody: "उत्पाद चुनें, स्लाइडर हिलाएँ और देखें कि एक नमूना योजना तीन महीनों में पैसा कैसे बाँटती है।",
    tryLabel: "3 महीने का बजट",
    tryNote: "यह नमूना बँटवारा है। Leedza आपका बँटवारा आपके बजट, कीमत और मार्जिन से निकालता है।",
    assistantTitle: "अपने AI असिस्टेंट से योजना के बारे में पूछें",
    shareTitle: "एक बार योजना बनाएँ।",
    shareEnd: "साझा करें",
    shareNames: ["लिंक", "PDF", "कैलेंडर"],
    open: "Leedza खोलें",
    keep: "Leedza खोलने के लिए स्क्रॉल करते रहें",
    homeList: "हम क्या बनाते हैं",
    homeSee: "Leedza देखें",
  },
  mr: {
    heroStart: "एक मार्केटिंग योजना",
    heroEnd: "तुमच्या प्रत्येक उत्पादनासाठी",
    startTitle: "तुमच्या वेबसाइटपासून सुरुवात करा",
    startBody: "Leedza ती वाचते, तुम्ही काय विकता ते शोधते आणि प्रत्येक उत्पादनाची योजना बनवते.",
    getNames: ["पोस्ट", "जाहिराती", "बजेट", "लक्ष्ये", "इमेज", "शेअरिंग"],
    bridge: ["एक वेबसाइट.", "तीन महिन्यांचे", "मार्केटिंग", "तयार."],
    tryTitle: "बजेट वापरून पाहा",
    tryBody: "उत्पादन निवडा, स्लाइडर हलवा आणि नमुना योजना तीन महिन्यांत पैसे कसे विभागते ते पाहा.",
    tryLabel: "3 महिन्यांचे बजेट",
    tryNote: "ही नमुना विभागणी आहे. Leedza तुमची विभागणी तुमच्या बजेट, किंमत आणि मार्जिनवरून काढते.",
    assistantTitle: "तुमच्या AI असिस्टंटला योजनेबद्दल विचारा",
    shareTitle: "एकदाच योजना करा.",
    shareEnd: "शेअर करा",
    shareNames: ["लिंक", "PDF", "कॅलेंडर"],
    open: "Leedza उघडा",
    keep: "Leedza उघडण्यासाठी स्क्रोल करत रहा",
    homeList: "आम्ही काय बनवतो",
    homeSee: "Leedza पाहा",
  },
  gu: {
    heroStart: "એક માર્કેટિંગ યોજના",
    heroEnd: "તમારા દરેક ઉત્પાદન માટે",
    startTitle: "તમારી વેબસાઇટથી શરૂ કરો",
    startBody: "Leedza તેને વાંચે છે, તમે શું વેચો છો તે શોધે છે અને દરેક ઉત્પાદનની યોજના બનાવે છે.",
    getNames: ["પોસ્ટ", "જાહેરાતો", "બજેટ", "લક્ષ્યો", "ઇમેજ", "શેરિંગ"],
    bridge: ["એક વેબસાઇટ.", "ત્રણ મહિનાનું", "માર્કેટિંગ", "તૈયાર."],
    tryTitle: "બજેટ અજમાવો",
    tryBody: "ઉત્પાદન પસંદ કરો, સ્લાઇડર ખસેડો અને જુઓ કે નમૂના યોજના ત્રણ મહિનામાં પૈસા કેવી રીતે વહેંચે છે.",
    tryLabel: "3 મહિનાનું બજેટ",
    tryNote: "આ નમૂના વહેંચણી છે. Leedza તમારી વહેંચણી તમારા બજેટ, કિંમત અને માર્જિન પરથી કાઢે છે.",
    assistantTitle: "તમારા AI આસિસ્ટન્ટને યોજના વિશે પૂછો",
    shareTitle: "એક વાર યોજના બનાવો.",
    shareEnd: "શેર કરો",
    shareNames: ["લિંક", "PDF", "કૅલેન્ડર"],
    open: "Leedza ખોલો",
    keep: "Leedza ખોલવા માટે સ્ક્રોલ કરતા રહો",
    homeList: "અમે શું બનાવીએ છીએ",
    homeSee: "Leedza જુઓ",
  },
  zh: {
    heroStart: "一份营销计划",
    heroEnd: "给您卖的每件产品",
    startTitle: "从您的网站开始",
    startBody: "Leedza 会阅读网站，找出您卖什么，并为每件产品写一份计划。",
    getNames: ["帖子", "广告", "预算", "目标", "图片", "分享"],
    bridge: ["一个网站，", "三个月的", "营销计划，", "安排好了。"],
    tryTitle: "试试预算",
    tryBody: "选一件产品，拖动滑块，看看示例计划如何把钱分到三个月。",
    tryLabel: "3 个月的预算",
    tryNote: "这是示例分配。Leedza 会根据您的预算、价格和利润率计算您的分配。",
    assistantTitle: "向您的 AI 助手询问计划",
    shareTitle: "计划一次。",
    shareEnd: "分享出去",
    shareNames: ["链接", "PDF", "日历"],
    open: "打开 Leedza",
    keep: "继续滚动，打开 Leedza",
    homeList: "我们做什么",
    homeSee: "了解 Leedza",
  },
  ja: {
    heroStart: "マーケティング プランを",
    heroEnd: "売っている 商品 すべてに",
    startTitle: "まずは ウェブサイトから",
    startBody: "Leedza がサイトを読み、扱っている商品を見つけ、商品ごとにプランを作ります。",
    getNames: ["投稿", "広告", "予算", "目標", "画像", "共有"],
    bridge: ["サイトひとつで、", "3か月分の", "マーケティング", "プラン。"],
    tryTitle: "予算を試す",
    tryBody: "商品を選んでスライダーを動かすと、サンプルプランが3か月にどう配分するかがわかります。",
    tryLabel: "3か月の予算",
    tryNote: "これはサンプルの配分です。実際の配分は、予算、価格、利益率から Leedza が計算します。",
    assistantTitle: "プランのことをAIアシスタントに聞く",
    shareTitle: "プランは一度だけ。",
    shareEnd: "あとは共有",
    shareNames: ["リンク", "PDF", "カレンダー"],
    open: "Leedza を開く",
    keep: "スクロールを続けて Leedza を開く",
    homeList: "私たちが作るもの",
    homeSee: "Leedza を見る",
  },
  ar: {
    heroStart: "خطة تسويق",
    heroEnd: "لكل منتج تبيعه",
    startTitle: "ابدأ من موقعك",
    startBody: "يقرأ Leedza موقعك ويعرف ما تبيعه ويحوّل كل منتج إلى خطة.",
    getNames: ["المنشورات", "الإعلانات", "الميزانية", "الأهداف", "الصور", "المشاركة"],
    bridge: ["موقع واحد.", "ثلاثة أشهر", "من التسويق", "جاهزة."],
    tryTitle: "جرّب ميزانية",
    tryBody: "اختر منتجًا وحرّك المؤشر لترى كيف توزّع خطة نموذجية المال على ثلاثة أشهر.",
    tryLabel: "ميزانية 3 أشهر",
    tryNote: "هذا توزيع نموذجي. يحسب Leedza توزيعك من ميزانيتك وسعرك وهامش ربحك.",
    assistantTitle: "اسأل مساعد الذكاء الاصطناعي عن خطتك",
    shareTitle: "خطّط مرة واحدة.",
    shareEnd: "ثم شارك",
    shareNames: ["رابط", "PDF", "التقويم"],
    open: "افتح Leedza",
    keep: "واصل التمرير لفتح Leedza",
    homeList: "ما الذي نصنعه",
    homeSee: "تعرّف على Leedza",
  },
  es: {
    heroStart: "Un plan de marketing",
    heroEnd: "para cada producto que vendes",
    startTitle: "Empieza por tu web",
    startBody: "Leedza la lee, encuentra lo que vendes y convierte cada producto en un plan.",
    getNames: ["Posts", "Anuncios", "Presupuesto", "Objetivos", "Imágenes", "Compartir"],
    bridge: ["Una sola web.", "Tres meses", "de marketing", "planificados."],
    tryTitle: "Prueba un presupuesto",
    tryBody: "Elige un producto, mueve el control y mira cómo un plan de ejemplo reparte el dinero en tres meses.",
    tryLabel: "Presupuesto para 3 meses",
    tryNote: "Reparto de ejemplo. Leedza calcula el tuyo con tu presupuesto, precio y margen.",
    assistantTitle: "Pregunta por el plan a tu asistente de IA",
    shareTitle: "Planifica una vez.",
    shareEnd: "Compártelo",
    shareNames: ["Enlace", "PDF", "Calendario"],
    open: "Abrir Leedza",
    keep: "Sigue bajando para abrir Leedza",
    homeList: "Lo que hacemos",
    homeSee: "Ver Leedza",
  },
  fr: {
    heroStart: "Un plan marketing",
    heroEnd: "pour chaque produit que vous vendez",
    startTitle: "Partez de votre site",
    startBody: "Leedza le lit, trouve ce que vous vendez et transforme chaque produit en plan.",
    getNames: ["Posts", "Publicités", "Budget", "Objectifs", "Images", "Partage"],
    bridge: ["Un seul site.", "Trois mois", "de marketing", "planifiés."],
    tryTitle: "Essayez un budget",
    tryBody: "Choisissez un produit, déplacez le curseur et voyez comment un exemple de plan répartit l’argent sur trois mois.",
    tryLabel: "Budget pour 3 mois",
    tryNote: "Répartition d’exemple. Leedza calcule la vôtre à partir de votre budget, de votre prix et de votre marge.",
    assistantTitle: "Interrogez votre assistant IA sur le plan",
    shareTitle: "Planifiez une fois.",
    shareEnd: "Partagez",
    shareNames: ["Lien", "PDF", "Calendrier"],
    open: "Ouvrir Leedza",
    keep: "Continuez à défiler pour ouvrir Leedza",
    homeList: "Ce que nous faisons",
    homeSee: "Voir Leedza",
  },
};

export const getLeedzaStory = (lang: Lang) => stories[lang];
