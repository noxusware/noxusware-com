import type { Lang } from "@/lib/i18n";

export type Section = { title: string; body: string };

type Legal = { terms: Section[]; privacy: Section[] };

const en: Legal = {
  terms: [
    { title: "Acceptance of Terms", body: "By accessing or using NoxusWare's website and services, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services." },
    { title: "Description of Services", body: "NoxusWare provides AI-powered strategy, marketing automation, website development, and related services. We may update, modify, or discontinue any part of our services at any time without prior notice." },
    { title: "Use of Services", body: "You agree to use our website and services only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment of the services." },
    { title: "Intellectual Property", body: "All content, branding, logos, and materials on this website are owned by NoxusWare or its licensors and are protected by applicable intellectual property laws. You may not copy, reproduce, or reuse them without prior written permission." },
    { title: "Third-Party Links", body: "Our website may contain links to third-party websites or services that we do not own or control. We are not responsible for the content, privacy practices, or availability of those third-party services." },
    { title: "Disclaimer of Warranties", body: "Our services are provided on an \"as is\" and \"as available\" basis without warranties of any kind, whether express or implied." },
    { title: "Limitation of Liability", body: "To the fullest extent permitted by law, NoxusWare shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our services." },
    { title: "Governing Law", body: "These Terms & Conditions are governed by and construed in accordance with the laws of the jurisdiction in which NoxusWare operates." },
    { title: "Changes to Terms", body: "We may update these Terms & Conditions from time to time. Continued use of the website after changes are posted means you accept the updated terms." },
    { title: "Contact Us", body: "If you have any questions about these Terms & Conditions, please contact us at hello@noxusware.com." },
  ],
  privacy: [
    { title: "Information We Collect", body: "We may collect information you provide directly, such as your name, email address, phone number, company name, and inquiry details when you contact us or use our services." },
    { title: "How We Use Information", body: "We use the information to respond to inquiries, provide and improve our services, personalize your experience, and communicate with you about relevant updates and offers." },
    { title: "Sharing of Information", body: "We do not sell your personal information. We may share information with trusted service providers who help us operate our website and deliver our services, and when required by law." },
    { title: "Cookies and Tracking", body: "Our website may use cookies and similar technologies to improve your experience and analyze usage. You can control cookies through your browser settings." },
    { title: "Data Security", body: "We take reasonable measures to protect your information from unauthorized access, disclosure, or loss. However, no method of transmission over the internet is completely secure." },
    { title: "Data Retention", body: "We retain personal information only for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required by law." },
    { title: "Third-Party Links", body: "Our website may link to third-party websites that have their own privacy practices. We are not responsible for the content or privacy practices of those sites." },
    { title: "Children's Privacy", body: "Our services are not directed to children under the age of 13, and we do not knowingly collect personal information from children." },
    { title: "Your Choices", body: "You may contact us to review, update, or request deletion of your personal information, subject to legal requirements. You may also opt out of marketing communications at any time." },
    { title: "Changes to This Policy", body: "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date." },
    { title: "Contact Us", body: "If you have any questions about this Privacy Policy, please contact us at hello@noxusware.com." },
  ],
};

const hi: Legal = {
  terms: [
    { title: "शर्तों की स्वीकृति", body: "NoxusWare की वेबसाइट और सेवाओं का उपयोग करके आप इन नियमों और शर्तों से बंधने के लिए सहमत हैं।" },
    { title: "सेवाओं का विवरण", body: "NoxusWare AI-संचालित रणनीति, मार्केटिंग स्वचालन और वेबसाइट विकास प्रदान करता है।" },
    { title: "सेवाओं का उपयोग", body: "आप हमारी सेवाओं का उपयोग केवल वैध उद्देश्यों के लिए करने के लिए सहमत हैं।" },
    { title: "बौद्धिक संपदा", body: "इस वेबसाइट की सभी सामग्री NoxusWare के स्वामित्व में है और बिना अनुमति के कॉपी नहीं की जा सकती।" },
    { title: "तृतीय-पक्ष लिंक", body: "हमारी वेबसाइट में तृतीय-पक्ष वेबसाइटों के लिंक हो सकते हैं जिनके लिए हम जिम्मेदार नहीं हैं।" },
    { title: "वारंटी का अस्वीकरण", body: "हमारी सेवाएं \"जैसी हैं\" के आधार पर बिना किसी वारंटी के प्रदान की जाती हैं।" },
    { title: "दायित्व की सीमा", body: "कानून द्वारा अनुमत सीमा तक, NoxusWare किसी भी अप्रत्यक्ष नुकसान के लिए उत्तरदायी नहीं होगा।" },
    { title: "शासी कानून", body: "ये शर्तें उस क्षेत्राधिकार के कानूनों द्वारा शासित होती हैं जिसमें NoxusWare संचालित होता है।" },
    { title: "शर्तों में बदलाव", body: "हम समय-समय पर इन शर्तों को अपडेट कर सकते हैं।" },
    { title: "संपर्क करें", body: "इन शर्तों के बारे में प्रश्नों के लिए hello@noxusware.com पर संपर्क करें।" },
  ],
  privacy: [
    { title: "हम कौन सी जानकारी एकत्र करते हैं", body: "संपर्क करने पर हम आपका नाम, ईमेल, फोन और कंपनी की जानकारी एकत्र कर सकते हैं।" },
    { title: "जानकारी का उपयोग कैसे करते हैं", body: "हम पूछताछ का जवाब देने और सेवाओं में सुधार के लिए जानकारी का उपयोग करते हैं।" },
    { title: "जानकारी साझा करना", body: "हम आपकी व्यक्तिगत जानकारी नहीं बेचते हैं।" },
    { title: "कुकीज़ और ट्रैकिंग", body: "हमारी वेबसाइट अनुभव सुधारने के लिए कुकीज़ का उपयोग कर सकती है।" },
    { title: "डेटा सुरक्षा", body: "हम आपकी जानकारी की सुरक्षा के लिए उचित उपाय करते हैं।" },
    { title: "डेटा प्रतिधारण", body: "हम जानकारी केवल आवश्यक समय तक रखते हैं।" },
    { title: "तृतीय-पक्ष लिंक", body: "हमारी वेबसाइट में तृतीय-पक्ष साइटों के लिंक हो सकते हैं।" },
    { title: "बच्चों की गोपनीयता", body: "हमारी सेवाएं 13 वर्ष से कम उम्र के बच्चों के लिए नहीं हैं।" },
    { title: "आपके विकल्प", body: "आप अपनी जानकारी की समीक्षा या हटाने का अनुरोध कर सकते हैं।" },
    { title: "इस नीति में बदलाव", body: "हम समय-समय पर इस नीति को अपडेट कर सकते हैं।" },
    { title: "संपर्क करें", body: "प्रश्नों के लिए hello@noxusware.com पर संपर्क करें।" },
  ],
};

const mr: Legal = {
  terms: [
    { title: "अटींची स्वीकृती", body: "NoxusWare ची वेबसाइट वापरून तुम्ही या अटींना बांधले जाण्यास सहमत आहात." },
    { title: "सेवांचे वर्णन", body: "NoxusWare AI-चालित रणनीती आणि वेबसाइट विकास पुरवते." },
    { title: "सेवांचा वापर", body: "तुम्ही सेवांचा वापर केवळ कायदेशीर उद्देशांसाठी करण्यास सहमत आहात." },
    { title: "बौद्धिक संपदा", body: "या वेबसाइटवरील सर्व सामग्री NoxusWare च्या मालकीची आहे." },
    { title: "तृतीय-पक्ष दुवे", body: "आमच्या वेबसाइटमध्ये तृतीय-पक्ष साइट्सचे दुवे असू शकतात." },
    { title: "हमीचा अस्वीकार", body: "आमच्या सेवा \"जशा आहेत\" तशा दिल्या जातात." },
    { title: "दायित्वाची मर्यादा", body: "कायद्याने परवानगी असलेल्या मर्यादेपर्यंत NoxusWare जबाबदार राहणार नाही." },
    { title: "शासकीय कायदा", body: "या अटी NoxusWare जिथे कार्यरत आहे तिथल्या कायद्यांनुसार असतात." },
    { title: "अटींमध्ये बदल", body: "आम्ही या अटी वेळोवेळी अद्यतनित करू शकतो." },
    { title: "संपर्क करा", body: "प्रश्नांसाठी hello@noxusware.com वर संपर्क करा." },
  ],
  privacy: [
    { title: "आम्ही कोणती माहिती गोळा करतो", body: "संपर्क केल्यावर आम्ही तुमचे नाव, ईमेल आणि फोन गोळा करू शकतो." },
    { title: "माहितीचा वापर", body: "आम्ही चौकशीला उत्तर देण्यासाठी माहिती वापरतो." },
    { title: "माहिती सामायिक करणे", body: "आम्ही तुमची वैयक्तिक माहिती विकत नाही." },
    { title: "कुकीज आणि ट्रॅकिंग", body: "आमची वेबसाइट अनुभव सुधारण्यासाठी कुकीज वापरू शकते." },
    { title: "डेटा सुरक्षा", body: "आम्ही माहितीच्या सुरक्षेसाठी उपाय करतो." },
    { title: "डेटा धारणा", body: "आम्ही माहिती फक्त आवश्यक काळासाठी ठेवतो." },
    { title: "तृतीय-पक्ष दुवे", body: "आमच्या वेबसाइटमध्ये तृतीय-पक्ष साइट्सचे दुवे असू शकतात." },
    { title: "मुलांची गोपनीयता", body: "आमच्या सेवा 13 वर्षांखालील मुलांसाठी नाहीत." },
    { title: "तुमचे पर्याय", body: "तुम्ही तुमच्या माहितीचे पुनरावलोकन किंवा हटवण्याची विनंती करू शकता." },
    { title: "या धोरणात बदल", body: "आम्ही हे धोरण वेळोवेळी अद्यतनित करू शकतो." },
    { title: "संपर्क करा", body: "प्रश्नांसाठी hello@noxusware.com वर संपर्क करा." },
  ],
};

const gu: Legal = {
  terms: [
    { title: "શરતોની સ્વીકૃતિ", body: "NoxusWare ની વેબસાઇટ વાપરીને તમે આ શરતોથી બંધાવા સંમત છો." },
    { title: "સેવાઓનું વર્ણન", body: "NoxusWare AI-સંચાલિત વ્યૂહરચના અને વેબસાઇટ વિકાસ પૂરું પાડે છે." },
    { title: "સેવાઓનો ઉપયોગ", body: "તમે સેવાઓનો ઉપયોગ માત્ર કાયદેસર હેતુઓ માટે કરવા સંમત છો." },
    { title: "બૌદ્ધિક સંપત્તિ", body: "આ વેબસાઇટની બધી સામગ્રી NoxusWare ની માલિકીની છે." },
    { title: "તૃતીય-પક્ષ લિંક્સ", body: "અમારી વેબસાઇટમાં તૃતીય-પક્ષ સાઇટ્સની લિંક્સ હોઈ શકે છે." },
    { title: "વોરંટીનો અસ્વીકાર", body: "અમારી સેવાઓ \"જેમ છે તેમ\" આપવામાં આવે છે." },
    { title: "જવાબદારીની મર્યાદા", body: "કાયદા દ્વારા મંજૂર મર્યાદા સુધી NoxusWare જવાબદાર રહેશે નહીં." },
    { title: "શાસક કાયદો", body: "આ શરતો NoxusWare જ્યાં કાર્યરત છે તે કાયદાઓ દ્વારા શાસિત છે." },
    { title: "શરતોમાં ફેરફાર", body: "અમે આ શરતો સમયાંતરે અપડેટ કરી શકીએ છીએ." },
    { title: "સંપર્ક કરો", body: "પ્રશ્નો માટે hello@noxusware.com પર સંપર્ક કરો." },
  ],
  privacy: [
    { title: "અમે કઈ માહિતી એકત્રિત કરીએ છીએ", body: "સંપર્ક કરવા પર અમે તમારું નામ, ઇમેઇલ અને ફોન એકત્રિત કરી શકીએ છીએ." },
    { title: "માહિતીનો ઉપયોગ", body: "અમે પૂછપરછનો જવાબ આપવા માહિતીનો ઉપયોગ કરીએ છીએ." },
    { title: "માહિતી શેર કરવી", body: "અમે તમારી વ્યક્તિગત માહિતી વેચતા નથી." },
    { title: "કૂકીઝ અને ટ્રેકિંગ", body: "અમારી વેબસાઇટ અનુભવ સુધારવા કૂકીઝ વાપરી શકે છે." },
    { title: "ડેટા સુરક્ષા", body: "અમે માહિતીની સુરક્ષા માટે પગલાં લઈએ છીએ." },
    { title: "ડેટા જાળવણી", body: "અમે માહિતી માત્ર જરૂરી સમય સુધી રાખીએ છીએ." },
    { title: "તૃતીય-પક્ષ લિંક્સ", body: "અમારી વેબસાઇટમાં તૃતીય-પક્ષ સાઇટ્સની લિંક્સ હોઈ શકે છે." },
    { title: "બાળકોની ગોપનીયતા", body: "અમારી સેવાઓ 13 વર્ષથી નાના બાળકો માટે નથી." },
    { title: "તમારા વિકલ્પો", body: "તમે તમારી માહિતીની સમીક્ષા અથવા કાઢી નાખવાની વિનંતી કરી શકો છો." },
    { title: "આ નીતિમાં ફેરફાર", body: "અમે આ નીતિ સમયાંતરે અપડેટ કરી શકીએ છીએ." },
    { title: "સંપર્ક કરો", body: "પ્રશ્નો માટે hello@noxusware.com પર સંપર્ક કરો." },
  ],
};

const zh: Legal = {
  terms: [
    { title: "条款接受", body: "访问或使用 NoxusWare 即表示您同意受这些条款的约束。" },
    { title: "服务说明", body: "NoxusWare 提供 AI 驱动的策略、营销自动化和网站开发服务。" },
    { title: "服务使用", body: "您同意仅将我们的服务用于合法目的。" },
    { title: "知识产权", body: "本网站的所有内容归 NoxusWare 所有。" },
    { title: "第三方链接", body: "我们的网站可能包含我们不负责的第三方链接。" },
    { title: "免责声明", body: "我们的服务按\"原样\"提供，不作任何保证。" },
    { title: "责任限制", body: "在法律允许范围内，NoxusWare 不对间接损害负责。" },
    { title: "适用法律", body: "这些条款受 NoxusWare 运营地法律管辖。" },
    { title: "条款变更", body: "我们可能随时更新这些条款。" },
    { title: "联系我们", body: "如有疑问，请联系 hello@noxusware.com。" },
  ],
  privacy: [
    { title: "我们收集的信息", body: "联系时我们可能收集您的姓名、邮箱、电话和公司信息。" },
    { title: "我们如何使用信息", body: "我们使用信息来回复咨询并改进服务。" },
    { title: "信息共享", body: "我们不出售您的个人信息。" },
    { title: "Cookie 和追踪", body: "我们的网站可能使用 Cookie 来改善体验。" },
    { title: "数据安全", body: "我们采取合理措施保护您的信息。" },
    { title: "数据保留", body: "我们仅在必要时间内保留信息。" },
    { title: "第三方链接", body: "我们的网站可能链接到第三方网站。" },
    { title: "儿童隐私", body: "我们的服务不面向 13 岁以下儿童。" },
    { title: "您的选择", body: "您可以请求查看或删除您的信息。" },
    { title: "本政策变更", body: "我们可能随时更新本政策。" },
    { title: "联系我们", body: "如有疑问，请联系 hello@noxusware.com。" },
  ],
};

const ja: Legal = {
  terms: [
    { title: "利用規約の同意", body: "NoxusWare のサイトやサービスを利用することで、本規約に同意したものとみなされます。" },
    { title: "サービス内容", body: "NoxusWare は AI 駆動の戦略やウェブサイト開発などを提供します。" },
    { title: "サービスの利用", body: "当社サービスは合法的な目的でのみ利用してください。" },
    { title: "知的財産", body: "本サイトのすべてのコンテンツは NoxusWare が所有します。" },
    { title: "第三者リンク", body: "本サイトには当社が管理しない第三者リンクが含まれる場合があります。" },
    { title: "保証の否認", body: "当社サービスは「現状のまま」提供されます。" },
    { title: "責任の制限", body: "法律で認められる範囲で、NoxusWare は間接損害に責任を負いません。" },
    { title: "準拠法", body: "本規約は NoxusWare が事業を行う地域の法律に準拠します。" },
    { title: "規約の変更", body: "当社は本規約を随時更新する場合があります。" },
    { title: "お問い合わせ", body: "ご不明な点は hello@noxusware.com までご連絡ください。" },
  ],
  privacy: [
    { title: "収集する情報", body: "お問い合わせ時に氏名、メール、電話番号などを収集する場合があります。" },
    { title: "情報の利用方法", body: "お問い合わせへの対応やサービス改善に利用します。" },
    { title: "情報の共有", body: "個人情報を販売することはありません。" },
    { title: "Cookie とトラッキング", body: "当サイトは体験向上のため Cookie を利用する場合があります。" },
    { title: "データの安全", body: "情報を保護するため適切な措置を講じます。" },
    { title: "データ保持", body: "必要な期間のみ情報を保持します。" },
    { title: "第三者リンク", body: "当サイトは第三者サイトへリンクする場合があります。" },
    { title: "子どものプライバシー", body: "当サービスは 13 歳未満を対象としていません。" },
    { title: "お客様の選択", body: "情報の確認や削除をリクエストできます。" },
    { title: "本ポリシーの変更", body: "当社は本ポリシーを随時更新する場合があります。" },
    { title: "お問い合わせ", body: "ご不明な点は hello@noxusware.com までご連絡ください。" },
  ],
};

const ar: Legal = {
  terms: [
    { title: "قبول الشروط", body: "باستخدام موقع وخدمات NoxusWare فإنك توافق على الالتزام بهذه الشروط." },
    { title: "وصف الخدمات", body: "يقدم NoxusWare خدمات الاستراتيجية وأتمتة التسويق وتطوير المواقع." },
    { title: "استخدام الخدمات", body: "توافق على استخدام خدماتنا لأغراض قانونية فقط." },
    { title: "الملكية الفكرية", body: "جميع محتويات هذا الموقع مملوكة لـ NoxusWare." },
    { title: "روابط الطرف الثالث", body: "قد يحتوي موقعنا على روابط لأطراف ثالثة لا نتحمل مسؤوليتها." },
    { title: "إخلاء الضمانات", body: "تُقدم خدماتنا \"كما هي\" دون أي ضمانات." },
    { title: "تحديد المسؤولية", body: "لن يكون NoxusWare مسؤولاً عن الأضرار غير المباشرة ضمن ما يسمح به القانون." },
    { title: "القانون الحاكم", body: "تخضع هذه الشروط لقوانين المنطقة التي يعمل فيها NoxusWare." },
    { title: "تغييرات الشروط", body: "قد نحدّث هذه الشروط من وقت لآخر." },
    { title: "اتصل بنا", body: "للاستفسار، راسلنا على hello@noxusware.com." },
  ],
  privacy: [
    { title: "المعلومات التي نجمعها", body: "عند التواصل قد نجمع اسمك وبريدك وهاتفك ومعلومات شركتك." },
    { title: "كيف نستخدم المعلومات", body: "نستخدم المعلومات للرد على الاستفسارات وتحسين الخدمات." },
    { title: "مشاركة المعلومات", body: "لا نبيع معلوماتك الشخصية." },
    { title: "ملفات تعريف الارتباط", body: "قد يستخدم موقعنا ملفات تعريف الارتباط لتحسين التجربة." },
    { title: "أمن البيانات", body: "نتخذ إجراءات معقولة لحماية معلوماتك." },
    { title: "الاحتفاظ بالبيانات", body: "نحتفظ بالمعلومات للفترة الضرورية فقط." },
    { title: "روابط الطرف الثالث", body: "قد يرتبط موقعنا بمواقع طرف ثالث." },
    { title: "خصوصية الأطفال", body: "خدماتنا غير موجهة للأطفال دون 13 عامًا." },
    { title: "خياراتك", body: "يمكنك طلب مراجعة معلوماتك أو حذفها." },
    { title: "تغييرات هذه السياسة", body: "قد نحدّث هذه السياسة من وقت لآخر." },
    { title: "اتصل بنا", body: "للاستفسار، راسلنا على hello@noxusware.com." },
  ],
};

const es: Legal = {
  terms: [
    { title: "Aceptación de los términos", body: "Al usar el sitio y los servicios de NoxusWare aceptas estos términos." },
    { title: "Descripción de los servicios", body: "NoxusWare ofrece estrategia con IA, automatización de marketing y desarrollo web." },
    { title: "Uso de los servicios", body: "Aceptas usar nuestros servicios solo con fines legales." },
    { title: "Propiedad intelectual", body: "Todo el contenido de este sitio pertenece a NoxusWare." },
    { title: "Enlaces de terceros", body: "Nuestro sitio puede contener enlaces a terceros." },
    { title: "Exención de garantías", body: "Nuestros servicios se ofrecen \"tal cual\"." },
    { title: "Limitación de responsabilidad", body: "NoxusWare no será responsable de daños indirectos." },
    { title: "Ley aplicable", body: "Estos términos se rigen por las leyes donde opera NoxusWare." },
    { title: "Cambios en los términos", body: "Podemos actualizar estos términos periódicamente." },
    { title: "Contáctanos", body: "Escríbenos a hello@noxusware.com." },
  ],
  privacy: [
    { title: "Información que recopilamos", body: "Al contactarnos podemos recopilar tu nombre, correo y teléfono." },
    { title: "Cómo usamos la información", body: "Usamos la información para responder y mejorar los servicios." },
    { title: "Compartir información", body: "No vendemos tu información personal." },
    { title: "Cookies y seguimiento", body: "Nuestro sitio puede usar cookies." },
    { title: "Seguridad de los datos", body: "Tomamos medidas para proteger tu información." },
    { title: "Retención de datos", body: "Conservamos la información solo el tiempo necesario." },
    { title: "Enlaces de terceros", body: "Nuestro sitio puede enlazar a sitios de terceros." },
    { title: "Privacidad infantil", body: "Nuestros servicios no son para menores de 13 años." },
    { title: "Tus opciones", body: "Puedes solicitar revisar o eliminar tu información." },
    { title: "Cambios en esta política", body: "Podemos actualizar esta política periódicamente." },
    { title: "Contáctanos", body: "Escríbenos a hello@noxusware.com." },
  ],
};

const fr: Legal = {
  terms: [
    { title: "Acceptation des conditions", body: "En utilisant le site et les services de NoxusWare, vous acceptez ces conditions." },
    { title: "Description des services", body: "NoxusWare propose stratégie IA, automatisation marketing et développement web." },
    { title: "Utilisation des services", body: "Vous acceptez d'utiliser nos services à des fins légales uniquement." },
    { title: "Propriété intellectuelle", body: "Tout le contenu de ce site appartient à NoxusWare." },
    { title: "Liens tiers", body: "Notre site peut contenir des liens vers des tiers." },
    { title: "Exclusion de garanties", body: "Nos services sont fournis « tels quels »." },
    { title: "Limitation de responsabilité", body: "NoxusWare n'est pas responsable des dommages indirects." },
    { title: "Droit applicable", body: "Ces conditions sont régies par les lois où NoxusWare opère." },
    { title: "Modification des conditions", body: "Nous pouvons mettre à jour ces conditions." },
    { title: "Contactez-nous", body: "Écrivez-nous à hello@noxusware.com." },
  ],
  privacy: [
    { title: "Informations collectées", body: "En nous contactant, nous pouvons recueillir votre nom, email et téléphone." },
    { title: "Utilisation des informations", body: "Nous utilisons les informations pour répondre et améliorer nos services." },
    { title: "Partage des informations", body: "Nous ne vendons pas vos informations personnelles." },
    { title: "Cookies et suivi", body: "Notre site peut utiliser des cookies." },
    { title: "Sécurité des données", body: "Nous prenons des mesures pour protéger vos informations." },
    { title: "Conservation des données", body: "Nous conservons les informations le temps nécessaire." },
    { title: "Liens tiers", body: "Notre site peut renvoyer vers des sites tiers." },
    { title: "Confidentialité des enfants", body: "Nos services ne visent pas les moins de 13 ans." },
    { title: "Vos choix", body: "Vous pouvez demander à consulter ou supprimer vos informations." },
    { title: "Modification de cette politique", body: "Nous pouvons mettre à jour cette politique." },
    { title: "Contactez-nous", body: "Écrivez-nous à hello@noxusware.com." },
  ],
};

const legal: Record<Lang, Legal> = { en, hi, mr, gu, zh, ja, ar, es, fr };

export function getLegal(lang: Lang): Legal {
  return legal[lang] ?? en;
}
