import type { Lang } from "@/lib/i18n";

export type PageKey =
  | "home"
  | "leedza"
  | "website"
  | "social"
  | "b2b"
  | "about"
  | "team"
  | "career"
  | "inquiry"
  | "blog"
  | "privacy"
  | "terms";

/** The page's address in English. Other languages put their code in front, as in /hi/about/. */
export const paths: Record<PageKey, string> = {
  home: "/",
  leedza: "/leedza/",
  website: "/website-development/",
  social: "/social-media-management/",
  b2b: "/b2b-online-services/",
  about: "/about/",
  team: "/team/",
  career: "/career/",
  inquiry: "/inquiry/",
  blog: "/blog/",
  privacy: "/privacy/",
  terms: "/terms/",
};

/** What search engines show: the page's short name, its title and its description. */
type Meta = [name: string, title: string, description: string];

export const pageMeta: Record<Lang, Record<PageKey, Meta>> = {
  en: {
    home: ["Home", "Noxusware | Website development and AI marketing in Pune", "Noxusware is a company in Pune that builds websites, manages social media and makes Leedza, the AI tool that writes a 3-month marketing plan for each product."],
    leedza: ["Leedza", "Leedza: AI marketing plan generator | Noxusware", "Leedza is an AI marketing plan generator by Noxusware. It reads your website and writes a 3-month plan for each product, with posts, ads and a budget. Start free."],
    website: ["Website development", "Website development company in Pune | Noxusware", "Noxusware is a website development company in Pune. We design and build fast websites and online shops for startups and growing businesses. Tell us what you need."],
    social: ["Social media management", "Social media management in Pune | Noxusware", "Social media management from Noxusware in Pune: we plan the month, make and schedule your posts, and help with replies. You decide how much to hand over."],
    b2b: ["B2B online services", "B2B websites, catalogues and listings in Pune | Noxusware", "B2B online services from Noxusware in Pune: company websites, product catalogues, business directory profiles and email follow-up that help buyers find you."],
    about: ["About", "About Noxusware, a web and AI marketing company in Pune", "Noxusware is a company in Pune, India. We build Leedza, our AI marketing planner, and websites for growing businesses. Read why we started and how we work."],
    team: ["Team", "Noxusware team: co-founders Aryan Singh and Vipul Patil", "Meet Aryan Singh and Vipul Patil, the co-founders of Noxusware, a website and AI marketing company in Pune, India."],
    career: ["Career", "Jobs in Pune: website developer and sales | Noxusware", "Two open jobs at Noxusware in Pune, both on-site: website developer and on-site salesperson. See the pay, what each job involves and how to apply."],
    inquiry: ["Contact", "Contact Noxusware in Viman Nagar, Pune", "Send Noxusware an inquiry about a website, social media or marketing. Use the form, WhatsApp, a call or email. Our address is in Viman Nagar, Pune."],
    blog: ["Blog", "Blog: marketing plans, budgets and websites | Noxusware", "Practical guides from Noxusware on writing a marketing plan, splitting a small budget and launching a website."],
    privacy: ["Privacy policy", "Privacy policy | Noxusware", "How Noxusware collects, uses and protects your information when you use our website and services, and how to contact us about it."],
    terms: ["Terms and conditions", "Terms and conditions | Noxusware", "The terms that apply when you use the Noxusware website and services, including use of our services, intellectual property and liability."],
  },
  hi: {
    home: ["होम", "Noxusware | पुणे में वेबसाइट डेवलपमेंट और AI मार्केटिंग", "Noxusware पुणे की कंपनी है। हम वेबसाइट बनाते हैं, सोशल मीडिया संभालते हैं और Leedza बनाते हैं, जो हर उत्पाद की 3 महीने की मार्केटिंग योजना लिखता है।"],
    leedza: ["Leedza", "Leedza: AI से मार्केटिंग योजना बनाएँ | Noxusware", "Leedza आपकी वेबसाइट पढ़ता है और हर उत्पाद के लिए 3 महीने की मार्केटिंग योजना लिखता है: पोस्ट, विज्ञापन और बजट के साथ। मुफ़्त शुरू करें।"],
    website: ["वेबसाइट डेवलपमेंट", "पुणे में वेबसाइट बनाने वाली कंपनी | Noxusware", "Noxusware पुणे की वेबसाइट डेवलपमेंट कंपनी है। हम स्टार्टअप और बढ़ते व्यवसायों के लिए तेज़ वेबसाइट और ऑनलाइन दुकानें बनाते हैं। अपनी ज़रूरत बताएँ।"],
    social: ["सोशल मीडिया प्रबंधन", "पुणे में सोशल मीडिया प्रबंधन | Noxusware", "हम महीने की योजना बनाते हैं, पोस्ट तैयार और शेड्यूल करते हैं और जवाब देने में मदद करते हैं। कितना काम सौंपना है, यह आप तय करते हैं।"],
    b2b: ["B2B ऑनलाइन सेवाएँ", "पुणे में B2B वेबसाइट, कैटलॉग और लिस्टिंग | Noxusware", "कंपनी की वेबसाइट, उत्पाद कैटलॉग, बिज़नेस डायरेक्टरी प्रोफ़ाइल और ईमेल फ़ॉलो-अप, ताकि खरीदार आपको आसानी से ढूँढ सकें।"],
    about: ["हमारे बारे में", "Noxusware के बारे में: पुणे की वेब और AI मार्केटिंग कंपनी", "Noxusware पुणे, भारत की कंपनी है। हम AI मार्केटिंग प्लानर Leedza बनाते हैं और बढ़ते व्यवसायों के लिए वेबसाइटें भी। जानें हमने शुरुआत क्यों की और कैसे काम करते हैं।"],
    team: ["टीम", "Noxusware टीम: सह-संस्थापक Aryan Singh और Vipul Patil", "Noxusware के सह-संस्थापक Aryan Singh और Vipul Patil से मिलें। Noxusware पुणे की वेबसाइट और AI मार्केटिंग कंपनी है।"],
    career: ["करियर", "पुणे में नौकरी: वेबसाइट डेवलपर और सेल्स | Noxusware", "पुणे में Noxusware की दो ऑन-साइट नौकरियाँ: वेबसाइट डेवलपर और सेल्सपर्सन। वेतन, काम और आवेदन का तरीका देखें।"],
    inquiry: ["संपर्क", "Noxusware से संपर्क करें | विमान नगर, पुणे", "वेबसाइट, सोशल मीडिया या मार्केटिंग के बारे में Noxusware से बात करें: फ़ॉर्म, WhatsApp, कॉल या ईमेल से। हमारा पता विमान नगर, पुणे में है।"],
    blog: ["ब्लॉग", "ब्लॉग: मार्केटिंग योजना, बजट और वेबसाइट | Noxusware", "मार्केटिंग योजना लिखने, छोटे बजट को बाँटने और वेबसाइट शुरू करने पर Noxusware की काम आने वाली गाइड।"],
    privacy: ["गोपनीयता नीति", "गोपनीयता नीति | Noxusware", "जब आप हमारी वेबसाइट और सेवाओं का उपयोग करते हैं, तब Noxusware आपकी जानकारी कैसे लेता, इस्तेमाल करता और सुरक्षित रखता है।"],
    terms: ["नियम और शर्तें", "नियम और शर्तें | Noxusware", "Noxusware की वेबसाइट और सेवाओं के उपयोग पर लागू नियम, जिनमें सेवाओं का उपयोग, बौद्धिक संपदा और ज़िम्मेदारी शामिल हैं।"],
  },
  mr: {
    home: ["होम", "Noxusware | पुण्यात वेबसाइट डेव्हलपमेंट आणि AI मार्केटिंग", "Noxusware ही पुण्यातील कंपनी आहे. आम्ही वेबसाइट बनवतो, सोशल मीडिया सांभाळतो आणि प्रत्येक उत्पादनाचे 3 महिन्यांचे मार्केटिंग नियोजन लिहिणारे Leedza बनवतो."],
    leedza: ["Leedza", "Leedza: AI ने मार्केटिंग नियोजन तयार करा | Noxusware", "Leedza तुमची वेबसाइट वाचते आणि प्रत्येक उत्पादनासाठी 3 महिन्यांचे मार्केटिंग नियोजन लिहिते: पोस्ट, जाहिराती आणि बजेटसह. मोफत सुरू करा."],
    website: ["वेबसाइट डेव्हलपमेंट", "पुण्यातील वेबसाइट डेव्हलपमेंट कंपनी | Noxusware", "Noxusware ही पुण्यातील वेबसाइट डेव्हलपमेंट कंपनी आहे. स्टार्टअप आणि वाढत्या व्यवसायांसाठी आम्ही वेगवान वेबसाइट आणि ऑनलाइन दुकाने बनवतो."],
    social: ["सोशल मीडिया व्यवस्थापन", "पुण्यात सोशल मीडिया व्यवस्थापन | Noxusware", "आम्ही महिन्याचे नियोजन करतो, पोस्ट तयार आणि शेड्यूल करतो आणि उत्तरे देण्यात मदत करतो. किती काम सोपवायचे ते तुम्ही ठरवता."],
    b2b: ["B2B ऑनलाइन सेवा", "पुण्यात B2B वेबसाइट, कॅटलॉग आणि लिस्टिंग | Noxusware", "कंपनीची वेबसाइट, उत्पादन कॅटलॉग, बिझनेस डिरेक्टरी प्रोफाइल आणि ईमेल फॉलो-अप, म्हणजे खरेदीदारांना तुम्ही सहज सापडाल."],
    about: ["आमच्याबद्दल", "Noxusware बद्दल: पुण्यातील वेब आणि AI मार्केटिंग कंपनी", "Noxusware ही पुणे, भारत येथील कंपनी आहे. आम्ही AI मार्केटिंग प्लॅनर Leedza बनवतो आणि वाढत्या व्यवसायांसाठी वेबसाइटही बनवतो. आम्ही सुरुवात का केली आणि कसे काम करतो ते वाचा."],
    team: ["टीम", "Noxusware टीम: सह-संस्थापक Aryan Singh आणि Vipul Patil", "Noxusware चे सह-संस्थापक Aryan Singh आणि Vipul Patil यांना भेटा. Noxusware ही पुण्यातील वेबसाइट आणि AI मार्केटिंग कंपनी आहे."],
    career: ["करिअर", "पुण्यात नोकरी: वेबसाइट डेव्हलपर आणि सेल्स | Noxusware", "पुण्यात Noxusware मध्ये प्रत्यक्ष उपस्थित राहून करायच्या दोन नोकऱ्या: वेबसाइट डेव्हलपर आणि सेल्सपर्सन. पगार, काम आणि अर्ज कसा करायचा ते पाहा."],
    inquiry: ["संपर्क", "Noxusware शी संपर्क करा | विमान नगर, पुणे", "वेबसाइट, सोशल मीडिया किंवा मार्केटिंगबद्दल Noxusware शी बोला: फॉर्म, WhatsApp, कॉल किंवा ईमेलने. आमचा पत्ता विमान नगर, पुणे येथे आहे."],
    blog: ["ब्लॉग", "ब्लॉग: मार्केटिंग नियोजन, बजेट आणि वेबसाइट | Noxusware", "मार्केटिंग नियोजन लिहिणे, छोटे बजेट विभागणे आणि वेबसाइट सुरू करणे याबद्दल Noxusware चे उपयुक्त मार्गदर्शक लेख."],
    privacy: ["गोपनीयता धोरण", "गोपनीयता धोरण | Noxusware", "तुम्ही आमची वेबसाइट आणि सेवा वापरता तेव्हा Noxusware तुमची माहिती कशी घेते, वापरते आणि सुरक्षित ठेवते."],
    terms: ["अटी व शर्ती", "अटी व शर्ती | Noxusware", "Noxusware ची वेबसाइट आणि सेवा वापरताना लागू होणाऱ्या अटी, ज्यात सेवांचा वापर, बौद्धिक संपदा आणि जबाबदारी यांचा समावेश आहे."],
  },
  gu: {
    home: ["હોમ", "Noxusware | પુણેમાં વેબસાઇટ ડેવલપમેન્ટ અને AI માર્કેટિંગ", "Noxusware પુણેની કંપની છે. અમે વેબસાઇટ બનાવીએ છીએ, સોશિયલ મીડિયા સંભાળીએ છીએ અને દરેક ઉત્પાદનનો 3 મહિનાનો માર્કેટિંગ પ્લાન લખતું Leedza બનાવીએ છીએ."],
    leedza: ["Leedza", "Leedza: AI વડે માર્કેટિંગ પ્લાન બનાવો | Noxusware", "Leedza તમારી વેબસાઇટ વાંચે છે અને દરેક ઉત્પાદન માટે 3 મહિનાનો માર્કેટિંગ પ્લાન લખે છે: પોસ્ટ, જાહેરાતો અને બજેટ સાથે. મફત શરૂ કરો."],
    website: ["વેબસાઇટ ડેવલપમેન્ટ", "પુણેની વેબસાઇટ ડેવલપમેન્ટ કંપની | Noxusware", "Noxusware પુણેની વેબસાઇટ ડેવલપમેન્ટ કંપની છે. અમે સ્ટાર્ટઅપ અને વધતા વ્યવસાયો માટે ઝડપી વેબસાઇટ અને ઑનલાઇન દુકાનો બનાવીએ છીએ."],
    social: ["સોશિયલ મીડિયા મેનેજમેન્ટ", "પુણેમાં સોશિયલ મીડિયા મેનેજમેન્ટ | Noxusware", "અમે મહિનાનું આયોજન કરીએ છીએ, પોસ્ટ બનાવીને શેડ્યૂલ કરીએ છીએ અને જવાબ આપવામાં મદદ કરીએ છીએ. કેટલું કામ સોંપવું તે તમે નક્કી કરો છો."],
    b2b: ["B2B ઑનલાઇન સેવાઓ", "પુણેમાં B2B વેબસાઇટ, કૅટલૉગ અને લિસ્ટિંગ | Noxusware", "કંપનીની વેબસાઇટ, ઉત્પાદન કૅટલૉગ, બિઝનેસ ડિરેક્ટરી પ્રોફાઇલ અને ઈમેલ ફૉલો-અપ, જેથી ખરીદદારો તમને સહેલાઈથી શોધી શકે."],
    about: ["અમારા વિશે", "Noxusware વિશે: પુણેની વેબ અને AI માર્કેટિંગ કંપની", "Noxusware પુણે, ભારતની કંપની છે. અમે AI માર્કેટિંગ પ્લાનર Leedza બનાવીએ છીએ અને વધતા વ્યવસાયો માટે વેબસાઇટ પણ બનાવીએ છીએ. અમે શા માટે શરૂઆત કરી અને કેવી રીતે કામ કરીએ છીએ તે વાંચો."],
    team: ["ટીમ", "Noxusware ટીમ: સહ-સ્થાપક Aryan Singh અને Vipul Patil", "Noxuswareના સહ-સ્થાપક Aryan Singh અને Vipul Patilને મળો. Noxusware પુણેની વેબસાઇટ અને AI માર્કેટિંગ કંપની છે."],
    career: ["કરિયર", "પુણેમાં નોકરી: વેબસાઇટ ડેવલપર અને સેલ્સ | Noxusware", "પુણેમાં Noxuswareમાં હાજર રહીને કરવાની બે નોકરી: વેબસાઇટ ડેવલપર અને સેલ્સપર્સન. પગાર, કામ અને અરજી કેવી રીતે કરવી તે જુઓ."],
    inquiry: ["સંપર્ક", "Noxuswareનો સંપર્ક કરો | વિમાન નગર, પુણે", "વેબસાઇટ, સોશિયલ મીડિયા કે માર્કેટિંગ વિશે Noxusware સાથે વાત કરો: ફોર્મ, WhatsApp, કૉલ કે ઈમેલથી. અમારું સરનામું વિમાન નગર, પુણેમાં છે."],
    blog: ["બ્લોગ", "બ્લોગ: માર્કેટિંગ પ્લાન, બજેટ અને વેબસાઇટ | Noxusware", "માર્કેટિંગ પ્લાન લખવા, નાનું બજેટ વહેંચવા અને વેબસાઇટ શરૂ કરવા વિશે Noxuswareની ઉપયોગી માર્ગદર્શિકાઓ."],
    privacy: ["ગોપનીયતા નીતિ", "ગોપનીયતા નીતિ | Noxusware", "તમે અમારી વેબસાઇટ અને સેવાઓ વાપરો ત્યારે Noxusware તમારી માહિતી કેવી રીતે મેળવે છે, વાપરે છે અને સુરક્ષિત રાખે છે."],
    terms: ["નિયમો અને શરતો", "નિયમો અને શરતો | Noxusware", "Noxuswareની વેબસાઇટ અને સેવાઓ વાપરતી વખતે લાગુ પડતી શરતો, જેમાં સેવાઓનો ઉપયોગ, બૌદ્ધિક સંપદા અને જવાબદારી સામેલ છે."],
  },
  zh: {
    home: ["首页", "Noxusware | 印度浦那的网站开发与 AI 营销公司", "Noxusware 是印度浦那的一家公司。我们建设网站、管理社交媒体，并开发 Leedza：为每个产品撰写 3 个月营销计划的 AI 工具。"],
    leedza: ["Leedza", "Leedza：AI 营销计划生成工具 | Noxusware", "Leedza 会读取您的网站，为每个产品撰写 3 个月的营销计划，包括帖子、广告和预算。可免费开始使用。"],
    website: ["网站开发", "印度浦那网站开发公司 | Noxusware", "Noxusware 是印度浦那的网站开发公司。我们为初创企业和成长型企业设计并开发快速的网站和网上商店。告诉我们您的需求。"],
    social: ["社交媒体管理", "印度浦那社交媒体管理服务 | Noxusware", "我们制定月度计划，制作并安排帖子，并协助回复。交给我们多少工作，由您决定。"],
    b2b: ["B2B 在线服务", "B2B 网站、产品目录与企业名录 | Noxusware", "企业网站、产品目录、企业名录资料和邮件跟进，帮助买家找到您。由印度浦那的 Noxusware 提供。"],
    about: ["关于我们", "关于 Noxusware：印度浦那的网站与 AI 营销公司", "Noxusware 是印度浦那的一家公司。我们开发 AI 营销规划工具 Leedza，并为成长型企业建设网站。了解我们为何创立以及如何工作。"],
    team: ["团队", "Noxusware 团队：联合创始人 Aryan Singh 与 Vipul Patil", "认识 Noxusware 的联合创始人 Aryan Singh 和 Vipul Patil。Noxusware 是印度浦那的网站与 AI 营销公司。"],
    career: ["招聘", "浦那招聘：网站开发与销售 | Noxusware", "Noxusware 在印度浦那有两个现场职位：网站开发人员和销售人员。查看薪资、工作内容和申请方式。"],
    inquiry: ["联系", "联系 Noxusware | 印度浦那 Viman Nagar", "就网站、社交媒体或营销事宜联系 Noxusware：可使用表单、WhatsApp、电话或邮件。我们的地址在印度浦那 Viman Nagar。"],
    blog: ["博客", "博客：营销计划、预算与网站 | Noxusware", "Noxusware 的实用指南：如何撰写营销计划、分配小额预算以及上线网站。"],
    privacy: ["隐私政策", "隐私政策 | Noxusware", "说明您使用我们的网站和服务时，Noxusware 如何收集、使用和保护您的信息，以及如何就此联系我们。"],
    terms: ["条款与条件", "条款与条件 | Noxusware", "使用 Noxusware 网站和服务时适用的条款，包括服务的使用、知识产权和责任。"],
  },
  ja: {
    home: ["ホーム", "Noxusware | インド・プネーのウェブ制作とAIマーケティング", "Noxuswareはインド・プネーの会社です。ウェブサイト制作、SNS運用、そして製品ごとに3か月のマーケティング計画を書くAIツールLeedzaを手がけています。"],
    leedza: ["Leedza", "Leedza：AIマーケティング計画作成ツール | Noxusware", "Leedzaはあなたのサイトを読み、製品ごとに投稿、広告、予算を含む3か月のマーケティング計画を書きます。無料で始められます。"],
    website: ["ウェブサイト制作", "インド・プネーのウェブサイト制作会社 | Noxusware", "Noxuswareはインド・プネーのウェブサイト制作会社です。スタートアップや成長中の企業のために、速いサイトやオンラインショップを設計、制作します。"],
    social: ["SNS運用", "インド・プネーのSNS運用サービス | Noxusware", "月間計画、投稿の作成と予約、返信のお手伝いをします。どこまで任せるかはお客様が決められます。"],
    b2b: ["B2Bオンラインサービス", "B2Bサイト、製品カタログ、企業ディレクトリ | Noxusware", "会社サイト、製品カタログ、企業ディレクトリのプロフィール、メールでのフォローで、買い手があなたを見つけやすくします。"],
    about: ["会社概要", "Noxuswareについて：プネーのウェブとAIマーケティングの会社", "Noxuswareはインド・プネーの会社です。AIマーケティングツールLeedzaと、成長中の企業のためのサイトを作っています。創業の理由と働き方をご紹介します。"],
    team: ["チーム", "Noxuswareのチーム：共同創業者 Aryan SinghとVipul Patil", "Noxuswareの共同創業者、Aryan SinghとVipul Patilをご紹介します。インド・プネーのウェブサイトとAIマーケティングの会社です。"],
    career: ["採用情報", "プネーの求人：ウェブ開発者と営業 | Noxusware", "Noxuswareのプネー勤務の求人は、ウェブサイト開発者と営業の2つです。給与、仕事内容、応募方法をご覧ください。"],
    inquiry: ["お問い合わせ", "Noxuswareへのお問い合わせ | インド・プネー", "ウェブサイト、SNS、マーケティングについて、フォーム、WhatsApp、電話、メールでお問い合わせください。所在地はプネーのViman Nagarです。"],
    blog: ["ブログ", "ブログ：マーケティング計画、予算、ウェブサイト | Noxusware", "マーケティング計画の書き方、少ない予算の分け方、サイトの公開方法についての、Noxuswareの実用ガイドです。"],
    privacy: ["プライバシーポリシー", "プライバシーポリシー | Noxusware", "当社のサイトやサービスをご利用の際に、Noxuswareがお客様の情報をどのように収集、利用、保護するかをご説明します。"],
    terms: ["利用規約", "利用規約 | Noxusware", "Noxuswareのサイトとサービスのご利用に適用される規約です。サービスの利用、知的財産、責任について定めています。"],
  },
  ar: {
    home: ["الرئيسية", "Noxusware | تطوير المواقع والتسويق بالذكاء الاصطناعي في بونه", "Noxusware شركة في بونه بالهند. نبني المواقع وندير وسائل التواصل ونطوّر Leedza، أداة الذكاء الاصطناعي التي تكتب خطة تسويق لثلاثة أشهر لكل منتج."],
    leedza: ["Leedza", "Leedza: أداة خطط التسويق بالذكاء الاصطناعي | Noxusware", "يقرأ Leedza موقعك ويكتب خطة تسويق لثلاثة أشهر لكل منتج، تشمل المنشورات والإعلانات والميزانية. ابدأ مجانًا."],
    website: ["تطوير المواقع", "شركة تطوير مواقع في بونه بالهند | Noxusware", "Noxusware شركة تطوير مواقع في بونه. نصمّم ونبني مواقع ومتاجر إلكترونية سريعة للشركات الناشئة والنامية. أخبرنا بما تحتاج إليه."],
    social: ["إدارة وسائل التواصل", "إدارة وسائل التواصل الاجتماعي في بونه | Noxusware", "نخطّط للشهر ونُعدّ المنشورات ونجدولها ونساعد في الردود. وأنت تقرر مقدار العمل الذي توكله إلينا."],
    b2b: ["خدمات B2B عبر الإنترنت", "مواقع وكتالوجات وأدلة أعمال للشركات | Noxusware", "مواقع للشركات وكتالوجات منتجات وملفات في أدلة الأعمال ومتابعة بالبريد الإلكتروني، ليسهل على المشترين العثور عليك."],
    about: ["من نحن", "عن Noxusware: شركة مواقع وتسويق بالذكاء الاصطناعي في بونه", "Noxusware شركة في بونه بالهند. نطوّر Leedza ونبني مواقع للشركات النامية. اقرأ لماذا بدأنا وكيف نعمل."],
    team: ["الفريق", "فريق Noxusware: المؤسسان المشاركان Aryan Singh وVipul Patil", "تعرّف على Aryan Singh وVipul Patil، المؤسسَين المشاركَين في Noxusware، شركة المواقع والتسويق بالذكاء الاصطناعي في بونه بالهند."],
    career: ["الوظائف", "وظائف في بونه: مطوّر مواقع ومبيعات | Noxusware", "وظيفتان في مقر العمل لدى Noxusware في بونه: مطوّر مواقع ومندوب مبيعات. اطّلع على الراتب والمهام وطريقة التقديم."],
    inquiry: ["اتصل بنا", "تواصل مع Noxusware في Viman Nagar، بونه", "تواصل مع Noxusware بشأن موقع أو وسائل التواصل أو التسويق عبر النموذج أو WhatsApp أو الهاتف أو البريد الإلكتروني. عنواننا في Viman Nagar، بونه."],
    blog: ["المدونة", "المدونة: خطط التسويق والميزانيات والمواقع | Noxusware", "أدلة عملية من Noxusware حول كتابة خطة تسويق وتوزيع ميزانية صغيرة وإطلاق موقع."],
    privacy: ["سياسة الخصوصية", "سياسة الخصوصية | Noxusware", "كيف تجمع Noxusware معلوماتك وتستخدمها وتحميها عند استخدامك موقعنا وخدماتنا، وكيف تتواصل معنا بشأنها."],
    terms: ["الشروط والأحكام", "الشروط والأحكام | Noxusware", "الشروط التي تسري عند استخدام موقع Noxusware وخدماتها، ومنها استخدام الخدمات والملكية الفكرية والمسؤولية."],
  },
  es: {
    home: ["Inicio", "Noxusware | Desarrollo web y marketing con IA en Pune, India", "Noxusware es una empresa de Pune, India. Creamos sitios web, gestionamos redes sociales y hacemos Leedza, la IA que escribe un plan de marketing de 3 meses por producto."],
    leedza: ["Leedza", "Leedza: planes de marketing con IA | Noxusware", "Leedza lee tu web y escribe un plan de marketing de 3 meses para cada producto, con publicaciones, anuncios y presupuesto. Empieza gratis."],
    website: ["Desarrollo web", "Empresa de desarrollo web en Pune, India | Noxusware", "Noxusware es una empresa de desarrollo web en Pune. Diseñamos y creamos webs y tiendas en línea rápidas para startups y negocios en crecimiento. Cuéntanos qué necesitas."],
    social: ["Gestión de redes sociales", "Gestión de redes sociales en Pune, India | Noxusware", "Planificamos el mes, creamos y programamos las publicaciones y ayudamos con las respuestas. Tú decides cuánto nos dejas."],
    b2b: ["Servicios B2B en línea", "Webs, catálogos y directorios B2B | Noxusware", "Webs de empresa, catálogos de productos, perfiles en directorios y seguimiento por correo para que los compradores te encuentren."],
    about: ["Nosotros", "Sobre Noxusware, empresa web y de marketing con IA en Pune", "Noxusware es una empresa de Pune, India. Hacemos Leedza y sitios web para negocios en crecimiento. Lee por qué empezamos y cómo trabajamos."],
    team: ["Equipo", "Equipo de Noxusware: cofundadores Aryan Singh y Vipul Patil", "Conoce a Aryan Singh y Vipul Patil, cofundadores de Noxusware, empresa de sitios web y marketing con IA en Pune, India."],
    career: ["Empleo", "Empleo en Pune: desarrollo web y ventas | Noxusware", "Dos puestos presenciales en Noxusware, en Pune: desarrollo web y ventas. Consulta el sueldo, las tareas y cómo presentarte."],
    inquiry: ["Contacto", "Contacta con Noxusware en Viman Nagar, Pune", "Escribe a Noxusware sobre una web, redes sociales o marketing: por formulario, WhatsApp, teléfono o correo. Estamos en Viman Nagar, Pune."],
    blog: ["Blog", "Blog: planes de marketing, presupuestos y webs | Noxusware", "Guías prácticas de Noxusware para escribir un plan de marketing, repartir un presupuesto pequeño y lanzar una web."],
    privacy: ["Política de privacidad", "Política de privacidad | Noxusware", "Cómo Noxusware recoge, usa y protege tu información cuando utilizas nuestra web y nuestros servicios, y cómo contactarnos."],
    terms: ["Términos y condiciones", "Términos y condiciones | Noxusware", "Los términos que se aplican al usar la web y los servicios de Noxusware, incluidos el uso, la propiedad intelectual y la responsabilidad."],
  },
  fr: {
    home: ["Accueil", "Noxusware | Création de sites et marketing IA à Pune, Inde", "Noxusware est une entreprise de Pune, en Inde. Nous créons des sites, gérons les réseaux sociaux et développons Leedza, l’IA qui écrit un plan marketing de 3 mois par produit."],
    leedza: ["Leedza", "Leedza : plans marketing par IA | Noxusware", "Leedza lit votre site et écrit un plan marketing de 3 mois pour chaque produit, avec publications, publicités et budget. Commencez gratuitement."],
    website: ["Création de sites web", "Entreprise de création de sites web à Pune, Inde | Noxusware", "Noxusware crée des sites web à Pune. Nous concevons des sites et boutiques en ligne rapides pour les startups et les entreprises en croissance. Parlez-nous de vos besoins."],
    social: ["Gestion des réseaux sociaux", "Gestion des réseaux sociaux à Pune, Inde | Noxusware", "Nous planifions le mois, créons et programmons vos publications et aidons à répondre. Vous décidez de ce que vous nous confiez."],
    b2b: ["Services B2B en ligne", "Sites, catalogues et annuaires B2B | Noxusware", "Sites d’entreprise, catalogues de produits, fiches d’annuaires et suivi par e-mail pour que les acheteurs vous trouvent facilement."],
    about: ["À propos", "À propos de Noxusware, sites web et marketing IA à Pune", "Noxusware est une entreprise de Pune, en Inde. Nous créons Leedza et des sites pour les entreprises en croissance. Découvrez pourquoi nous avons commencé et comment nous travaillons."],
    team: ["Équipe", "L’équipe Noxusware : cofondateurs Aryan Singh et Vipul Patil", "Découvrez Aryan Singh et Vipul Patil, cofondateurs de Noxusware, entreprise de sites web et de marketing IA à Pune, en Inde."],
    career: ["Carrières", "Emplois à Pune : développement web et vente | Noxusware", "Deux postes sur place chez Noxusware à Pune : développement web et vente. Consultez le salaire, les missions et la façon de postuler."],
    inquiry: ["Contact", "Contacter Noxusware à Viman Nagar, Pune", "Contactez Noxusware pour un site, les réseaux sociaux ou le marketing : formulaire, WhatsApp, téléphone ou e-mail. Nous sommes à Viman Nagar, Pune."],
    blog: ["Blog", "Blog : plans marketing, budgets et sites web | Noxusware", "Guides pratiques de Noxusware pour écrire un plan marketing, répartir un petit budget et lancer un site."],
    privacy: ["Politique de confidentialité", "Politique de confidentialité | Noxusware", "Comment Noxusware collecte, utilise et protège vos informations lorsque vous utilisez notre site et nos services, et comment nous contacter."],
    terms: ["Conditions générales", "Conditions générales | Noxusware", "Les conditions qui s’appliquent au site et aux services de Noxusware : utilisation des services, propriété intellectuelle et responsabilité."],
  },
};
