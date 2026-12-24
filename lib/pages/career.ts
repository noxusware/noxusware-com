import type { Lang } from "@/lib/i18n";

type Job = {
  title: string;
  pay: string;
  summary: string;
  duties: string[];
  helps: string;
  skills: string[];
};

type CareerText = {
  title: string;
  lead: string;
  seeJobs: string;
  openJobs: string;
  onSite: string;
  duties: string;
  helps: string;
  where: string;
  apply: string;
  developer: Job;
  sales: Job;
  howTitle: string;
  steps: { title: string; body: string }[];
  openForm: string;
  questions: string;
};

const text: Record<Lang, CareerText> = {
  en: {
    title: "Work with us in Pune.",
    lead: "We have two open jobs: one building websites, one in sales. Both are on-site.",
    seeJobs: "See the jobs",
    openJobs: "Open jobs",
    onSite: "On-site, Pune",
    duties: "What you would do",
    helps: "What helps you do well",
    where: "Where",
    apply: "Apply for this job",
    developer: {
      title: "Website developer",
      pay: "₹20,000 / month",
      summary: "Turn designs into clean, responsive websites that are ready to go live.",
      duties: [
        "Build web pages from finished designs with HTML, CSS and JavaScript.",
        "Use React for the parts of a site that need it.",
        "Make every page work well on phones, tablets and computers.",
        "Keep your code in Git and share it on GitHub.",
      ],
      helps: "You notice when a page does not match its design, and you like getting it right.",
      skills: ["HTML & CSS", "JavaScript", "React", "Responsive design", "Git & GitHub"],
    },
    sales: {
      title: "On-site salesperson",
      pay: "₹10,000 / month + incentives",
      summary: "Represent Noxusware on the ground and bring in new clients.",
      duties: [
        "Find businesses that could use our websites or Leedza.",
        "Speak for Noxusware and explain clearly what we make.",
        "Build good relationships with clients and keep in touch.",
        "Negotiate terms and work towards sales targets.",
      ],
      helps: "You are comfortable starting a conversation, you listen well, and a target motivates you.",
      skills: ["Communication", "Lead generation", "Client relationships", "Negotiation", "Target-driven"],
    },
    howTitle: "How to apply",
    steps: [
      { title: "Open the inquiry form", body: "Fill in your name and email so we can reply." },
      { title: "Say which job you want", body: "Write the job title in your message, with a few lines about yourself." },
      { title: "Add links to your work", body: "Websites, a GitHub profile or a portfolio. For sales, describe what you have sold or who you have worked with." },
    ],
    openForm: "Open the inquiry form",
    questions: "Questions first? Write to",
  },
  hi: {
    title: "पुणे में हमारे साथ काम करें।",
    lead: "अभी दो नौकरियाँ खुली हैं: एक वेबसाइट बनाने की, एक सेल्स की। दोनों ऑन-साइट हैं।",
    seeJobs: "नौकरियाँ देखें",
    openJobs: "खुली नौकरियाँ",
    onSite: "ऑन-साइट, पुणे",
    duties: "आप क्या करेंगे",
    helps: "अच्छा काम करने में क्या मदद करेगा",
    where: "कहाँ",
    apply: "इस नौकरी के लिए आवेदन करें",
    developer: {
      title: "वेबसाइट डेवलपर",
      pay: "₹20,000 / महीना",
      summary: "डिज़ाइन को साफ़-सुथरी, रिस्पॉन्सिव और लाइव होने के लिए तैयार वेबसाइट में बदलें।",
      duties: [
        "तैयार डिज़ाइन से HTML, CSS और JavaScript में वेब पेज बनाना।",
        "साइट के जिन हिस्सों में ज़रूरत हो, वहाँ React का इस्तेमाल करना।",
        "हर पेज को फ़ोन, टैबलेट और कंप्यूटर पर ठीक से चलाना।",
        "अपना कोड Git में रखना और GitHub पर साझा करना।",
      ],
      helps: "पेज डिज़ाइन से अलग दिखे तो आपकी नज़र तुरंत जाती है, और उसे ठीक करना आपको पसंद है।",
      skills: ["HTML और CSS", "JavaScript", "React", "रिस्पॉन्सिव डिज़ाइन", "Git और GitHub"],
    },
    sales: {
      title: "ऑन-साइट सेल्सपर्सन",
      pay: "₹10,000 / महीना + इंसेंटिव",
      summary: "लोगों के बीच जाकर Noxusware का प्रतिनिधित्व करें और नए क्लाइंट लाएँ।",
      duties: [
        "ऐसे व्यवसाय खोजना जिनके काम हमारी वेबसाइटें या Leedza आ सकें।",
        "Noxusware की ओर से बात करना और साफ़ समझाना कि हम क्या बनाते हैं।",
        "क्लाइंट से अच्छे संबंध बनाना और संपर्क में रहना।",
        "शर्तों पर बातचीत करना और सेल्स टारगेट के लिए काम करना।",
      ],
      helps: "आप आसानी से बातचीत शुरू कर लेते हैं, ध्यान से सुनते हैं और टारगेट से आपको प्रेरणा मिलती है।",
      skills: ["संवाद कौशल", "लीड जनरेशन", "क्लाइंट से संबंध", "नेगोशिएशन", "टारगेट पर ध्यान"],
    },
    howTitle: "आवेदन कैसे करें",
    steps: [
      { title: "पूछताछ फ़ॉर्म खोलें", body: "अपना नाम और ईमेल भरें ताकि हम जवाब दे सकें।" },
      { title: "बताएँ कि कौन सी नौकरी चाहिए", body: "संदेश में नौकरी का नाम और अपने बारे में कुछ पंक्तियाँ लिखें।" },
      { title: "अपने काम के लिंक जोड़ें", body: "वेबसाइटें, GitHub प्रोफ़ाइल या पोर्टफ़ोलियो। सेल्स के लिए बताएँ कि आपने क्या बेचा है या किनके साथ काम किया है।" },
    ],
    openForm: "पूछताछ फ़ॉर्म खोलें",
    questions: "पहले कुछ पूछना है? यहाँ लिखें:",
  },
  mr: {
    title: "पुण्यात आमच्यासोबत काम करा.",
    lead: "सध्या दोन जागा खुल्या आहेत: एक वेबसाइट बनवण्यासाठी, एक सेल्ससाठी. दोन्ही ऑन-साइट आहेत.",
    seeJobs: "जागा पाहा",
    openJobs: "खुल्या जागा",
    onSite: "ऑन-साइट, पुणे",
    duties: "तुम्ही काय कराल",
    helps: "चांगले काम करायला काय मदत करेल",
    where: "कुठे",
    apply: "या जागेसाठी अर्ज करा",
    developer: {
      title: "वेबसाइट डेव्हलपर",
      pay: "₹20,000 / महिना",
      summary: "डिझाइनचे स्वच्छ, रिस्पॉन्सिव्ह आणि लाइव्ह करण्यास तयार वेबसाइटमध्ये रूपांतर करा.",
      duties: [
        "तयार डिझाइनवरून HTML, CSS आणि JavaScript मध्ये वेब पेज बनवणे.",
        "साइटच्या ज्या भागांना गरज आहे तिथे React वापरणे.",
        "प्रत्येक पेज फोन, टॅबलेट आणि कॉम्प्युटरवर नीट चालेल असे करणे.",
        "तुमचा कोड Git मध्ये ठेवणे आणि GitHub वर शेअर करणे.",
      ],
      helps: "पेज डिझाइनपेक्षा वेगळे दिसले तर तुमच्या लगेच लक्षात येते, आणि ते नीट करायला तुम्हाला आवडते.",
      skills: ["HTML आणि CSS", "JavaScript", "React", "रिस्पॉन्सिव्ह डिझाइन", "Git आणि GitHub"],
    },
    sales: {
      title: "ऑन-साइट सेल्सपर्सन",
      pay: "₹10,000 / महिना + इन्सेंटिव्ह",
      summary: "प्रत्यक्ष लोकांमध्ये जाऊन Noxusware चे प्रतिनिधित्व करा आणि नवे क्लायंट आणा.",
      duties: [
        "आमच्या वेबसाइट किंवा Leedza उपयोगी पडेल असे व्यवसाय शोधणे.",
        "Noxusware च्या वतीने बोलणे आणि आम्ही काय बनवतो ते स्पष्टपणे सांगणे.",
        "क्लायंटशी चांगले संबंध जोडणे आणि संपर्कात राहणे.",
        "अटींवर वाटाघाटी करणे आणि सेल्स टार्गेटसाठी काम करणे.",
      ],
      helps: "तुम्ही सहज संवाद सुरू करता, नीट ऐकता आणि टार्गेटमुळे तुम्हाला प्रेरणा मिळते.",
      skills: ["संवाद", "लीड जनरेशन", "क्लायंटशी संबंध", "वाटाघाटी", "टार्गेटवर लक्ष"],
    },
    howTitle: "अर्ज कसा करायचा",
    steps: [
      { title: "चौकशी फॉर्म उघडा", body: "तुमचे नाव आणि ईमेल भरा, म्हणजे आम्हाला उत्तर देता येईल." },
      { title: "कोणती जागा हवी ते सांगा", body: "संदेशात जागेचे नाव आणि स्वतःबद्दल काही ओळी लिहा." },
      { title: "तुमच्या कामाच्या लिंक जोडा", body: "वेबसाइट, GitHub प्रोफाइल किंवा पोर्टफोलिओ. सेल्ससाठी तुम्ही काय विकले आहे किंवा कोणासोबत काम केले आहे ते सांगा." },
    ],
    openForm: "चौकशी फॉर्म उघडा",
    questions: "आधी काही विचारायचे आहे? इथे लिहा:",
  },
  gu: {
    title: "પુણેમાં અમારી સાથે કામ કરો.",
    lead: "હાલ બે નોકરીઓ ખુલ્લી છે: એક વેબસાઇટ બનાવવાની, એક સેલ્સની. બંને ઓન-સાઇટ છે.",
    seeJobs: "નોકરીઓ જુઓ",
    openJobs: "ખુલ્લી નોકરીઓ",
    onSite: "ઓન-સાઇટ, પુણે",
    duties: "તમે શું કરશો",
    helps: "સારું કામ કરવામાં શું મદદ કરશે",
    where: "ક્યાં",
    apply: "આ નોકરી માટે અરજી કરો",
    developer: {
      title: "વેબસાઇટ ડેવલપર",
      pay: "₹20,000 / મહિનો",
      summary: "ડિઝાઇનને સ્વચ્છ, રિસ્પોન્સિવ અને લાઇવ થવા તૈયાર વેબસાઇટમાં ફેરવો.",
      duties: [
        "તૈયાર ડિઝાઇન પરથી HTML, CSS અને JavaScript માં વેબ પેજ બનાવવાં.",
        "સાઇટના જે ભાગોમાં જરૂર હોય ત્યાં React વાપરવું.",
        "દરેક પેજ ફોન, ટેબ્લેટ અને કમ્પ્યુટર પર બરાબર ચાલે તેવું બનાવવું.",
        "તમારો કોડ Git માં રાખવો અને GitHub પર શેર કરવો.",
      ],
      helps: "પેજ ડિઝાઇન કરતાં જુદું દેખાય તો તમારા ધ્યાનમાં આવે છે, અને તેને સરખું કરવું તમને ગમે છે.",
      skills: ["HTML અને CSS", "JavaScript", "React", "રિસ્પોન્સિવ ડિઝાઇન", "Git અને GitHub"],
    },
    sales: {
      title: "ઓન-સાઇટ સેલ્સપર્સન",
      pay: "₹10,000 / મહિનો + ઇન્સેન્ટિવ",
      summary: "લોકોની વચ્ચે જઈને Noxusware નું પ્રતિનિધિત્વ કરો અને નવા ક્લાયન્ટ લાવો.",
      duties: [
        "અમારી વેબસાઇટ કે Leedza કામ લાગે તેવા વ્યવસાયો શોધવા.",
        "Noxusware વતી વાત કરવી અને અમે શું બનાવીએ છીએ તે સ્પષ્ટ સમજાવવું.",
        "ક્લાયન્ટ સાથે સારા સંબંધ બાંધવા અને સંપર્કમાં રહેવું.",
        "શરતો પર વાટાઘાટ કરવી અને સેલ્સ ટાર્ગેટ માટે કામ કરવું.",
      ],
      helps: "તમે સહેલાઈથી વાત શરૂ કરો છો, ધ્યાનથી સાંભળો છો અને ટાર્ગેટથી તમને પ્રેરણા મળે છે.",
      skills: ["વાતચીત", "લીડ જનરેશન", "ક્લાયન્ટ સાથે સંબંધ", "વાટાઘાટ", "ટાર્ગેટ પર ધ્યાન"],
    },
    howTitle: "અરજી કેવી રીતે કરવી",
    steps: [
      { title: "પૂછપરછ ફોર્મ ખોલો", body: "તમારું નામ અને ઇમેઇલ ભરો જેથી અમે જવાબ આપી શકીએ." },
      { title: "કઈ નોકરી જોઈએ છે તે જણાવો", body: "સંદેશમાં નોકરીનું નામ અને તમારા વિશે થોડી લીટીઓ લખો." },
      { title: "તમારા કામની લિંક ઉમેરો", body: "વેબસાઇટ, GitHub પ્રોફાઇલ અથવા પોર્ટફોલિયો. સેલ્સ માટે તમે શું વેચ્યું છે અથવા કોની સાથે કામ કર્યું છે તે જણાવો." },
    ],
    openForm: "પૂછપરછ ફોર્મ ખોલો",
    questions: "પહેલાં કંઈ પૂછવું છે? અહીં લખો:",
  },
  zh: {
    title: "来浦那，和我们一起工作。",
    lead: "目前有两个职位：一个做网站开发，一个做销售。两个职位都需要现场办公。",
    seeJobs: "查看职位",
    openJobs: "开放职位",
    onSite: "现场办公，浦那",
    duties: "您要做的事",
    helps: "怎样能做得好",
    where: "工作地点",
    apply: "申请这个职位",
    developer: {
      title: "网站开发工程师",
      pay: "₹20,000 / 月",
      summary: "把设计稿做成代码整洁、适配各种屏幕、可以直接上线的网站。",
      duties: [
        "根据设计稿，用 HTML、CSS 和 JavaScript 制作网页。",
        "在网站需要的部分使用 React。",
        "让每个页面在手机、平板和电脑上都好用。",
        "用 Git 管理代码，并在 GitHub 上共享。",
      ],
      helps: "页面和设计稿不一致时，您能看出来，也愿意把它改对。",
      skills: ["HTML 和 CSS", "JavaScript", "React", "响应式设计", "Git 和 GitHub"],
    },
    sales: {
      title: "现场销售",
      pay: "₹10,000 / 月 + 激励奖金",
      summary: "在一线代表 Noxusware，带来新客户。",
      duties: [
        "寻找可能需要我们的网站或 Leedza 的企业。",
        "代表 Noxusware 沟通，讲清楚我们做什么。",
        "与客户建立良好关系，并保持联系。",
        "洽谈条件，努力完成销售目标。",
      ],
      helps: "您乐于主动开口，善于倾听，有目标时更有动力。",
      skills: ["沟通", "开发潜在客户", "客户关系", "谈判", "目标导向"],
    },
    howTitle: "如何申请",
    steps: [
      { title: "打开咨询表单", body: "填写姓名和邮箱，方便我们回复。" },
      { title: "说明想申请哪个职位", body: "在留言中写上职位名称，再简单介绍一下自己。" },
      { title: "附上作品链接", body: "网站、GitHub 主页或作品集都可以。申请销售的话，请写写您卖过什么，或与哪些客户合作过。" },
    ],
    openForm: "打开咨询表单",
    questions: "想先问问？请写信至",
  },
  ja: {
    title: "プネで一緒に働きませんか。",
    lead: "現在、ウェブサイト開発と営業の2職種を募集しています。どちらも出社勤務です。",
    seeJobs: "募集職種を見る",
    openJobs: "募集中の職種",
    onSite: "出社勤務、プネ",
    duties: "仕事内容",
    helps: "活かせる力",
    where: "勤務地",
    apply: "この職種に応募する",
    developer: {
      title: "ウェブサイト開発者",
      pay: "月給 ₹20,000",
      summary: "デザインをもとに、きれいなコードでレスポンシブな、すぐ公開できるウェブサイトを作ります。",
      duties: [
        "完成したデザインから、HTML、CSS、JavaScriptでページを作る。",
        "サイトの必要な部分にReactを使う。",
        "どのページもスマートフォン、タブレット、パソコンで使いやすくする。",
        "コードをGitで管理し、GitHubで共有する。",
      ],
      helps: "デザインとページの違いに気づき、きちんと直すことが好きな方に向いています。",
      skills: ["HTMLとCSS", "JavaScript", "React", "レスポンシブデザイン", "GitとGitHub"],
    },
    sales: {
      title: "営業（出社勤務）",
      pay: "月給 ₹10,000 + インセンティブ",
      summary: "現場でNoxuswareを代表し、新しいお客様を見つけます。",
      duties: [
        "当社のウェブサイトやLeedzaが役立ちそうな企業を探す。",
        "Noxuswareを代表して話し、何を作っているかをわかりやすく伝える。",
        "お客様と良い関係を築き、連絡を取り続ける。",
        "条件を交渉し、営業目標に向けて取り組む。",
      ],
      helps: "自分から話しかけることが苦にならず、相手の話をよく聞き、目標があると力が出る方に向いています。",
      skills: ["コミュニケーション", "見込み客の開拓", "顧客との関係づくり", "交渉", "目標達成への意欲"],
    },
    howTitle: "応募方法",
    steps: [
      { title: "お問い合わせフォームを開く", body: "返信できるように、お名前とメールアドレスを入力してください。" },
      { title: "希望の職種を書く", body: "メッセージに職種名と簡単な自己紹介を書いてください。" },
      { title: "実績のリンクを添える", body: "ウェブサイト、GitHubのプロフィール、ポートフォリオなど。営業の方は、これまでに売ったものや担当したお客様について書いてください。" },
    ],
    openForm: "お問い合わせフォームを開く",
    questions: "先に質問したい方はこちらへ：",
  },
  ar: {
    title: "اعمل معنا في بونه.",
    lead: "لدينا وظيفتان متاحتان: واحدة في بناء المواقع وأخرى في المبيعات. كلتاهما تتطلب الحضور.",
    seeJobs: "شاهد الوظائف",
    openJobs: "الوظائف المتاحة",
    onSite: "حضوري، بونه",
    duties: "ما ستقوم به",
    helps: "ما يساعدك على النجاح",
    where: "المكان",
    apply: "قدّم على هذه الوظيفة",
    developer: {
      title: "مطوّر مواقع",
      pay: "₹20,000 / شهريًا",
      summary: "حوّل التصاميم إلى مواقع نظيفة ومتجاوبة وجاهزة للنشر.",
      duties: [
        "بناء صفحات الويب من تصاميم جاهزة باستخدام HTML وCSS وJavaScript.",
        "استخدام React في أجزاء الموقع التي تحتاج إليه.",
        "جعل كل صفحة تعمل جيدًا على الهاتف والجهاز اللوحي والحاسوب.",
        "حفظ الشيفرة في Git ومشاركتها على GitHub.",
      ],
      helps: "تلاحظ حين لا تطابق الصفحة تصميمها، وتحب أن تضبطها كما يجب.",
      skills: ["HTML وCSS", "JavaScript", "React", "التصميم المتجاوب", "Git وGitHub"],
    },
    sales: {
      title: "مندوب مبيعات ميداني",
      pay: "₹10,000 / شهريًا + حوافز",
      summary: "مثّل Noxusware ميدانيًا واجلب عملاء جددًا.",
      duties: [
        "البحث عن شركات قد تستفيد من مواقعنا أو من Leedza.",
        "التحدث باسم Noxusware وشرح ما نصنعه بوضوح.",
        "بناء علاقات جيدة مع العملاء والبقاء على تواصل معهم.",
        "التفاوض على الشروط والعمل على تحقيق أهداف المبيعات.",
      ],
      helps: "تبدأ الحديث بسهولة، وتجيد الاستماع، وتحفّزك الأهداف.",
      skills: ["التواصل", "إيجاد عملاء محتملين", "العلاقات مع العملاء", "التفاوض", "السعي إلى الأهداف"],
    },
    howTitle: "طريقة التقديم",
    steps: [
      { title: "افتح نموذج الاستفسار", body: "اكتب اسمك وبريدك الإلكتروني لنتمكن من الرد عليك." },
      { title: "اذكر الوظيفة التي تريدها", body: "اكتب اسم الوظيفة في رسالتك مع بضعة أسطر عن نفسك." },
      { title: "أضف روابط لأعمالك", body: "مواقع أو حساب GitHub أو معرض أعمال. للمبيعات، اكتب عمّا بعته أو عمّن عملت معهم." },
    ],
    openForm: "افتح نموذج الاستفسار",
    questions: "لديك سؤال أولًا؟ اكتب إلى",
  },
  es: {
    title: "Trabaja con nosotros en Pune.",
    lead: "Tenemos dos puestos abiertos: uno para crear sitios web y otro de ventas. Los dos son presenciales.",
    seeJobs: "Ver los puestos",
    openJobs: "Puestos abiertos",
    onSite: "Presencial, Pune",
    duties: "Qué harías",
    helps: "Qué te ayuda a hacerlo bien",
    where: "Dónde",
    apply: "Solicitar este puesto",
    developer: {
      title: "Desarrollo web",
      pay: "₹20,000 / mes",
      summary: "Convierte diseños en sitios web limpios, adaptables y listos para publicarse.",
      duties: [
        "Crear páginas web a partir de diseños terminados con HTML, CSS y JavaScript.",
        "Usar React en las partes del sitio que lo necesiten.",
        "Hacer que cada página funcione bien en móviles, tabletas y ordenadores.",
        "Guardar tu código en Git y compartirlo en GitHub.",
      ],
      helps: "Notas cuando una página no coincide con su diseño y te gusta dejarla bien.",
      skills: ["HTML y CSS", "JavaScript", "React", "Diseño adaptable", "Git y GitHub"],
    },
    sales: {
      title: "Ventas presenciales",
      pay: "₹10,000 / mes + incentivos",
      summary: "Representa a Noxusware sobre el terreno y consigue nuevos clientes.",
      duties: [
        "Buscar empresas a las que les sirvan nuestros sitios web o Leedza.",
        "Hablar en nombre de Noxusware y explicar con claridad lo que hacemos.",
        "Crear buenas relaciones con los clientes y mantener el contacto.",
        "Negociar condiciones y trabajar para cumplir objetivos de ventas.",
      ],
      helps: "Te resulta fácil iniciar una conversación, sabes escuchar y los objetivos te motivan.",
      skills: ["Comunicación", "Captación de clientes", "Relación con clientes", "Negociación", "Orientación a objetivos"],
    },
    howTitle: "Cómo postularte",
    steps: [
      { title: "Abre el formulario de consulta", body: "Escribe tu nombre y tu correo para que podamos responderte." },
      { title: "Di qué puesto quieres", body: "Pon el nombre del puesto en el mensaje y unas líneas sobre ti." },
      { title: "Añade enlaces a tu trabajo", body: "Sitios web, un perfil de GitHub o un portafolio. Para ventas, cuenta qué has vendido o con quién has trabajado." },
    ],
    openForm: "Abrir el formulario",
    questions: "¿Tienes preguntas antes? Escribe a",
  },
  fr: {
    title: "Travaillez avec nous à Pune.",
    lead: "Nous avons deux postes ouverts : un pour créer des sites web, un pour la vente. Les deux sont sur site.",
    seeJobs: "Voir les postes",
    openJobs: "Postes ouverts",
    onSite: "Sur site, Pune",
    duties: "Ce que vous feriez",
    helps: "Ce qui vous aide à réussir",
    where: "Où",
    apply: "Postuler à ce poste",
    developer: {
      title: "Développement web",
      pay: "₹20,000 / mois",
      summary: "Transformez des maquettes en sites web propres, responsives et prêts à être mis en ligne.",
      duties: [
        "Créer des pages web à partir de maquettes finies, en HTML, CSS et JavaScript.",
        "Utiliser React pour les parties du site qui en ont besoin.",
        "Faire en sorte que chaque page fonctionne bien sur téléphone, tablette et ordinateur.",
        "Conserver votre code dans Git et le partager sur GitHub.",
      ],
      helps: "Vous remarquez quand une page ne correspond pas à sa maquette, et vous aimez la corriger.",
      skills: ["HTML et CSS", "JavaScript", "React", "Design responsive", "Git et GitHub"],
    },
    sales: {
      title: "Vente sur site",
      pay: "₹10,000 / mois + primes",
      summary: "Représentez Noxusware sur le terrain et trouvez de nouveaux clients.",
      duties: [
        "Trouver des entreprises à qui nos sites web ou Leedza peuvent servir.",
        "Parler au nom de Noxusware et expliquer clairement ce que nous faisons.",
        "Nouer de bonnes relations avec les clients et garder le contact.",
        "Négocier les conditions et travailler pour atteindre des objectifs de vente.",
      ],
      helps: "Vous engagez facilement la conversation, vous savez écouter et les objectifs vous motivent.",
      skills: ["Communication", "Prospection", "Relation client", "Négociation", "Goût des objectifs"],
    },
    howTitle: "Comment postuler",
    steps: [
      { title: "Ouvrez le formulaire de contact", body: "Indiquez votre nom et votre e-mail pour que nous puissions vous répondre." },
      { title: "Dites quel poste vous intéresse", body: "Écrivez l’intitulé du poste dans votre message, avec quelques lignes sur vous." },
      { title: "Ajoutez des liens vers votre travail", body: "Des sites web, un profil GitHub ou un portfolio. Pour la vente, dites ce que vous avez vendu ou avec qui vous avez travaillé." },
    ],
    openForm: "Ouvrir le formulaire",
    questions: "Une question avant ? Écrivez à",
  },
};

export const getCareerText = (lang: Lang) => text[lang];
