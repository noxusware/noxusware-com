import type { Lang } from "@/lib/i18n";

type Faq = [question: string, answer: string];
type Text = { title: string; social: Faq[]; b2b: Faq[] };

/** Only what the service pages already promise: prices and scope are agreed per customer. */
const text: Record<Lang, Text> = {
  en: {
    title: "Common questions.",
    social: [
      ["How much does social media management cost?", "It depends on how many pages you have, how often you post and which parts you hand over. We agree the price with you before work starts."],
      ["Do I see the posts before they go out?", "Yes. We show you each post first, and you say yes or ask for a change."],
      ["Do I have to share my password?", "Usually not. Facebook and Instagram business pages can be shared through Meta’s own tools, so you give us access without sending a password, and you can remove it at any time."],
      ["Can you run Instagram ads too?", "Yes. We can run ads alongside your normal posts. You agree the budget before anything runs."],
      ["Can I hand over only one part?", "Yes. You can start with the monthly plan, the posts or the replies, and add more later."],
    ],
    b2b: [
      ["How much does a B2B website or catalogue cost?", "It depends on the number of products, the pages and the inquiry forms you need. We agree the price with you before work starts."],
      ["My catalogue is only a PDF. Can you use it?", "Yes. Send us your product list in any format. We turn it into pages that buyers can open on a phone and that Google can read."],
      ["Do I have to show my prices?", "No. The catalogue can show sizes, materials and minimum quantities, and ask buyers to send an inquiry for the price."],
      ["I already have a website. Can you add a catalogue to it?", "Send us its address. It depends on how the site was built, and we tell you what is possible before you decide."],
      ["Which business directories do you use?", "We choose them with you, based on what you sell and where your buyers are. Your name, address and contact details are kept the same everywhere."],
    ],
  },
  hi: {
    title: "आम सवाल।",
    social: [
      ["सोशल मीडिया प्रबंधन का खर्च कितना है?", "यह इस पर निर्भर है कि आपके कितने पेज हैं, कितनी बार पोस्ट करना है और कौन सा काम हमें देना है। काम शुरू होने से पहले हम आपके साथ कीमत तय करते हैं।"],
      ["क्या पोस्ट जाने से पहले मुझे दिखाई जाती है?", "हाँ। हम हर पोस्ट पहले आपको दिखाते हैं। आप हाँ कहते हैं या बदलाव बताते हैं।"],
      ["क्या मुझे अपना पासवर्ड देना होगा?", "आम तौर पर नहीं। Facebook और Instagram के बिज़नेस पेज Meta के अपने टूल से साझा किए जा सकते हैं। आप पासवर्ड भेजे बिना एक्सेस देते हैं और उसे कभी भी हटा सकते हैं।"],
      ["क्या आप Instagram विज्ञापन भी चलाते हैं?", "हाँ। हम सामान्य पोस्ट के साथ विज्ञापन भी चला सकते हैं। कुछ भी चलने से पहले बजट आप तय करते हैं।"],
      ["क्या सिर्फ़ एक हिस्सा सौंपा जा सकता है?", "हाँ। आप महीने की योजना, पोस्ट या जवाबों से शुरू करके बाद में और जोड़ सकते हैं।"],
    ],
    b2b: [
      ["B2B वेबसाइट या कैटलॉग का खर्च कितना है?", "यह उत्पादों की संख्या, पेजों और ज़रूरी पूछताछ फ़ॉर्म पर निर्भर है। काम शुरू होने से पहले हम आपके साथ कीमत तय करते हैं।"],
      ["मेरा कैटलॉग सिर्फ़ PDF में है। क्या वह चलेगा?", "हाँ। अपनी उत्पाद सूची किसी भी फ़ॉर्मैट में भेजें। हम उससे ऐसे पेज बनाते हैं जिन्हें खरीदार फ़ोन पर खोल सकें और Google पढ़ सके।"],
      ["क्या कीमतें दिखाना ज़रूरी है?", "नहीं। कैटलॉग में आकार, सामग्री और न्यूनतम मात्रा दिखाई जा सकती है, और कीमत के लिए खरीदार पूछताछ भेज सकते हैं।"],
      ["मेरी वेबसाइट पहले से है। क्या उसमें कैटलॉग जोड़ सकते हैं?", "हमें उसका पता भेजें। यह इस पर निर्भर है कि साइट कैसे बनी है। आपके फ़ैसले से पहले हम बताते हैं कि क्या हो सकता है।"],
      ["आप कौन सी बिज़नेस डायरेक्टरी इस्तेमाल करते हैं?", "हम आपके साथ मिलकर चुनते हैं, इस आधार पर कि आप क्या बेचते हैं और आपके खरीदार कहाँ हैं। नाम, पता और संपर्क हर जगह एक जैसे रखे जाते हैं।"],
    ],
  },
  mr: {
    title: "नेहमीचे प्रश्न.",
    social: [
      ["सोशल मीडिया व्यवस्थापनाचा खर्च किती?", "तुमची किती पेजेस आहेत, किती वेळा पोस्ट करायचे आणि कोणते काम आमच्याकडे द्यायचे यावर तो अवलंबून असतो. काम सुरू होण्यापूर्वी आम्ही तुमच्यासोबत किंमत ठरवतो."],
      ["पोस्ट जाण्यापूर्वी मला दिसते का?", "हो. आम्ही प्रत्येक पोस्ट आधी तुम्हाला दाखवतो. तुम्ही होकार देता किंवा बदल सांगता."],
      ["मला पासवर्ड द्यावा लागेल का?", "सहसा नाही. Facebook आणि Instagram ची बिझनेस पेजेस Meta च्या स्वतःच्या टूलमधून शेअर करता येतात. तुम्ही पासवर्ड न पाठवता ॲक्सेस देता आणि तो कधीही काढू शकता."],
      ["तुम्ही Instagram जाहिरातीही चालवता का?", "हो. नेहमीच्या पोस्टसोबत आम्ही जाहिराती चालवू शकतो. काहीही सुरू होण्यापूर्वी बजेट तुम्ही ठरवता."],
      ["फक्त एकच भाग तुमच्याकडे सोपवता येईल का?", "हो. महिन्याचे नियोजन, पोस्ट किंवा उत्तरे यापैकी एकापासून सुरुवात करा आणि नंतर बाकीचे जोडा."],
    ],
    b2b: [
      ["B2B वेबसाइट किंवा कॅटलॉगचा खर्च किती?", "तो उत्पादनांची संख्या, पेजेस आणि लागणाऱ्या चौकशी फॉर्मवर अवलंबून असतो. काम सुरू होण्यापूर्वी आम्ही तुमच्यासोबत किंमत ठरवतो."],
      ["माझा कॅटलॉग फक्त PDF मध्ये आहे. तो चालेल का?", "हो. तुमची उत्पादन यादी कोणत्याही स्वरूपात पाठवा. आम्ही त्यापासून अशी पेजेस बनवतो जी खरेदीदार फोनवर उघडू शकतात आणि Google वाचू शकते."],
      ["किमती दाखवणे आवश्यक आहे का?", "नाही. कॅटलॉगमध्ये आकार, साहित्य आणि किमान प्रमाण दाखवता येते, आणि किमतीसाठी खरेदीदार चौकशी पाठवू शकतात."],
      ["माझी वेबसाइट आधीच आहे. त्यात कॅटलॉग जोडता येईल का?", "आम्हाला तिचा पत्ता पाठवा. साइट कशी बनवली आहे यावर ते अवलंबून आहे. तुम्ही निर्णय घेण्यापूर्वी काय शक्य आहे ते आम्ही सांगतो."],
      ["तुम्ही कोणत्या बिझनेस डिरेक्टरी वापरता?", "तुम्ही काय विकता आणि तुमचे खरेदीदार कुठे आहेत त्यानुसार आम्ही तुमच्यासोबत त्या निवडतो. नाव, पत्ता आणि संपर्क सगळीकडे सारखे ठेवले जातात."],
    ],
  },
  gu: {
    title: "સામાન્ય પ્રશ્નો.",
    social: [
      ["સોશિયલ મીડિયા મેનેજમેન્ટનો ખર્ચ કેટલો?", "તમારાં કેટલાં પેજ છે, કેટલી વાર પોસ્ટ કરવી છે અને કયું કામ અમને સોંપવું છે તેના પર આધાર રાખે છે. કામ શરૂ થાય તે પહેલાં અમે તમારી સાથે કિંમત નક્કી કરીએ છીએ."],
      ["પોસ્ટ જાય તે પહેલાં મને જોવા મળે?", "હા. અમે દરેક પોસ્ટ પહેલાં તમને બતાવીએ છીએ. તમે હા કહો અથવા ફેરફાર જણાવો."],
      ["મારે પાસવર્ડ આપવો પડે?", "સામાન્ય રીતે નહીં. Facebook અને Instagramનાં બિઝનેસ પેજ Metaનાં પોતાનાં ટૂલથી શેર કરી શકાય છે. તમે પાસવર્ડ મોકલ્યા વિના ઍક્સેસ આપો છો અને ગમે ત્યારે દૂર કરી શકો છો."],
      ["તમે Instagram જાહેરાતો પણ ચલાવો છો?", "હા. સામાન્ય પોસ્ટની સાથે અમે જાહેરાતો ચલાવી શકીએ છીએ. કંઈ પણ શરૂ થાય તે પહેલાં બજેટ તમે નક્કી કરો છો."],
      ["હું ફક્ત એક ભાગ સોંપી શકું?", "હા. મહિનાના આયોજન, પોસ્ટ કે જવાબોમાંથી એકથી શરૂ કરો અને પછી બીજું ઉમેરો."],
    ],
    b2b: [
      ["B2B વેબસાઇટ કે કૅટલૉગનો ખર્ચ કેટલો?", "તે ઉત્પાદનોની સંખ્યા, પેજ અને જરૂરી પૂછપરછ ફોર્મ પર આધાર રાખે છે. કામ શરૂ થાય તે પહેલાં અમે તમારી સાથે કિંમત નક્કી કરીએ છીએ."],
      ["મારું કૅટલૉગ ફક્ત PDFમાં છે. તે ચાલશે?", "હા. તમારી ઉત્પાદન યાદી કોઈ પણ ફૉર્મેટમાં મોકલો. અમે તેમાંથી એવાં પેજ બનાવીએ છીએ જે ખરીદદાર ફોન પર ખોલી શકે અને Google વાંચી શકે."],
      ["કિંમતો બતાવવી જરૂરી છે?", "ના. કૅટલૉગમાં માપ, મટીરિયલ અને ઓછામાં ઓછો જથ્થો બતાવી શકાય, અને કિંમત માટે ખરીદદાર પૂછપરછ મોકલી શકે."],
      ["મારી વેબસાઇટ પહેલેથી છે. તેમાં કૅટલૉગ ઉમેરી શકાય?", "અમને તેનું સરનામું મોકલો. સાઇટ કેવી રીતે બની છે તેના પર આધાર રાખે છે. તમે નિર્ણય લો તે પહેલાં શું શક્ય છે તે અમે જણાવીએ છીએ."],
      ["તમે કઈ બિઝનેસ ડિરેક્ટરી વાપરો છો?", "તમે શું વેચો છો અને તમારા ખરીદદાર ક્યાં છે તેના આધારે અમે તમારી સાથે પસંદ કરીએ છીએ. નામ, સરનામું અને સંપર્ક બધે એકસરખાં રાખીએ છીએ."],
    ],
  },
  zh: {
    title: "常见问题。",
    social: [
      ["社交媒体管理要多少钱？", "取决于您有几个主页、多久发一次，以及交给我们哪些部分。开始工作前，我们会先与您商定价格。"],
      ["帖子发布前我能先看到吗？", "可以。每条帖子我们都会先给您看，由您确认或提出修改。"],
      ["我需要提供密码吗？", "通常不需要。Facebook 和 Instagram 的商业主页可以通过 Meta 自己的工具共享，您无需发送密码即可授权，也可以随时撤销。"],
      ["你们也能投放 Instagram 广告吗？", "可以。我们可以在日常发帖之外投放广告。任何广告开始前，预算都由您确认。"],
      ["可以只交给你们一部分吗？", "可以。您可以先从月度计划、帖子或回复中的一项开始，以后再增加。"],
    ],
    b2b: [
      ["B2B 网站或产品目录要多少钱？", "取决于产品数量、页面以及所需的询价表单。开始工作前，我们会先与您商定价格。"],
      ["我的目录只有 PDF，可以用吗？", "可以。任何格式的产品清单都可以发给我们。我们会把它做成买家能在手机上打开、Google 也能读取的页面。"],
      ["必须显示价格吗？", "不必。目录可以显示尺寸、材料和最小起订量，并请买家通过询价获取价格。"],
      ["我已经有网站了，能加上产品目录吗？", "请把网址发给我们。这取决于网站的搭建方式，我们会在您决定之前说明哪些可行。"],
      ["你们使用哪些企业名录？", "我们会根据您销售的产品和买家所在地，与您一起选择。名称、地址和联系方式在各处保持一致。"],
    ],
  },
  ja: {
    title: "よくある質問。",
    social: [
      ["SNS運用の費用はいくらですか？", "ページの数、投稿の頻度、お任せいただく範囲によって変わります。作業を始める前に、金額をご相談のうえ決めます。"],
      ["投稿される前に確認できますか？", "はい。投稿はすべて事前にお見せします。承認または修正のご指示をいただきます。"],
      ["パスワードを渡す必要はありますか？", "通常は必要ありません。FacebookとInstagramのビジネスページは、Metaの公式ツールで共有できます。パスワードを送らずに権限を付与でき、いつでも取り消せます。"],
      ["Instagram広告もお願いできますか？", "はい。通常の投稿とあわせて広告も運用できます。配信を始める前に、予算をご承認いただきます。"],
      ["一部だけ任せることもできますか？", "はい。月間計画、投稿、返信のどれか一つから始めて、あとから増やせます。"],
    ],
    b2b: [
      ["B2Bサイトやカタログの費用はいくらですか？", "製品の数、ページ数、必要な問い合わせフォームによって変わります。作業を始める前に、金額をご相談のうえ決めます。"],
      ["カタログがPDFしかありません。使えますか？", "はい。製品リストはどんな形式でもお送りください。スマートフォンで開けて、Googleも読み取れるページにします。"],
      ["価格を載せる必要はありますか？", "いいえ。サイズ、素材、最小数量を載せ、価格は問い合わせていただく形にできます。"],
      ["すでにサイトがあります。カタログを追加できますか？", "サイトのアドレスをお送りください。作り方によって変わるため、お決めになる前に何ができるかをお伝えします。"],
      ["どの企業ディレクトリを使いますか？", "扱う製品と買い手のいる地域に合わせて、ご一緒に選びます。社名、住所、連絡先はどこでも同じ内容にそろえます。"],
    ],
  },
  ar: {
    title: "أسئلة شائعة.",
    social: [
      ["كم تكلفة إدارة وسائل التواصل الاجتماعي؟", "يعتمد ذلك على عدد صفحاتك وعدد مرات النشر والأجزاء التي توكلها إلينا. نتفق معك على السعر قبل بدء العمل."],
      ["هل أرى المنشورات قبل نشرها؟", "نعم. نعرض عليك كل منشور أولًا، فتوافق عليه أو تطلب تعديلًا."],
      ["هل عليّ مشاركة كلمة المرور؟", "عادةً لا. يمكن مشاركة صفحات الأعمال على Facebook وInstagram عبر أدوات Meta نفسها، فتمنحنا الوصول من دون إرسال كلمة المرور، ويمكنك إلغاؤه في أي وقت."],
      ["هل يمكنكم تشغيل إعلانات Instagram أيضًا؟", "نعم. يمكننا تشغيل الإعلانات إلى جانب منشوراتك المعتادة. وتوافق أنت على الميزانية قبل تشغيل أي إعلان."],
      ["هل يمكنني أن أوكل إليكم جزءًا واحدًا فقط؟", "نعم. يمكنك البدء بالخطة الشهرية أو المنشورات أو الردود، ثم إضافة المزيد لاحقًا."],
    ],
    b2b: [
      ["كم تكلفة موقع أو كتالوج للشركات؟", "يعتمد ذلك على عدد المنتجات والصفحات ونماذج الاستفسار المطلوبة. نتفق معك على السعر قبل بدء العمل."],
      ["الكتالوج لدي ملف PDF فقط. هل يصلح؟", "نعم. أرسل قائمة منتجاتك بأي صيغة، ونحوّلها إلى صفحات يفتحها المشترون على الهاتف ويستطيع Google قراءتها."],
      ["هل يجب أن أعرض الأسعار؟", "لا. يمكن أن يعرض الكتالوج المقاسات والخامات والحد الأدنى للكمية، ويطلب من المشتري إرسال استفسار لمعرفة السعر."],
      ["لدي موقع بالفعل. هل يمكنكم إضافة كتالوج إليه؟", "أرسل لنا عنوانه. يعتمد ذلك على طريقة بنائه، ونخبرك بما هو ممكن قبل أن تقرر."],
      ["ما أدلة الأعمال التي تستخدمونها؟", "نختارها معك حسب ما تبيعه ومكان وجود المشترين. ونحافظ على الاسم والعنوان وبيانات الاتصال نفسها في كل مكان."],
    ],
  },
  es: {
    title: "Preguntas frecuentes.",
    social: [
      ["¿Cuánto cuesta la gestión de redes sociales?", "Depende de cuántas páginas tengas, con qué frecuencia publiques y qué partes nos dejes. Acordamos el precio contigo antes de empezar."],
      ["¿Veo las publicaciones antes de que salgan?", "Sí. Te mostramos cada publicación primero, y tú das el visto bueno o pides un cambio."],
      ["¿Tengo que compartir mi contraseña?", "Normalmente no. Las páginas de empresa de Facebook e Instagram se pueden compartir con las herramientas de Meta: nos das acceso sin enviar la contraseña y puedes quitarlo cuando quieras."],
      ["¿También hacéis anuncios en Instagram?", "Sí. Podemos gestionar anuncios junto a tus publicaciones habituales. Tú apruebas el presupuesto antes de que empiece nada."],
      ["¿Puedo dejaros solo una parte?", "Sí. Puedes empezar por el plan mensual, las publicaciones o las respuestas, y añadir más después."],
    ],
    b2b: [
      ["¿Cuánto cuesta una web o un catálogo B2B?", "Depende del número de productos, de las páginas y de los formularios de consulta que necesites. Acordamos el precio contigo antes de empezar."],
      ["Mi catálogo solo está en PDF. ¿Sirve?", "Sí. Envíanos tu lista de productos en cualquier formato. La convertimos en páginas que los compradores pueden abrir en el móvil y que Google puede leer."],
      ["¿Tengo que mostrar los precios?", "No. El catálogo puede mostrar medidas, materiales y cantidades mínimas, y pedir al comprador que consulte el precio."],
      ["Ya tengo una web. ¿Podéis añadirle un catálogo?", "Envíanos la dirección. Depende de cómo esté hecha, y te decimos qué es posible antes de que decidas."],
      ["¿Qué directorios de empresas usáis?", "Los elegimos contigo según lo que vendes y dónde están tus compradores. El nombre, la dirección y los datos de contacto son iguales en todos."],
    ],
  },
  fr: {
    title: "Questions fréquentes.",
    social: [
      ["Combien coûte la gestion des réseaux sociaux ?", "Cela dépend du nombre de pages, de la fréquence des publications et de ce que vous nous confiez. Nous convenons du prix avec vous avant de commencer."],
      ["Est-ce que je vois les publications avant leur mise en ligne ?", "Oui. Nous vous montrons chaque publication d’abord : vous la validez ou demandez une modification."],
      ["Dois-je partager mon mot de passe ?", "En général, non. Les pages professionnelles Facebook et Instagram se partagent avec les outils de Meta : vous nous donnez l’accès sans envoyer de mot de passe et pouvez le retirer à tout moment."],
      ["Faites-vous aussi des publicités Instagram ?", "Oui. Nous pouvons gérer des publicités en plus de vos publications habituelles. Vous validez le budget avant tout lancement."],
      ["Puis-je vous confier une seule partie ?", "Oui. Vous pouvez commencer par le plan du mois, les publications ou les réponses, puis en ajouter d’autres plus tard."],
    ],
    b2b: [
      ["Combien coûte un site ou un catalogue B2B ?", "Cela dépend du nombre de produits, des pages et des formulaires de demande nécessaires. Nous convenons du prix avec vous avant de commencer."],
      ["Mon catalogue n’existe qu’en PDF. Est-ce utilisable ?", "Oui. Envoyez-nous votre liste de produits dans n’importe quel format. Nous en faisons des pages que les acheteurs ouvrent sur leur téléphone et que Google peut lire."],
      ["Dois-je afficher mes prix ?", "Non. Le catalogue peut indiquer les dimensions, les matières et les quantités minimales, et inviter l’acheteur à demander le prix."],
      ["J’ai déjà un site. Pouvez-vous y ajouter un catalogue ?", "Envoyez-nous son adresse. Cela dépend de la façon dont il est construit, et nous vous disons ce qui est possible avant que vous décidiez."],
      ["Quels annuaires professionnels utilisez-vous ?", "Nous les choisissons avec vous selon ce que vous vendez et où se trouvent vos acheteurs. Le nom, l’adresse et les coordonnées restent identiques partout."],
    ],
  },
};

export const getServiceFaqs = (lang: Lang) => text[lang];
