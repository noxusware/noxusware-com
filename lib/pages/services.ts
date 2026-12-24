import type { Lang } from "@/lib/i18n";

export type Item = { title: string; body: string };

/** Lines both service pages share. */
type Common = {
  action: string;
  see: string;
  example: string;
  startTitle: string;
  steps: Item[];
  needTitle: string;
};

type Social = {
  title: string;
  lead: string;
  workTitle: string;
  problem: string;
  works: Item[];
  splitTitle: string;
  weTitle: string;
  we: string[];
  you: string[];
  closeTitle: string;
  closeBody: string;
};

type B2b = {
  title: string;
  lead: string;
  problem: string;
  pathTitle: string;
  path: { stage: string; title: string; body: string }[];
  sheetTitle: string;
  sheetBody: string;
  sheet: { label: string; value: string }[];
  needs: string[];
  closeTitle: string;
  closeBody: string;
};

const common: Record<Lang, Common> = {
  en: {
    action: "Tell us what you need",
    see: "See what we can cover",
    example: "Made-up example",
    startTitle: "How it starts",
    steps: [
      { title: "You tell us how it works today", body: "What you use now, who does what, and which part takes the most effort." },
      { title: "We agree what to cover", body: "You choose the parts you want, and we agree what is included before work starts." },
      { title: "We can begin with one part", body: "You try it and tell us what to change. Then we move to the next part." },
    ],
    needTitle: "What we need from you",
  },
  hi: {
    action: "अपनी ज़रूरत बताएँ",
    see: "देखें हम क्या कर सकते हैं",
    example: "काल्पनिक उदाहरण",
    startTitle: "शुरुआत कैसे होती है",
    steps: [
      { title: "आप बताते हैं कि आज काम कैसे होता है", body: "अभी क्या इस्तेमाल करते हैं, कौन क्या करता है और किस हिस्से में सबसे ज़्यादा मेहनत लगती है।" },
      { title: "हम मिलकर काम तय करते हैं", body: "आप अपनी पसंद के हिस्से चुनते हैं। क्या-क्या शामिल है, यह काम शुरू होने से पहले आपके साथ तय होता है।" },
      { title: "हम एक हिस्से से शुरू कर सकते हैं", body: "आप उसे आज़माकर बताते हैं कि क्या बदलना है। फिर हम अगले हिस्से पर जाते हैं।" },
    ],
    needTitle: "हमें आपसे क्या चाहिए",
  },
  mr: {
    action: "तुमची गरज सांगा",
    see: "आम्ही काय करू शकतो ते पाहा",
    example: "काल्पनिक उदाहरण",
    startTitle: "सुरुवात कशी होते",
    steps: [
      { title: "आज काम कसे चालते ते तुम्ही सांगता", body: "सध्या काय वापरता, कोण काय करते आणि कोणत्या भागाला सर्वात जास्त मेहनत लागते." },
      { title: "काय करायचे ते आपण ठरवतो", body: "तुम्हाला हवे ते भाग तुम्ही निवडता. त्यात काय समाविष्ट आहे ते काम सुरू होण्यापूर्वी तुमच्यासोबत ठरते." },
      { title: "आपण एका भागापासून सुरुवात करू शकतो", body: "तुम्ही तो वापरून पाहता आणि काय बदलायचे ते सांगता. मग आम्ही पुढचा भाग घेतो." },
    ],
    needTitle: "आम्हाला तुमच्याकडून काय हवे",
  },
  gu: {
    action: "તમારી જરૂરિયાત જણાવો",
    see: "અમે શું કરી શકીએ તે જુઓ",
    example: "કાલ્પનિક ઉદાહરણ",
    startTitle: "શરૂઆત કેવી રીતે થાય છે",
    steps: [
      { title: "આજે કામ કેવી રીતે ચાલે છે તે તમે જણાવો છો", body: "હાલમાં શું વાપરો છો, કોણ શું કરે છે અને કયા ભાગમાં સૌથી વધુ મહેનત લાગે છે." },
      { title: "શું કરવું તે આપણે નક્કી કરીએ છીએ", body: "તમને જોઈતા ભાગ તમે પસંદ કરો છો. તેમાં શું સામેલ છે તે કામ શરૂ થાય તે પહેલાં તમારી સાથે નક્કી થાય છે." },
      { title: "આપણે એક ભાગથી શરૂ કરી શકીએ", body: "તમે તે અજમાવીને શું બદલવું તે કહો છો. પછી અમે આગળના ભાગ પર જઈએ છીએ." },
    ],
    needTitle: "અમને તમારી પાસેથી શું જોઈએ",
  },
  zh: {
    action: "告诉我们您的需求",
    see: "看看我们能做什么",
    example: "虚构示例",
    startTitle: "如何开始",
    steps: [
      { title: "您介绍目前的做法", body: "现在用什么工具、谁负责什么、哪一部分最费力。" },
      { title: "我们一起确定范围", body: "您选择需要的部分。包含哪些内容，会在开工之前与您商定。" },
      { title: "可以先从一个部分做起", body: "您试用后告诉我们要改什么，然后再做下一部分。" },
    ],
    needTitle: "需要您提供什么",
  },
  ja: {
    action: "ご要望を伝える",
    see: "対応できる内容を見る",
    example: "架空の例",
    startTitle: "始め方",
    steps: [
      { title: "現在のやり方を伺います", body: "今使っているもの、担当者、いちばん手間のかかる部分を教えてください。" },
      { title: "対応する範囲を決めます", body: "必要な部分をお選びください。含まれる内容は、作業を始める前にご相談のうえ決めます。" },
      { title: "ひとつの部分から始められます", body: "実際に試していただき、直したい点を伺ってから、次の部分に進みます。" },
    ],
    needTitle: "ご用意いただくもの",
  },
  ar: {
    action: "أخبرنا بما تحتاجه",
    see: "شاهد ما يمكننا القيام به",
    example: "مثال افتراضي",
    startTitle: "كيف نبدأ",
    steps: [
      { title: "تخبرنا كيف يسير العمل اليوم", body: "ما الذي تستخدمه الآن، ومن يقوم بماذا، وأي جزء يأخذ أكبر جهد." },
      { title: "نتفق على ما سنقوم به", body: "تختار الأجزاء التي تريدها، ونتفق معك على ما يشمله العمل قبل أن يبدأ." },
      { title: "يمكننا أن نبدأ بجزء واحد", body: "تجرّبه وتخبرنا بما يجب تغييره، ثم ننتقل إلى الجزء التالي." },
    ],
    needTitle: "ما نحتاجه منك",
  },
  es: {
    action: "Cuéntanos qué necesitas",
    see: "Ver qué podemos hacer",
    example: "Ejemplo inventado",
    startTitle: "Cómo se empieza",
    steps: [
      { title: "Nos cuentas cómo trabajas hoy", body: "Qué usas ahora, quién hace cada cosa y qué parte da más trabajo." },
      { title: "Acordamos qué incluir", body: "Eliges las partes que quieres. Antes de empezar, acordamos contigo lo que está incluido." },
      { title: "Podemos empezar por una parte", body: "La pruebas y nos dices qué cambiar. Después pasamos a la siguiente." },
    ],
    needTitle: "Qué necesitamos de ti",
  },
  fr: {
    action: "Dites-nous ce qu’il vous faut",
    see: "Voir ce que nous pouvons faire",
    example: "Exemple fictif",
    startTitle: "Comment ça commence",
    steps: [
      { title: "Vous nous expliquez votre fonctionnement actuel", body: "Ce que vous utilisez, qui fait quoi, et la partie qui demande le plus d’efforts." },
      { title: "Nous convenons de ce qui est couvert", body: "Vous choisissez les parties voulues. Nous convenons avec vous de ce qui est inclus avant de commencer." },
      { title: "Nous pouvons commencer par une seule partie", body: "Vous l’essayez et nous dites quoi changer. Ensuite, nous passons à la suivante." },
    ],
    needTitle: "Ce qu’il nous faut de votre part",
  },
};

const social: Record<Lang, Social> = {
  en: {
    title: "Social media management in Pune.",
    lead: "Someone to look after your social pages. We can plan the month, make the posts, schedule them and help with replies. You decide how much of it to hand over.",
    workTitle: "What we can take on",
    problem: "Posting is easy for a week. Then the shop gets busy, the page goes quiet, and questions in the comments wait for days.",
    works: [
      { title: "Plan", body: "A calendar for the month ahead: what to post, on which day, and why. It follows your launches, festivals and slow weeks." },
      { title: "Make and schedule", body: "Pictures, captions and short videos made from your own products and photos, then queued for the agreed days." },
      { title: "Reply", body: "Answers to common comments and messages in words you have agreed. Anything unusual comes to you." },
      { title: "Look back", body: "A monthly review in plain language: what people responded to, what they ignored, and what to change next month." },
    ],
    splitTitle: "Who does what",
    weTitle: "What we can do",
    we: ["Write the plan and the posts", "Show you each post before it goes out", "Keep the calendar and the reply list in order"],
    you: ["Photos and facts about your products", "Access to the pages you want managed", "A yes or a correction on each batch of posts"],
    closeTitle: "Which page has gone quiet?",
    closeBody: "Send us the links to your pages and tell us what you would like posted more often.",
  },
  hi: {
    title: "पुणे में सोशल मीडिया प्रबंधन।",
    lead: "आपके सोशल पेज संभालने वाला कोई। हम महीने की योजना बना सकते हैं, पोस्ट तैयार और शेड्यूल कर सकते हैं और जवाब देने में मदद कर सकते हैं। कितना काम सौंपना है, यह आप तय करते हैं।",
    workTitle: "हम क्या संभाल सकते हैं",
    problem: "एक हफ़्ते तक पोस्ट करना आसान है। फिर दुकान में काम बढ़ता है, पेज शांत हो जाता है और कमेंट में पूछे गए सवाल कई दिन पड़े रहते हैं।",
    works: [
      { title: "योजना", body: "आने वाले महीने का कैलेंडर: क्या पोस्ट करना है, किस दिन और क्यों। यह आपके लॉन्च, त्योहारों और धीमे हफ़्तों के हिसाब से बनता है।" },
      { title: "बनाना और शेड्यूल करना", body: "आपके अपने उत्पादों और फ़ोटो से तस्वीरें, कैप्शन और छोटे वीडियो, जो तय दिनों के लिए लगा दिए जाते हैं।" },
      { title: "जवाब", body: "आम कमेंट और संदेशों के जवाब, आपके तय किए शब्दों में। कुछ अलग हो तो बात आप तक आती है।" },
      { title: "महीने की समीक्षा", body: "आसान भाषा में: लोगों ने किस पर प्रतिक्रिया दी, किसे छोड़ दिया और अगले महीने क्या बदलना है।" },
    ],
    splitTitle: "कौन क्या करता है",
    weTitle: "हम क्या कर सकते हैं",
    we: ["योजना और पोस्ट लिखना", "हर पोस्ट जाने से पहले आपको दिखाना", "कैलेंडर और जवाबों की सूची व्यवस्थित रखना"],
    you: ["आपके उत्पादों की फ़ोटो और सही जानकारी", "जिन पेजों को संभालना है उनका एक्सेस", "पोस्ट के हर बैच पर आपकी हाँ या सुधार"],
    closeTitle: "कौन सा पेज शांत पड़ा है?",
    closeBody: "अपने पेजों के लिंक भेजें और बताएँ कि किस बारे में ज़्यादा पोस्ट चाहिए।",
  },
  mr: {
    title: "पुण्यात सोशल मीडिया व्यवस्थापन.",
    lead: "तुमची सोशल पेज सांभाळणारे कोणीतरी. आम्ही महिन्याचे नियोजन करू शकतो, पोस्ट तयार करून शेड्यूल करू शकतो आणि उत्तरे देण्यात मदत करू शकतो. किती काम सोपवायचे ते तुम्ही ठरवता.",
    workTitle: "आम्ही काय सांभाळू शकतो",
    problem: "एक आठवडा पोस्ट करणे सोपे असते. मग दुकानात गर्दी वाढते, पेज शांत होते आणि कमेंटमधले प्रश्न अनेक दिवस तसेच राहतात.",
    works: [
      { title: "नियोजन", body: "पुढच्या महिन्याचे कॅलेंडर: काय पोस्ट करायचे, कोणत्या दिवशी आणि का. ते तुमचे लाँच, सण आणि मंद आठवडे यांनुसार असते." },
      { title: "तयार करणे आणि शेड्यूल करणे", body: "तुमच्याच उत्पादनांवरून आणि फोटोंवरून चित्रे, कॅप्शन आणि छोटे व्हिडिओ, ठरलेल्या दिवसांसाठी लावून ठेवलेले." },
      { title: "उत्तरे", body: "नेहमीच्या कमेंट आणि संदेशांना तुम्ही मान्य केलेल्या शब्दांत उत्तरे. काही वेगळे असेल तर ते तुमच्याकडे येते." },
      { title: "महिन्याचा आढावा", body: "सोप्या भाषेत: लोकांनी कशाला प्रतिसाद दिला, कशाकडे दुर्लक्ष केले आणि पुढच्या महिन्यात काय बदलायचे." },
    ],
    splitTitle: "कोण काय करते",
    weTitle: "आम्ही काय करू शकतो",
    we: ["नियोजन आणि पोस्ट लिहिणे", "प्रत्येक पोस्ट जाण्यापूर्वी तुम्हाला दाखवणे", "कॅलेंडर आणि उत्तरांची यादी व्यवस्थित ठेवणे"],
    you: ["तुमच्या उत्पादनांचे फोटो आणि अचूक माहिती", "सांभाळायच्या पेजचा अ‍ॅक्सेस", "पोस्टच्या प्रत्येक संचाला तुमचा होकार किंवा दुरुस्ती"],
    closeTitle: "कोणते पेज शांत झाले आहे?",
    closeBody: "तुमच्या पेजच्या लिंक पाठवा आणि कशाबद्दल जास्त पोस्ट हव्यात ते सांगा.",
  },
  gu: {
    title: "પુણેમાં સોશિયલ મીડિયા વ્યવસ્થાપન.",
    lead: "તમારાં સોશિયલ પેજ સંભાળનાર કોઈ. અમે મહિનાનું આયોજન કરી શકીએ, પોસ્ટ બનાવી અને શેડ્યૂલ કરી શકીએ અને જવાબ આપવામાં મદદ કરી શકીએ. કેટલું કામ સોંપવું તે તમે નક્કી કરો છો.",
    workTitle: "અમે શું સંભાળી શકીએ",
    problem: "એક અઠવાડિયું પોસ્ટ કરવું સહેલું છે. પછી દુકાનમાં કામ વધે છે, પેજ શાંત થઈ જાય છે અને કમેન્ટમાં પુછાયેલા પ્રશ્નો દિવસો સુધી પડી રહે છે.",
    works: [
      { title: "આયોજન", body: "આવતા મહિનાનું કૅલેન્ડર: શું પોસ્ટ કરવું, કયા દિવસે અને શા માટે. તે તમારા લૉન્ચ, તહેવારો અને ધીમાં અઠવાડિયાં પ્રમાણે બને છે." },
      { title: "બનાવવું અને શેડ્યૂલ કરવું", body: "તમારાં જ ઉત્પાદનો અને ફોટામાંથી ચિત્રો, કૅપ્શન અને ટૂંકા વીડિયો, નક્કી કરેલા દિવસો માટે ગોઠવેલા." },
      { title: "જવાબ", body: "સામાન્ય કમેન્ટ અને સંદેશાના જવાબ, તમે મંજૂર કરેલા શબ્દોમાં. કંઈ અલગ હોય તો તે તમારી પાસે આવે છે." },
      { title: "મહિનાની સમીક્ષા", body: "સરળ ભાષામાં: લોકોએ શેને પ્રતિભાવ આપ્યો, શું અવગણ્યું અને આવતા મહિને શું બદલવું." },
    ],
    splitTitle: "કોણ શું કરે છે",
    weTitle: "અમે શું કરી શકીએ",
    we: ["આયોજન અને પોસ્ટ લખવી", "દરેક પોસ્ટ જતાં પહેલાં તમને બતાવવી", "કૅલેન્ડર અને જવાબોની યાદી વ્યવસ્થિત રાખવી"],
    you: ["તમારાં ઉત્પાદનોના ફોટા અને સાચી માહિતી", "જે પેજ સંભાળવાનાં છે તેનો ઍક્સેસ", "પોસ્ટના દરેક સમૂહ પર તમારી હા અથવા સુધારો"],
    closeTitle: "કયું પેજ શાંત પડી ગયું છે?",
    closeBody: "તમારાં પેજની લિંક મોકલો અને શેના વિશે વધુ પોસ્ટ જોઈએ છે તે જણાવો.",
  },
  zh: {
    title: "浦那的社交媒体管理服务。",
    lead: "让您的社交主页有人打理。我们可以规划整月内容、制作并排期发布帖子，也可以协助回复。交给我们多少，由您决定。",
    workTitle: "我们可以承担的工作",
    problem: "坚持发一周并不难。之后店里一忙，主页就安静了，评论里的提问一等就是好几天。",
    works: [
      { title: "规划", body: "下个月的内容日历：发什么、哪天发、为什么发，配合您的新品、节日和淡季安排。" },
      { title: "制作与排期", body: "用您自己的产品和照片制作图片、文案和短视频，并排到约定的日期。" },
      { title: "回复", body: "用您认可的说法回复常见评论和私信，特殊情况转交给您。" },
      { title: "回顾", body: "每月用通俗的语言总结：大家对什么有反应、忽略了什么、下个月要改什么。" },
    ],
    splitTitle: "如何分工",
    weTitle: "我们可以做的",
    we: ["撰写计划和帖子", "每条帖子发布前先给您看", "维护内容日历和回复清单"],
    you: ["产品照片和准确的产品信息", "需要管理的主页的访问权限", "对每批帖子给出同意或修改意见"],
    closeTitle: "哪个主页已经安静下来了？",
    closeBody: "把主页链接发给我们，并告诉我们您希望多发哪些内容。",
  },
  ja: {
    title: "プネーのSNS運用。",
    lead: "SNSのページを、まかせられる相手。1か月の計画、投稿の制作と予約、返信のお手伝いができます。どこまでまかせるかはお選びください。",
    workTitle: "お引き受けできること",
    problem: "1週間だけなら投稿は続きます。やがてお店が忙しくなり、ページは静かになり、コメントの質問は何日も待つことになります。",
    works: [
      { title: "計画", body: "翌月のカレンダーを作ります。何を、どの日に、なぜ投稿するのか。新商品、祝祭日、落ち着いた時期に合わせます。" },
      { title: "制作と予約", body: "お店の商品と写真をもとに、画像、文章、短い動画を作り、決めた日に予約します。" },
      { title: "返信", body: "よくあるコメントやメッセージに、事前に決めた言葉で答えます。いつもと違う内容はお店にお渡しします。" },
      { title: "振り返り", body: "反応があったもの、なかったもの、翌月に変えることを、毎月わかりやすい言葉でまとめます。" },
    ],
    splitTitle: "役割の分け方",
    weTitle: "私たちにできること",
    we: ["計画と投稿文を書く", "公開前に投稿を一つずつお見せする", "カレンダーと返信リストを整理する"],
    you: ["商品の写真と正確な情報", "運用するページへのアクセス権", "投稿のまとまりごとの承認または修正"],
    closeTitle: "静かになったページはどれですか？",
    closeBody: "ページのリンクと、もっと投稿したい内容を教えてください。",
  },
  ar: {
    title: "إدارة وسائل التواصل في بونه.",
    lead: "من يعتني بصفحاتك على وسائل التواصل. يمكننا التخطيط للشهر وإعداد المنشورات وجدولتها والمساعدة في الردود. وأنت تقرر مقدار ما تسلّمه لنا.",
    workTitle: "ما يمكننا توليه",
    problem: "النشر سهل لأسبوع واحد. ثم يزداد العمل في المتجر، وتهدأ الصفحة، وتنتظر أسئلة التعليقات أيامًا.",
    works: [
      { title: "التخطيط", body: "تقويم للشهر المقبل: ماذا ننشر، وفي أي يوم، ولماذا، بما يتوافق مع إطلاق منتجاتك والمناسبات والأسابيع الهادئة." },
      { title: "الإعداد والجدولة", body: "صور ونصوص ومقاطع قصيرة من منتجاتك وصورك، ثم جدولتها في الأيام المتفق عليها." },
      { title: "الردود", body: "الرد على التعليقات والرسائل المتكررة بصياغة وافقت عليها، أما غير المعتاد فيصل إليك." },
      { title: "المراجعة", body: "مراجعة شهرية بلغة واضحة: ما الذي تفاعل معه الناس، وما الذي تجاهلوه، وما الذي نغيّره في الشهر التالي." },
    ],
    splitTitle: "من يقوم بماذا",
    weTitle: "ما يمكننا فعله",
    we: ["كتابة الخطة والمنشورات", "عرض كل منشور عليك قبل نشره", "تنظيم التقويم وقائمة الردود"],
    you: ["صور منتجاتك ومعلومات صحيحة عنها", "صلاحية الدخول إلى الصفحات المطلوب إدارتها", "موافقتك أو تصحيحك لكل مجموعة منشورات"],
    closeTitle: "أي صفحة هدأت؟",
    closeBody: "أرسل لنا روابط صفحاتك وأخبرنا بما تود النشر عنه أكثر.",
  },
  es: {
    title: "Gestión de redes sociales en Pune.",
    lead: "Alguien que cuide tus redes sociales. Podemos planificar el mes, crear las publicaciones, programarlas y ayudar con las respuestas. Tú decides cuánto nos dejas.",
    workTitle: "De qué podemos encargarnos",
    problem: "Publicar es fácil durante una semana. Luego la tienda se llena, la página se queda callada y las preguntas de los comentarios esperan días.",
    works: [
      { title: "Planificar", body: "Un calendario para el mes siguiente: qué publicar, qué día y por qué. Sigue tus lanzamientos, las fiestas y las semanas flojas." },
      { title: "Crear y programar", body: "Imágenes, textos y vídeos cortos hechos con tus productos y fotos, programados para los días acordados." },
      { title: "Responder", body: "Respuestas a comentarios y mensajes habituales con palabras que has aprobado. Lo que se salga de lo normal te llega a ti." },
      { title: "Repasar", body: "Una revisión mensual en lenguaje claro: a qué respondió la gente, qué pasó por alto y qué cambiar el mes siguiente." },
    ],
    splitTitle: "Quién hace qué",
    weTitle: "Lo que podemos hacer",
    we: ["Escribir el plan y las publicaciones", "Enseñarte cada publicación antes de que salga", "Mantener en orden el calendario y la lista de respuestas"],
    you: ["Fotos y datos de tus productos", "Acceso a las páginas que quieres que gestionemos", "Un sí o una corrección para cada grupo de publicaciones"],
    closeTitle: "¿Qué página se ha quedado callada?",
    closeBody: "Envíanos los enlaces de tus páginas y dinos sobre qué te gustaría publicar más.",
  },
  fr: {
    title: "Gestion des réseaux sociaux à Pune.",
    lead: "Quelqu’un pour s’occuper de vos réseaux sociaux. Nous pouvons planifier le mois, créer les publications, les programmer et aider à répondre. Vous décidez de ce que vous nous confiez.",
    workTitle: "Ce que nous pouvons prendre en charge",
    problem: "Publier est facile pendant une semaine. Puis la boutique se remplit, la page se tait et les questions en commentaire attendent des jours.",
    works: [
      { title: "Planifier", body: "Un calendrier pour le mois à venir : quoi publier, quel jour et pourquoi. Il suit vos lancements, les fêtes et les semaines calmes." },
      { title: "Créer et programmer", body: "Images, textes et courtes vidéos faits à partir de vos produits et photos, puis programmés aux jours convenus." },
      { title: "Répondre", body: "Des réponses aux commentaires et messages courants, avec des mots que vous avez validés. Le reste vous est transmis." },
      { title: "Faire le point", body: "Un bilan mensuel en langage clair : ce qui a fait réagir, ce qui est passé inaperçu et ce qu’il faut changer le mois suivant." },
    ],
    splitTitle: "Qui fait quoi",
    weTitle: "Ce que nous pouvons faire",
    we: ["Écrire le plan et les publications", "Vous montrer chaque publication avant sa sortie", "Tenir à jour le calendrier et la liste des réponses"],
    you: ["Des photos et des informations exactes sur vos produits", "L’accès aux pages à gérer", "Un oui ou une correction pour chaque série de publications"],
    closeTitle: "Quelle page est devenue silencieuse ?",
    closeBody: "Envoyez-nous les liens de vos pages et dites-nous ce que vous aimeriez publier plus souvent.",
  },
};

const b2b: Record<Lang, B2b> = {
  en: {
    title: "B2B online services in Pune.",
    lead: "Easy to find, check and contact. We can set up the company site, catalogue, directory profiles and email follow-up that business buyers look for before they call.",
    problem: "A buyer often looks you up before writing to you. If the site is old, the catalogue is a PDF from years ago and the directory lists a former number, they may move on, and you would never know they were there.",
    pathTitle: "What we can set up at each step a buyer takes",
    path: [
      { stage: "They search", title: "Business directories", body: "Profiles with the same name, address, products and contact details everywhere." },
      { stage: "They check", title: "Company site", body: "What you make or supply, who you supply it to, and where you are. Readable on a phone." },
      { stage: "They compare", title: "Catalogue and inquiry forms", body: "Products with sizes, materials and minimum quantities, each with its own inquiry form." },
      { stage: "They wait", title: "Email follow-up", body: "A confirmation when an inquiry arrives, and a reminder to your team if nobody has answered." },
    ],
    sheetTitle: "An inquiry you can answer the first time.",
    sheetBody: "The form asks for what your sales team needs to quote, so the first email does not have to be a list of questions. You choose the fields.",
    sheet: [
      { label: "Product", value: "Canvas bag, 40 × 35 cm" },
      { label: "Quantity", value: "500 pieces" },
      { label: "Deliver to", value: "Nashik" },
      { label: "Question", value: "Can you print our logo in two colours?" },
    ],
    needs: ["A list of your products or services, in any format", "Photos, drawings or data sheets you already have", "The questions buyers ask you most", "Who should receive inquiries"],
    closeTitle: "What do buyers ask you for?",
    closeBody: "Tell us what your company supplies and where inquiries come from today.",
  },
  hi: {
    title: "पुणे में B2B ऑनलाइन सेवाएँ।",
    lead: "ढूँढना, परखना और संपर्क करना आसान। हम कंपनी की साइट, कैटलॉग, डायरेक्टरी प्रोफ़ाइल और ईमेल फ़ॉलो-अप सेट कर सकते हैं, यानी वह सब जो व्यापारिक ख़रीदार फ़ोन करने से पहले देखते हैं।",
    problem: "ख़रीदार अक्सर लिखने से पहले आपको ऑनलाइन देखता है। अगर साइट पुरानी है, कैटलॉग बरसों पुराना PDF है और डायरेक्टरी में पुराना नंबर है, तो वह आगे बढ़ सकता है और आपको पता भी नहीं चलेगा कि वह आया था।",
    pathTitle: "ख़रीदार के हर कदम पर हम क्या सेट कर सकते हैं",
    path: [
      { stage: "वे खोजते हैं", title: "बिज़नेस डायरेक्टरी", body: "ऐसी प्रोफ़ाइल जिनमें नाम, पता, उत्पाद और संपर्क हर जगह एक जैसे हों।" },
      { stage: "वे परखते हैं", title: "कंपनी की साइट", body: "आप क्या बनाते या सप्लाई करते हैं, किसे करते हैं और कहाँ हैं। फ़ोन पर भी पढ़ने लायक।" },
      { stage: "वे तुलना करते हैं", title: "कैटलॉग और पूछताछ फ़ॉर्म", body: "साइज़, सामग्री और न्यूनतम मात्रा के साथ उत्पाद, हर एक का अपना पूछताछ फ़ॉर्म।" },
      { stage: "वे इंतज़ार करते हैं", title: "ईमेल फ़ॉलो-अप", body: "पूछताछ आने पर पुष्टि, और किसी ने जवाब न दिया हो तो आपकी टीम को याद दिलाना।" },
    ],
    sheetTitle: "ऐसी पूछताछ जिसका जवाब पहली बार में दिया जा सके।",
    sheetBody: "फ़ॉर्म वही पूछता है जो आपकी सेल्स टीम को कोटेशन के लिए चाहिए, ताकि पहला ईमेल सवालों की सूची न बने। कौन से खाने हों, यह आप चुनते हैं।",
    sheet: [
      { label: "उत्पाद", value: "कैनवस बैग, 40 × 35 सेमी" },
      { label: "मात्रा", value: "500 पीस" },
      { label: "डिलीवरी", value: "नासिक" },
      { label: "सवाल", value: "क्या आप हमारा लोगो दो रंगों में छाप सकते हैं?" },
    ],
    needs: ["आपके उत्पादों या सेवाओं की सूची, किसी भी रूप में", "आपके पास मौजूद फ़ोटो, ड्रॉइंग या डेटा शीट", "ख़रीदार सबसे ज़्यादा जो सवाल पूछते हैं", "पूछताछ किसके पास पहुँचनी चाहिए"],
    closeTitle: "ख़रीदार आपसे क्या माँगते हैं?",
    closeBody: "बताएँ कि आपकी कंपनी क्या सप्लाई करती है और आज पूछताछ कहाँ से आती है।",
  },
  mr: {
    title: "पुण्यात B2B ऑनलाइन सेवा.",
    lead: "शोधायला, तपासायला आणि संपर्क करायला सोपे. कंपनीची साइट, कॅटलॉग, डिरेक्टरी प्रोफाइल आणि ईमेल फॉलो-अप आम्ही सेट करू शकतो, म्हणजे व्यावसायिक खरेदीदार फोन करण्यापूर्वी जे पाहतात ते सर्व.",
    problem: "खरेदीदार अनेकदा लिहिण्यापूर्वी तुम्हाला ऑनलाइन शोधतो. साइट जुनी असेल, कॅटलॉग अनेक वर्षांपूर्वीची PDF असेल आणि डिरेक्टरीत जुना नंबर असेल, तर तो पुढे जाऊ शकतो आणि तो येऊन गेला हे तुम्हाला कळणारही नाही.",
    pathTitle: "खरेदीदाराच्या प्रत्येक पावलावर आम्ही काय सेट करू शकतो",
    path: [
      { stage: "ते शोधतात", title: "बिझनेस डिरेक्टरी", body: "नाव, पत्ता, उत्पादने आणि संपर्क सगळीकडे सारखे असलेली प्रोफाइल." },
      { stage: "ते तपासतात", title: "कंपनीची साइट", body: "तुम्ही काय बनवता किंवा पुरवता, कोणाला पुरवता आणि कुठे आहात. फोनवरही वाचता येईल अशी." },
      { stage: "ते तुलना करतात", title: "कॅटलॉग आणि चौकशी फॉर्म", body: "आकार, साहित्य आणि किमान प्रमाणासह उत्पादने, प्रत्येकासाठी स्वतंत्र चौकशी फॉर्म." },
      { stage: "ते वाट पाहतात", title: "ईमेल फॉलो-अप", body: "चौकशी आल्यावर पोहोच, आणि कोणी उत्तर दिले नसेल तर तुमच्या टीमला आठवण." },
    ],
    sheetTitle: "पहिल्याच वेळी उत्तर देता येईल अशी चौकशी.",
    sheetBody: "तुमच्या सेल्स टीमला कोटेशनसाठी जे लागते तेच फॉर्म विचारतो, म्हणजे पहिला ईमेल प्रश्नांची यादी होत नाही. कोणते रकाने हवेत ते तुम्ही निवडता.",
    sheet: [
      { label: "उत्पादन", value: "कॅनव्हास बॅग, 40 × 35 सेमी" },
      { label: "प्रमाण", value: "500 नग" },
      { label: "डिलिव्हरी", value: "नाशिक" },
      { label: "प्रश्न", value: "आमचा लोगो दोन रंगांत छापता येईल का?" },
    ],
    needs: ["तुमच्या उत्पादनांची किंवा सेवांची यादी, कोणत्याही स्वरूपात", "तुमच्याकडे असलेले फोटो, ड्रॉइंग किंवा डेटा शीट", "खरेदीदार सर्वात जास्त विचारतात ते प्रश्न", "चौकशी कोणाकडे जायला हवी"],
    closeTitle: "खरेदीदार तुमच्याकडे काय मागतात?",
    closeBody: "तुमची कंपनी काय पुरवते आणि आज चौकशी कुठून येते ते सांगा.",
  },
  gu: {
    title: "પુણેમાં B2B ઑનલાઇન સેવાઓ.",
    lead: "શોધવામાં, ચકાસવામાં અને સંપર્ક કરવામાં સરળ. કંપનીની સાઇટ, કૅટલોગ, ડિરેક્ટરી પ્રોફાઇલ અને ઇમેઇલ ફોલો-અપ અમે ગોઠવી શકીએ છીએ, એટલે કે વ્યવસાયિક ખરીદદારો ફોન કરતાં પહેલાં જે જુએ છે તે બધું.",
    problem: "ખરીદદાર ઘણી વાર લખતાં પહેલાં તમને ઑનલાઇન જુએ છે. સાઇટ જૂની હોય, કૅટલોગ વર્ષો જૂની PDF હોય અને ડિરેક્ટરીમાં જૂનો નંબર હોય, તો તે આગળ વધી શકે છે અને તે આવ્યો હતો તેની તમને ખબર પણ નહીં પડે.",
    pathTitle: "ખરીદદારના દરેક પગલે અમે શું ગોઠવી શકીએ",
    path: [
      { stage: "તેઓ શોધે છે", title: "બિઝનેસ ડિરેક્ટરી", body: "એવી પ્રોફાઇલ જેમાં નામ, સરનામું, ઉત્પાદનો અને સંપર્ક બધે એકસરખાં હોય." },
      { stage: "તેઓ ચકાસે છે", title: "કંપનીની સાઇટ", body: "તમે શું બનાવો કે પૂરું પાડો છો, કોને પૂરું પાડો છો અને ક્યાં છો. ફોન પર પણ વાંચી શકાય તેવી." },
      { stage: "તેઓ સરખાવે છે", title: "કૅટલોગ અને પૂછપરછ ફોર્મ", body: "માપ, સામગ્રી અને ઓછામાં ઓછા જથ્થા સાથે ઉત્પાદનો, દરેકનું પોતાનું પૂછપરછ ફોર્મ." },
      { stage: "તેઓ રાહ જુએ છે", title: "ઇમેઇલ ફોલો-અપ", body: "પૂછપરછ આવે ત્યારે પુષ્ટિ, અને કોઈએ જવાબ ન આપ્યો હોય તો તમારી ટીમને યાદ અપાવવું." },
    ],
    sheetTitle: "પહેલી જ વારમાં જવાબ આપી શકાય તેવી પૂછપરછ.",
    sheetBody: "તમારી સેલ્સ ટીમને ભાવ આપવા જે જોઈએ તે જ ફોર્મ પૂછે છે, જેથી પહેલો ઇમેઇલ પ્રશ્નોની યાદી ન બને. કયાં ખાનાં રાખવાં તે તમે પસંદ કરો છો.",
    sheet: [
      { label: "ઉત્પાદન", value: "કૅનવાસ બૅગ, 40 × 35 સેમી" },
      { label: "જથ્થો", value: "500 નંગ" },
      { label: "ડિલિવરી", value: "નાસિક" },
      { label: "પ્રશ્ન", value: "અમારો લોગો બે રંગમાં છાપી શકાય?" },
    ],
    needs: ["તમારાં ઉત્પાદનો કે સેવાઓની યાદી, કોઈ પણ સ્વરૂપમાં", "તમારી પાસે હોય તે ફોટા, ડ્રૉઇંગ કે ડેટા શીટ", "ખરીદદારો સૌથી વધુ પૂછે છે તે પ્રશ્નો", "પૂછપરછ કોને મળવી જોઈએ"],
    closeTitle: "ખરીદદારો તમારી પાસે શું માગે છે?",
    closeBody: "તમારી કંપની શું પૂરું પાડે છે અને આજે પૂછપરછ ક્યાંથી આવે છે તે જણાવો.",
  },
  zh: {
    title: "浦那的 B2B 在线服务。",
    lead: "让买家找得到、查得清、联系得上。我们可以搭建企业网站、产品目录、商业名录资料和邮件跟进，也就是采购方打电话之前会看的内容。",
    problem: "采购方在联系您之前，往往会先上网查一查。如果网站陈旧、目录是多年前的 PDF、名录上还是旧号码，对方可能就去找别家了，而您根本不知道有人来过。",
    pathTitle: "买家走的每一步，我们可以搭建什么",
    path: [
      { stage: "他们搜索", title: "商业名录", body: "各处资料中的名称、地址、产品和联系方式保持一致。" },
      { stage: "他们核实", title: "企业网站", body: "说明您生产或供应什么、供应给谁、在哪里，手机上也能轻松阅读。" },
      { stage: "他们比较", title: "产品目录与询价表单", body: "列出产品的尺寸、材质和起订量，每个产品都有自己的询价表单。" },
      { stage: "他们等待", title: "邮件跟进", body: "收到询价时发出确认，若无人回复则提醒您的团队。" },
    ],
    sheetTitle: "第一次就能答复的询价。",
    sheetBody: "表单直接询问销售报价所需的信息，第一封邮件就不必列出一串问题。填写哪些项目由您决定。",
    sheet: [
      { label: "产品", value: "帆布袋，40 × 35 厘米" },
      { label: "数量", value: "500 件" },
      { label: "送货地", value: "纳西克" },
      { label: "问题", value: "能用两种颜色印我们的标志吗？" },
    ],
    needs: ["产品或服务清单，格式不限", "现有的照片、图纸或数据表", "买家最常问的问题", "由谁接收询价"],
    closeTitle: "买家通常向您要什么？",
    closeBody: "请告诉我们贵公司供应什么，以及目前询价从哪里来。",
  },
  ja: {
    title: "プネーのB2Bオンラインサービス。",
    lead: "見つけやすく、確かめやすく、連絡しやすく。会社サイト、カタログ、企業ディレクトリの掲載情報、メールでのフォローなど、法人の買い手が電話の前に見るものをご用意できます。",
    problem: "買い手は連絡する前に、まずネットで調べることがよくあります。サイトが古く、カタログは何年も前のPDFで、掲載されている番号も昔のまま。それでは別の会社に移ってしまうかもしれず、来ていたことにも気づけません。",
    pathTitle: "買い手の動きに合わせて、ご用意できること",
    path: [
      { stage: "探す", title: "企業ディレクトリ", body: "社名、住所、製品、連絡先をどこでも同じ内容にそろえます。" },
      { stage: "確かめる", title: "会社サイト", body: "何を作り、誰に納め、どこにあるのか。スマートフォンでも読めるサイトにします。" },
      { stage: "比べる", title: "カタログと問い合わせフォーム", body: "寸法、素材、最小数量を載せ、製品ごとに問い合わせフォームを付けます。" },
      { stage: "待つ", title: "メールでのフォロー", body: "問い合わせが届いたら確認メールを送り、返信がまだなら社内に知らせます。" },
    ],
    sheetTitle: "一度で答えられる問い合わせに。",
    sheetBody: "見積もりに必要なことをフォームで伺うので、最初のメールが質問の一覧になりません。項目はお選びいただけます。",
    sheet: [
      { label: "製品", value: "キャンバスバッグ 40 × 35 cm" },
      { label: "数量", value: "500点" },
      { label: "納品先", value: "ナーシク" },
      { label: "質問", value: "ロゴを2色で印刷できますか？" },
    ],
    needs: ["製品またはサービスの一覧（形式は問いません）", "お手持ちの写真、図面、データシート", "買い手からよく受ける質問", "問い合わせを受け取る担当者"],
    closeTitle: "買い手から何を求められますか？",
    closeBody: "御社が扱うものと、今の問い合わせの入り口を教えてください。",
  },
  ar: {
    title: "خدمات B2B عبر الإنترنت في بونه.",
    lead: "سهل العثور عليك والتحقق منك والتواصل معك. يمكننا إعداد موقع الشركة والكتالوج وملفات أدلة الأعمال والمتابعة بالبريد، أي ما يبحث عنه المشترون من الشركات قبل الاتصال.",
    problem: "كثيرًا ما يبحث المشتري عنك قبل أن يراسلك. فإن كان الموقع قديمًا، والكتالوج ملف PDF من سنوات مضت، والدليل يعرض رقمًا سابقًا، فقد ينتقل إلى غيرك دون أن تعلم أنه مرّ بك.",
    pathTitle: "ما يمكننا إعداده عند كل خطوة يخطوها المشتري",
    path: [
      { stage: "يبحث", title: "أدلة الأعمال", body: "ملفات تحمل الاسم والعنوان والمنتجات وبيانات التواصل نفسها في كل مكان." },
      { stage: "يتحقق", title: "موقع الشركة", body: "ماذا تصنع أو تورّد، ولمن، وأين أنت. وتسهل قراءته على الهاتف." },
      { stage: "يقارن", title: "الكتالوج ونماذج الاستفسار", body: "منتجات بمقاساتها وموادها والحد الأدنى للكمية، ولكل منها نموذج استفسار." },
      { stage: "ينتظر", title: "المتابعة بالبريد", body: "تأكيد عند وصول الاستفسار، وتذكير لفريقك إن لم يردّ أحد." },
    ],
    sheetTitle: "استفسار يمكنك الرد عليه من المرة الأولى.",
    sheetBody: "يسأل النموذج عما يحتاجه فريق المبيعات لتقديم عرض السعر، فلا تكون الرسالة الأولى قائمة أسئلة. وأنت تختار الحقول.",
    sheet: [
      { label: "المنتج", value: "حقيبة قماشية، 40 × 35 سم" },
      { label: "الكمية", value: "500 قطعة" },
      { label: "التسليم إلى", value: "ناشيك" },
      { label: "السؤال", value: "هل يمكنكم طباعة شعارنا بلونين؟" },
    ],
    needs: ["قائمة بمنتجاتك أو خدماتك بأي صيغة", "ما لديك من صور أو رسومات أو أوراق بيانات", "أكثر الأسئلة التي يطرحها المشترون", "من ينبغي أن يستلم الاستفسارات"],
    closeTitle: "ماذا يطلب منك المشترون؟",
    closeBody: "أخبرنا بما تورّده شركتك ومن أين تأتي الاستفسارات اليوم.",
  },
  es: {
    title: "Servicios B2B en línea en Pune.",
    lead: "Fácil de encontrar, comprobar y contactar. Podemos preparar la web de empresa, el catálogo, los perfiles en directorios y el seguimiento por correo que un comprador profesional mira antes de llamar.",
    problem: "Un comprador suele buscarte antes de escribirte. Si la web es antigua, el catálogo es un PDF de hace años y el directorio muestra un número que ya no usas, puede irse a otro sitio y nunca sabrás que estuvo ahí.",
    pathTitle: "Qué podemos preparar en cada paso del comprador",
    path: [
      { stage: "Busca", title: "Directorios de empresas", body: "Perfiles con el mismo nombre, dirección, productos y datos de contacto en todas partes." },
      { stage: "Comprueba", title: "Web de empresa", body: "Qué fabricas o suministras, a quién y dónde estás. Fácil de leer en el móvil." },
      { stage: "Compara", title: "Catálogo y formularios", body: "Productos con medidas, materiales y cantidad mínima, cada uno con su formulario de consulta." },
      { stage: "Espera", title: "Seguimiento por correo", body: "Una confirmación cuando llega la consulta y un aviso a tu equipo si nadie ha respondido." },
    ],
    sheetTitle: "Una consulta que puedes responder a la primera.",
    sheetBody: "El formulario pide lo que tu equipo de ventas necesita para dar precio, y así el primer correo no tiene que ser una lista de preguntas. Tú eliges los campos.",
    sheet: [
      { label: "Producto", value: "Bolsa de lona, 40 × 35 cm" },
      { label: "Cantidad", value: "500 unidades" },
      { label: "Entrega en", value: "Nashik" },
      { label: "Pregunta", value: "¿Podéis imprimir nuestro logo a dos colores?" },
    ],
    needs: ["Una lista de tus productos o servicios, en cualquier formato", "Las fotos, planos o fichas técnicas que ya tengas", "Las preguntas que más te hacen los compradores", "Quién debe recibir las consultas"],
    closeTitle: "¿Qué te piden los compradores?",
    closeBody: "Cuéntanos qué suministra tu empresa y de dónde llegan hoy las consultas.",
  },
  fr: {
    title: "Services B2B en ligne à Pune.",
    lead: "Facile à trouver, à vérifier et à contacter. Nous pouvons mettre en place le site d’entreprise, le catalogue, les fiches d’annuaires et le suivi par e-mail qu’un acheteur professionnel consulte avant d’appeler.",
    problem: "Un acheteur vous cherche souvent en ligne avant de vous écrire. Si le site est ancien, si le catalogue est un PDF d’il y a des années et si l’annuaire affiche un ancien numéro, il peut aller voir ailleurs, sans que vous sachiez qu’il est passé.",
    pathTitle: "Ce que nous pouvons mettre en place à chaque étape de l’acheteur",
    path: [
      { stage: "Il cherche", title: "Annuaires d’entreprises", body: "Des fiches avec le même nom, la même adresse, les mêmes produits et contacts partout." },
      { stage: "Il vérifie", title: "Site d’entreprise", body: "Ce que vous fabriquez ou fournissez, à qui, et où vous êtes. Lisible sur téléphone." },
      { stage: "Il compare", title: "Catalogue et formulaires", body: "Des produits avec dimensions, matières et quantité minimale, chacun avec son formulaire de demande." },
      { stage: "Il attend", title: "Suivi par e-mail", body: "Une confirmation à l’arrivée de la demande, et un rappel à votre équipe si personne n’a répondu." },
    ],
    sheetTitle: "Une demande à laquelle répondre du premier coup.",
    sheetBody: "Le formulaire demande ce dont vos commerciaux ont besoin pour établir un devis. Le premier e-mail n’a donc pas à être une liste de questions. Vous choisissez les champs.",
    sheet: [
      { label: "Produit", value: "Sac en toile, 40 × 35 cm" },
      { label: "Quantité", value: "500 pièces" },
      { label: "Livraison à", value: "Nashik" },
      { label: "Question", value: "Pouvez-vous imprimer notre logo en deux couleurs ?" },
    ],
    needs: ["La liste de vos produits ou services, dans n’importe quel format", "Les photos, plans ou fiches techniques que vous avez déjà", "Les questions que les acheteurs posent le plus", "La personne qui doit recevoir les demandes"],
    closeTitle: "Que vous demandent les acheteurs ?",
    closeBody: "Dites-nous ce que fournit votre entreprise et d’où viennent les demandes aujourd’hui.",
  },
};

export const getServicesCommonText = (lang: Lang) => common[lang];
export const getSocialText = (lang: Lang) => social[lang];
export const getB2bText = (lang: Lang) => b2b[lang];
