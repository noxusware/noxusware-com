import type { Lang } from "@/lib/i18n";

/** Section order for each document. The ids are also the jump links, the same in every language. */
const termsIds = [
  "acceptance",
  "services",
  "use",
  "intellectual-property",
  "third-party-links",
  "warranties",
  "liability",
  "governing-law",
  "changes",
  "questions",
] as const;

const privacyIds = [
  "information-we-collect",
  "how-we-use-it",
  "sharing",
  "cookies-and-storage",
  "security",
  "retention",
  "third-party-links",
  "children",
  "your-choices",
  "changes",
  "questions",
] as const;

/** Title and text. A blank line (\n\n) in the text starts a new paragraph. */
type Entry = [title: string, body: string];

type Legal = {
  onThisPage: string;
  terms: Record<(typeof termsIds)[number], Entry>;
  privacy: Record<(typeof privacyIds)[number], Entry>;
};

export type LegalSection = { id: string; title: string; paragraphs: string[] };

/* English is the original. Change it first, then make the same change in every language. */
const en: Legal = {
  onThisPage: "On this page",
  terms: {
    acceptance: ["Acceptance of Terms", "By accessing or using Noxusware's website and services, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services."],
    services: ["Description of Services", "Noxusware provides AI-powered strategy, marketing automation, website development, and related services. We may update, modify, or discontinue any part of our services at any time without prior notice."],
    use: ["Use of Services", "You agree to use our website and services only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment of the services."],
    "intellectual-property": ["Intellectual Property", "All content, branding, logos, and materials on this website are owned by Noxusware or its licensors and are protected by applicable intellectual property laws. You may not copy, reproduce, or reuse them without prior written permission."],
    "third-party-links": ["Third-Party Links", "Our website may contain links to third-party websites or services that we do not own or control. We are not responsible for the content, privacy practices, or availability of those third-party services."],
    warranties: ["Disclaimer of Warranties", "Our services are provided on an \"as is\" and \"as available\" basis without warranties of any kind, whether express or implied."],
    liability: ["Limitation of Liability", "To the fullest extent permitted by law, Noxusware shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our services."],
    "governing-law": ["Governing Law", "These Terms & Conditions are governed by and construed in accordance with the laws of the jurisdiction in which Noxusware operates."],
    changes: ["Changes to Terms", "We may update these Terms & Conditions from time to time. Continued use of the website after changes are posted means you accept the updated terms."],
    questions: ["Contact Us", "If you have any questions about these Terms & Conditions, please contact us at hello@noxusware.com."],
  },
  privacy: {
    "information-we-collect": ["Information We Collect", "We may collect information you provide directly, such as your name, email address, phone number, company name, and inquiry details when you contact us or use our services.\n\nThe inquiry form asks for your name, your email address and a message. Your company name and phone number are optional."],
    "how-we-use-it": ["How We Use Information", "We use the information to respond to inquiries, provide and improve our services, personalize your experience, and communicate with you about relevant updates and offers."],
    sharing: ["Sharing of Information", "We do not sell your personal information. We may share information with trusted service providers who help us operate our website and deliver our services, and when required by law.\n\nGoogle is one of these providers. When you send the inquiry form, what you entered goes through Google Apps Script and is saved in a Google Sheet.\n\nThe inquiry page also shows a map from Google Maps. When the map loads, your browser connects to Google, which receives technical information such as your IP address and may use its own cookies. Google's own privacy policy applies to that."],
    "cookies-and-storage": ["Cookies and Tracking", "Our website may use cookies and similar technologies to improve your experience and analyze usage. You can control cookies through your browser settings.\n\nIf you change the language or the light or dark theme, your browser saves that choice in its local storage so the site can use it on your next visit. It stays on your device until you clear the site's data in your browser.\n\nIf you use the login or registration page, your browser keeps a note that you are logged in, and the name you registered with, in its session storage. These are normally removed when you close the tab."],
    security: ["Data Security", "We take reasonable measures to protect your information from unauthorized access, disclosure, or loss. However, no method of transmission over the internet is completely secure."],
    retention: ["Data Retention", "We retain personal information only for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required by law."],
    "third-party-links": ["Third-Party Links", "Our website may link to third-party websites that have their own privacy practices. We are not responsible for the content or privacy practices of those sites."],
    children: ["Children's Privacy", "Our services are not directed to children under the age of 13, and we do not knowingly collect personal information from children."],
    "your-choices": ["Your Choices", "You may contact us to review, update, or request deletion of your personal information, subject to legal requirements. You may also opt out of marketing communications at any time."],
    changes: ["Changes to This Policy", "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date."],
    questions: ["Contact Us", "If you have any questions about this Privacy Policy, please contact us at hello@noxusware.com."],
  },
};

const hi: Legal = {
  onThisPage: "इस पेज पर",
  terms: {
    acceptance: ["शर्तों की स्वीकृति", "Noxusware की वेबसाइट और सेवाओं को एक्सेस करके या उनका उपयोग करके आप इन नियमों और शर्तों से बंधने के लिए सहमत होते हैं। यदि आप इन शर्तों के किसी भी हिस्से से सहमत नहीं हैं, तो कृपया हमारी सेवाओं का उपयोग न करें।"],
    services: ["सेवाओं का विवरण", "Noxusware AI-संचालित रणनीति, मार्केटिंग ऑटोमेशन, वेबसाइट डेवलपमेंट और संबंधित सेवाएँ प्रदान करता है। हम अपनी सेवाओं के किसी भी हिस्से को किसी भी समय, बिना पूर्व सूचना के, अपडेट कर सकते हैं, बदल सकते हैं या बंद कर सकते हैं।"],
    use: ["सेवाओं का उपयोग", "आप सहमत हैं कि हमारी वेबसाइट और सेवाओं का उपयोग केवल वैध उद्देश्यों के लिए करेंगे, और इस तरह करेंगे कि दूसरों के अधिकारों का उल्लंघन न हो और सेवाओं का उपयोग करने या उनका लाभ लेने में उन्हें कोई रुकावट न आए।"],
    "intellectual-property": ["बौद्धिक संपदा", "इस वेबसाइट की सभी सामग्री, ब्रांडिंग, लोगो और अन्य सामग्रियाँ Noxusware या उसके लाइसेंसदाताओं के स्वामित्व में हैं और लागू बौद्धिक संपदा कानूनों द्वारा संरक्षित हैं। पूर्व लिखित अनुमति के बिना आप उनकी नकल, पुनरुत्पादन या पुनः उपयोग नहीं कर सकते।"],
    "third-party-links": ["तृतीय-पक्ष लिंक", "हमारी वेबसाइट में ऐसी तृतीय-पक्ष वेबसाइटों या सेवाओं के लिंक हो सकते हैं जो हमारे स्वामित्व या नियंत्रण में नहीं हैं। उन तृतीय-पक्ष सेवाओं की सामग्री, गोपनीयता प्रथाओं या उपलब्धता के लिए हम ज़िम्मेदार नहीं हैं।"],
    warranties: ["वारंटी का अस्वीकरण", "हमारी सेवाएँ “जैसी हैं” और “जैसी उपलब्ध हैं” के आधार पर प्रदान की जाती हैं, बिना किसी भी प्रकार की वारंटी के, चाहे वह स्पष्ट हो या निहित।"],
    liability: ["दायित्व की सीमा", "कानून द्वारा अनुमत अधिकतम सीमा तक, हमारी सेवाओं के आपके उपयोग से उत्पन्न या उससे संबंधित किसी भी अप्रत्यक्ष, आकस्मिक, विशेष, परिणामी या दंडात्मक हर्जाने के लिए Noxusware उत्तरदायी नहीं होगा।"],
    "governing-law": ["शासी कानून", "ये नियम और शर्तें उस क्षेत्राधिकार के कानूनों द्वारा शासित होती हैं और उन्हीं के अनुसार समझी जाएँगी, जिसमें Noxusware काम करता है।"],
    changes: ["शर्तों में बदलाव", "हम समय-समय पर इन नियमों और शर्तों को अपडेट कर सकते हैं। बदलाव पोस्ट होने के बाद वेबसाइट का उपयोग जारी रखने का अर्थ है कि आप अपडेट की गई शर्तें स्वीकार करते हैं।"],
    questions: ["संपर्क करें", "यदि इन नियमों और शर्तों के बारे में आपके कोई प्रश्न हैं, तो कृपया हमसे hello@noxusware.com पर संपर्क करें।"],
  },
  privacy: {
    "information-we-collect": ["हम कौन सी जानकारी एकत्र करते हैं", "जब आप हमसे संपर्क करते हैं या हमारी सेवाओं का उपयोग करते हैं, तो हम वह जानकारी एकत्र कर सकते हैं जो आप सीधे देते हैं, जैसे आपका नाम, ईमेल पता, फ़ोन नंबर, कंपनी का नाम और पूछताछ का विवरण।\n\nपूछताछ फ़ॉर्म में आपका नाम, ईमेल पता और एक संदेश मांगा जाता है। कंपनी का नाम और फ़ोन नंबर देना वैकल्पिक है।"],
    "how-we-use-it": ["हम जानकारी का उपयोग कैसे करते हैं", "हम इस जानकारी का उपयोग पूछताछ का जवाब देने, अपनी सेवाएँ प्रदान करने और उन्हें बेहतर बनाने, आपके अनुभव को आपके अनुरूप बनाने और प्रासंगिक अपडेट व ऑफर के बारे में आपसे संवाद करने के लिए करते हैं।"],
    sharing: ["जानकारी साझा करना", "हम आपकी व्यक्तिगत जानकारी नहीं बेचते हैं। हम जानकारी उन विश्वसनीय सेवा प्रदाताओं के साथ साझा कर सकते हैं जो हमारी वेबसाइट चलाने और हमारी सेवाएँ देने में मदद करते हैं, और तब भी जब कानून के अनुसार यह आवश्यक हो।\n\nGoogle इन प्रदाताओं में से एक है। जब आप पूछताछ फ़ॉर्म भेजते हैं, तो आपकी भरी हुई जानकारी Google Apps Script से होकर जाती है और एक Google Sheet में सहेजी जाती है।\n\nपूछताछ पेज पर Google Maps का एक नक्शा भी दिखता है। नक्शा लोड होने पर आपका ब्राउज़र Google से जुड़ता है। Google को आपके IP पते जैसी तकनीकी जानकारी मिलती है और वह अपनी कुकीज़ का उपयोग कर सकता है। इस पर Google की अपनी गोपनीयता नीति लागू होती है।"],
    "cookies-and-storage": ["कुकीज़ और ट्रैकिंग", "हमारी वेबसाइट आपके अनुभव को बेहतर बनाने और उपयोग का विश्लेषण करने के लिए कुकीज़ और इसी तरह की तकनीकों का उपयोग कर सकती है। आप अपने ब्राउज़र की सेटिंग से कुकीज़ को नियंत्रित कर सकते हैं।\n\nयदि आप भाषा या लाइट/डार्क थीम बदलते हैं, तो आपका ब्राउज़र उस पसंद को अपने लोकल स्टोरेज में सहेजता है, ताकि अगली बार आने पर साइट उसका उपयोग कर सके। जब तक आप ब्राउज़र में इस साइट का डेटा नहीं हटाते, यह आपके डिवाइस पर रहती है।\n\nयदि आप लॉगिन या रजिस्ट्रेशन पेज का उपयोग करते हैं, तो आपका ब्राउज़र अपने सेशन स्टोरेज में यह दर्ज रखता है कि आप लॉग इन हैं, और वह नाम भी जिससे आपने रजिस्टर किया। टैब बंद करने पर ये आम तौर पर हट जाते हैं।"],
    security: ["डेटा सुरक्षा", "हम आपकी जानकारी को अनधिकृत एक्सेस, प्रकटीकरण या हानि से बचाने के लिए उचित उपाय करते हैं। फिर भी, इंटरनेट पर डेटा भेजने का कोई भी तरीका पूरी तरह सुरक्षित नहीं है।"],
    retention: ["डेटा कितने समय तक रखा जाता है", "हम व्यक्तिगत जानकारी केवल उतने समय तक रखते हैं जितना इस नीति में बताए गए उद्देश्यों को पूरा करने के लिए आवश्यक है, जब तक कि कानून के अनुसार उसे अधिक समय तक रखना ज़रूरी न हो।"],
    "third-party-links": ["तृतीय-पक्ष लिंक", "हमारी वेबसाइट में ऐसी तृतीय-पक्ष वेबसाइटों के लिंक हो सकते हैं जिनकी अपनी गोपनीयता प्रथाएँ हैं। उन साइटों की सामग्री या गोपनीयता प्रथाओं के लिए हम ज़िम्मेदार नहीं हैं।"],
    children: ["बच्चों की गोपनीयता", "हमारी सेवाएँ 13 वर्ष से कम उम्र के बच्चों के लिए नहीं हैं, और हम जानबूझकर बच्चों से व्यक्तिगत जानकारी एकत्र नहीं करते हैं।"],
    "your-choices": ["आपके विकल्प", "कानूनी आवश्यकताओं के अधीन, आप अपनी व्यक्तिगत जानकारी की समीक्षा करने, उसे अपडेट करने या उसे हटाने का अनुरोध करने के लिए हमसे संपर्क कर सकते हैं। आप किसी भी समय मार्केटिंग संदेश पाना बंद भी कर सकते हैं।"],
    changes: ["इस नीति में बदलाव", "हम समय-समय पर इस गोपनीयता नीति को अपडेट कर सकते हैं। बदलाव इसी पेज पर, प्रभावी होने की नई तारीख के साथ पोस्ट किए जाएँगे।"],
    questions: ["संपर्क करें", "यदि इस गोपनीयता नीति के बारे में आपके कोई प्रश्न हैं, तो कृपया हमसे hello@noxusware.com पर संपर्क करें।"],
  },
};

const mr: Legal = {
  onThisPage: "या पेजवर",
  terms: {
    acceptance: ["अटींची स्वीकृती", "Noxusware ची वेबसाइट आणि सेवा पाहून किंवा वापरून तुम्ही या अटी व शर्तींना बांधील राहण्यास सहमती देता. या अटींच्या कोणत्याही भागाशी तुम्ही सहमत नसल्यास, कृपया आमच्या सेवा वापरू नका."],
    services: ["सेवांचे वर्णन", "Noxusware AI-चालित रणनीती, मार्केटिंग ऑटोमेशन, वेबसाइट डेव्हलपमेंट आणि संबंधित सेवा पुरवते. आम्ही आमच्या सेवांचा कोणताही भाग कधीही, पूर्वसूचना न देता, अपडेट करू शकतो, बदलू शकतो किंवा बंद करू शकतो."],
    use: ["सेवांचा वापर", "तुम्ही आमची वेबसाइट आणि सेवा फक्त कायदेशीर उद्देशांसाठी वापराल, आणि इतरांच्या हक्कांचे उल्लंघन होणार नाही किंवा त्यांना सेवा वापरण्यात व त्यांचा लाभ घेण्यात अडथळा येणार नाही अशा प्रकारे वापराल, यास तुम्ही सहमत आहात."],
    "intellectual-property": ["बौद्धिक संपदा", "या वेबसाइटवरील सर्व मजकूर, ब्रँडिंग, लोगो आणि साहित्य Noxusware किंवा त्याच्या परवानादात्यांच्या मालकीचे आहे आणि लागू बौद्धिक संपदा कायद्यांनुसार संरक्षित आहे. पूर्व लेखी परवानगीशिवाय तुम्ही त्याची नक्कल, पुनरुत्पादन किंवा पुनर्वापर करू शकत नाही."],
    "third-party-links": ["तृतीय-पक्ष दुवे", "आमच्या वेबसाइटवर अशा तृतीय-पक्ष वेबसाइट्स किंवा सेवांचे दुवे असू शकतात ज्या आमच्या मालकीच्या किंवा नियंत्रणाखाली नाहीत. त्या तृतीय-पक्ष सेवांचा मजकूर, गोपनीयता पद्धती किंवा उपलब्धता यासाठी आम्ही जबाबदार नाही."],
    warranties: ["हमीचा अस्वीकार", "आमच्या सेवा “जशा आहेत” आणि “जशा उपलब्ध आहेत” या तत्त्वावर, स्पष्ट किंवा गर्भित अशा कोणत्याही प्रकारच्या हमीशिवाय पुरवल्या जातात."],
    liability: ["दायित्वाची मर्यादा", "कायद्याने परवानगी दिलेल्या कमाल मर्यादेपर्यंत, तुमच्या आमच्या सेवांच्या वापरामुळे उद्भवणाऱ्या किंवा त्याच्याशी संबंधित कोणत्याही अप्रत्यक्ष, आनुषंगिक, विशेष, परिणामी किंवा दंडात्मक नुकसानभरपाईसाठी Noxusware जबाबदार राहणार नाही."],
    "governing-law": ["लागू कायदा", "Noxusware ज्या अधिकारक्षेत्रात कार्यरत आहे तेथील कायदे या अटी व शर्तींना लागू होतात आणि त्यांचा अर्थ त्याच कायद्यांनुसार लावला जाईल."],
    changes: ["अटींमध्ये बदल", "आम्ही या अटी व शर्ती वेळोवेळी अपडेट करू शकतो. बदल पोस्ट झाल्यानंतर वेबसाइटचा वापर सुरू ठेवणे म्हणजे तुम्ही अपडेट केलेल्या अटी स्वीकारता."],
    questions: ["संपर्क करा", "या अटी व शर्तींबद्दल तुमचे काही प्रश्न असल्यास, कृपया आमच्याशी hello@noxusware.com वर संपर्क साधा."],
  },
  privacy: {
    "information-we-collect": ["आम्ही कोणती माहिती गोळा करतो", "तुम्ही आमच्याशी संपर्क साधता किंवा आमच्या सेवा वापरता तेव्हा तुम्ही थेट दिलेली माहिती आम्ही गोळा करू शकतो, जसे तुमचे नाव, ईमेल पत्ता, फोन नंबर, कंपनीचे नाव आणि चौकशीचा तपशील.\n\nचौकशी फॉर्ममध्ये तुमचे नाव, ईमेल पत्ता आणि संदेश विचारला जातो. कंपनीचे नाव आणि फोन नंबर देणे ऐच्छिक आहे."],
    "how-we-use-it": ["आम्ही माहिती कशी वापरतो", "चौकशीला उत्तर देण्यासाठी, आमच्या सेवा पुरवण्यासाठी व सुधारण्यासाठी, तुमचा अनुभव तुमच्यानुसार करण्यासाठी आणि संबंधित अपडेट्स व ऑफरबद्दल तुमच्याशी संवाद साधण्यासाठी आम्ही ही माहिती वापरतो."],
    sharing: ["माहिती शेअर करणे", "आम्ही तुमची वैयक्तिक माहिती विकत नाही. आमची वेबसाइट चालवण्यास आणि आमच्या सेवा देण्यास मदत करणाऱ्या विश्वासार्ह सेवा पुरवठादारांसोबत, तसेच कायद्याने आवश्यक असेल तेव्हा, आम्ही माहिती शेअर करू शकतो.\n\nGoogle हा या पुरवठादारांपैकी एक आहे. तुम्ही चौकशी फॉर्म पाठवता तेव्हा तुम्ही भरलेली माहिती Google Apps Script मधून जाते आणि एका Google Sheet मध्ये सेव्ह होते.\n\nचौकशी पेजवर Google Maps चा नकाशाही दिसतो. नकाशा लोड होताना तुमचा ब्राउझर Google शी जोडला जातो. Google ला तुमच्या IP पत्त्यासारखी तांत्रिक माहिती मिळते आणि ते स्वतःच्या कुकीज वापरू शकते. त्याला Google चे स्वतःचे गोपनीयता धोरण लागू होते."],
    "cookies-and-storage": ["कुकीज आणि ट्रॅकिंग", "तुमचा अनुभव सुधारण्यासाठी आणि वापराचे विश्लेषण करण्यासाठी आमची वेबसाइट कुकीज आणि तत्सम तंत्रज्ञान वापरू शकते. तुम्ही तुमच्या ब्राउझरच्या सेटिंगमधून कुकीज नियंत्रित करू शकता.\n\nतुम्ही भाषा किंवा लाइट/डार्क थीम बदलल्यास, तुमचा ब्राउझर ती निवड त्याच्या लोकल स्टोरेजमध्ये सेव्ह करतो, म्हणजे पुढच्या भेटीत साइट ती वापरू शकते. तुम्ही ब्राउझरमधून या साइटचा डेटा काढेपर्यंत ती तुमच्या डिव्हाइसवर राहते.\n\nतुम्ही लॉगिन किंवा नोंदणी पेज वापरल्यास, तुम्ही लॉग इन आहात ही नोंद आणि नोंदणी करताना दिलेले नाव तुमचा ब्राउझर त्याच्या सेशन स्टोरेजमध्ये ठेवतो. टॅब बंद केल्यावर ते सहसा काढून टाकले जाते."],
    security: ["डेटा सुरक्षा", "अनधिकृत प्रवेश, प्रकटीकरण किंवा हानीपासून तुमच्या माहितीचे संरक्षण करण्यासाठी आम्ही वाजवी उपाययोजना करतो. तरीही, इंटरनेटवरून माहिती पाठवण्याची कोणतीही पद्धत पूर्णपणे सुरक्षित नसते."],
    retention: ["डेटा किती काळ ठेवला जातो", "या धोरणात सांगितलेले उद्देश पूर्ण करण्यासाठी आवश्यक असेल तेवढाच काळ आम्ही वैयक्तिक माहिती ठेवतो, मात्र कायद्यानुसार ती अधिक काळ ठेवणे आवश्यक असल्यास अपवाद असतो."],
    "third-party-links": ["तृतीय-पक्ष दुवे", "आमच्या वेबसाइटवर स्वतःच्या गोपनीयता पद्धती असलेल्या तृतीय-पक्ष वेबसाइट्सचे दुवे असू शकतात. त्या साइट्सचा मजकूर किंवा गोपनीयता पद्धतींसाठी आम्ही जबाबदार नाही."],
    children: ["मुलांची गोपनीयता", "आमच्या सेवा 13 वर्षांखालील मुलांसाठी नाहीत, आणि आम्ही जाणूनबुजून मुलांकडून वैयक्तिक माहिती गोळा करत नाही."],
    "your-choices": ["तुमचे पर्याय", "कायदेशीर आवश्यकतांच्या अधीन राहून, तुमची वैयक्तिक माहिती पाहण्यासाठी, अपडेट करण्यासाठी किंवा ती हटवण्याची विनंती करण्यासाठी तुम्ही आमच्याशी संपर्क साधू शकता. तुम्ही कधीही मार्केटिंग संदेश घेणे बंदही करू शकता."],
    changes: ["या धोरणात बदल", "आम्ही हे गोपनीयता धोरण वेळोवेळी अपडेट करू शकतो. बदल याच पेजवर, लागू होण्याच्या नवीन तारखेसह पोस्ट केले जातील."],
    questions: ["संपर्क करा", "या गोपनीयता धोरणाबद्दल तुमचे काही प्रश्न असल्यास, कृपया आमच्याशी hello@noxusware.com वर संपर्क साधा."],
  },
};

const gu: Legal = {
  onThisPage: "આ પેજ પર",
  terms: {
    acceptance: ["શરતોની સ્વીકૃતિ", "Noxusware ની વેબસાઇટ અને સેવાઓને ઍક્સેસ કરીને અથવા તેનો ઉપયોગ કરીને તમે આ નિયમો અને શરતોથી બંધાવા સંમત થાઓ છો. જો તમે આ શરતોના કોઈ પણ ભાગ સાથે સંમત ન હો, તો કૃપા કરીને અમારી સેવાઓનો ઉપયોગ કરશો નહીં."],
    services: ["સેવાઓનું વર્ણન", "Noxusware AI-સંચાલિત વ્યૂહરચના, માર્કેટિંગ ઓટોમેશન, વેબસાઇટ ડેવલપમેન્ટ અને સંબંધિત સેવાઓ પૂરી પાડે છે. અમે અમારી સેવાઓના કોઈ પણ ભાગને કોઈ પણ સમયે, આગોતરી સૂચના વિના, અપડેટ કરી શકીએ છીએ, બદલી શકીએ છીએ અથવા બંધ કરી શકીએ છીએ."],
    use: ["સેવાઓનો ઉપયોગ", "તમે સંમત થાઓ છો કે અમારી વેબસાઇટ અને સેવાઓનો ઉપયોગ માત્ર કાયદેસર હેતુઓ માટે કરશો, અને એવી રીતે કરશો કે અન્ય લોકોના અધિકારોનો ભંગ ન થાય અથવા સેવાઓના તેમના ઉપયોગ અને લાભમાં અવરોધ ન આવે."],
    "intellectual-property": ["બૌદ્ધિક સંપત્તિ", "આ વેબસાઇટ પરની બધી સામગ્રી, બ્રાન્ડિંગ, લોગો અને અન્ય સાહિત્ય Noxusware અથવા તેના લાઇસન્સ આપનારાઓની માલિકીનું છે અને લાગુ પડતા બૌદ્ધિક સંપત્તિ કાયદાઓ દ્વારા સુરક્ષિત છે. આગોતરી લેખિત પરવાનગી વિના તમે તેની નકલ, પુનઃઉત્પાદન કે ફરી ઉપયોગ કરી શકતા નથી."],
    "third-party-links": ["તૃતીય-પક્ષ લિંક્સ", "અમારી વેબસાઇટમાં એવી તૃતીય-પક્ષ વેબસાઇટ્સ અથવા સેવાઓની લિંક્સ હોઈ શકે છે જે અમારી માલિકી કે નિયંત્રણ હેઠળ નથી. તે તૃતીય-પક્ષ સેવાઓની સામગ્રી, ગોપનીયતા પ્રથાઓ અથવા ઉપલબ્ધતા માટે અમે જવાબદાર નથી."],
    warranties: ["વોરંટીનો અસ્વીકાર", "અમારી સેવાઓ “જેમ છે તેમ” અને “જેમ ઉપલબ્ધ છે તેમ” ના ધોરણે, સ્પષ્ટ કે ગર્ભિત કોઈ પણ પ્રકારની વોરંટી વિના પૂરી પાડવામાં આવે છે."],
    liability: ["જવાબદારીની મર્યાદા", "કાયદા દ્વારા માન્ય મહત્તમ મર્યાદા સુધી, અમારી સેવાઓના તમારા ઉપયોગથી ઉદ્ભવતા અથવા તેને સંબંધિત કોઈ પણ પરોક્ષ, આકસ્મિક, વિશેષ, પરિણામી અથવા દંડાત્મક નુકસાન માટે Noxusware જવાબદાર રહેશે નહીં."],
    "governing-law": ["લાગુ પડતો કાયદો", "આ નિયમો અને શરતો Noxusware જે અધિકારક્ષેત્રમાં કાર્યરત છે તેના કાયદાઓ દ્વારા સંચાલિત છે અને તે મુજબ તેનું અર્થઘટન કરવામાં આવશે."],
    changes: ["શરતોમાં ફેરફાર", "અમે આ નિયમો અને શરતોને સમયાંતરે અપડેટ કરી શકીએ છીએ. ફેરફારો પોસ્ટ થયા પછી વેબસાઇટનો ઉપયોગ ચાલુ રાખવાનો અર્થ એ છે કે તમે અપડેટ થયેલી શરતો સ્વીકારો છો."],
    questions: ["સંપર્ક કરો", "જો આ નિયમો અને શરતો વિશે તમને કોઈ પ્રશ્ન હોય, તો કૃપા કરીને hello@noxusware.com પર અમારો સંપર્ક કરો."],
  },
  privacy: {
    "information-we-collect": ["અમે કઈ માહિતી એકત્રિત કરીએ છીએ", "તમે અમારો સંપર્ક કરો અથવા અમારી સેવાઓનો ઉપયોગ કરો ત્યારે તમે સીધી આપેલી માહિતી અમે એકત્રિત કરી શકીએ છીએ, જેમ કે તમારું નામ, ઇમેઇલ સરનામું, ફોન નંબર, કંપનીનું નામ અને પૂછપરછની વિગતો.\n\nપૂછપરછ ફોર્મમાં તમારું નામ, ઇમેઇલ સરનામું અને સંદેશ માંગવામાં આવે છે. કંપનીનું નામ અને ફોન નંબર આપવા વૈકલ્પિક છે."],
    "how-we-use-it": ["અમે માહિતીનો ઉપયોગ કેવી રીતે કરીએ છીએ", "અમે આ માહિતીનો ઉપયોગ પૂછપરછનો જવાબ આપવા, અમારી સેવાઓ પૂરી પાડવા અને સુધારવા, તમારા અનુભવને તમારા અનુરૂપ બનાવવા અને સંબંધિત અપડેટ્સ તથા ઑફર્સ વિશે તમારી સાથે વાતચીત કરવા માટે કરીએ છીએ."],
    sharing: ["માહિતી શેર કરવી", "અમે તમારી વ્યક્તિગત માહિતી વેચતા નથી. અમારી વેબસાઇટ ચલાવવામાં અને અમારી સેવાઓ પહોંચાડવામાં મદદ કરતા વિશ્વસનીય સેવા પ્રદાતાઓ સાથે, અને કાયદા મુજબ જરૂરી હોય ત્યારે, અમે માહિતી શેર કરી શકીએ છીએ.\n\nGoogle આ પ્રદાતાઓમાંનું એક છે. તમે પૂછપરછ ફોર્મ મોકલો ત્યારે તમે ભરેલી માહિતી Google Apps Script મારફતે જાય છે અને એક Google Sheet માં સાચવવામાં આવે છે.\n\nપૂછપરછ પેજ પર Google Maps નો નકશો પણ દેખાય છે. નકશો લોડ થાય ત્યારે તમારું બ્રાઉઝર Google સાથે જોડાય છે. Google ને તમારા IP સરનામા જેવી તકનીકી માહિતી મળે છે અને તે પોતાની કૂકીઝનો ઉપયોગ કરી શકે છે. તેને Google ની પોતાની ગોપનીયતા નીતિ લાગુ પડે છે."],
    "cookies-and-storage": ["કૂકીઝ અને ટ્રેકિંગ", "તમારો અનુભવ સુધારવા અને વપરાશનું વિશ્લેષણ કરવા અમારી વેબસાઇટ કૂકીઝ અને તેના જેવી ટેક્નોલોજીનો ઉપયોગ કરી શકે છે. તમે તમારા બ્રાઉઝરના સેટિંગ્સ દ્વારા કૂકીઝને નિયંત્રિત કરી શકો છો.\n\nજો તમે ભાષા અથવા લાઇટ/ડાર્ક થીમ બદલો, તો તમારું બ્રાઉઝર તે પસંદગીને પોતાના લોકલ સ્ટોરેજમાં સાચવે છે, જેથી તમારી આગલી મુલાકાતે સાઇટ તેનો ઉપયોગ કરી શકે. તમે બ્રાઉઝરમાંથી આ સાઇટનો ડેટા સાફ ન કરો ત્યાં સુધી તે તમારા ડિવાઇસ પર રહે છે.\n\nજો તમે લોગિન અથવા રજિસ્ટ્રેશન પેજનો ઉપયોગ કરો, તો તમારું બ્રાઉઝર તમે લૉગ ઇન છો તેની નોંધ અને તમે રજિસ્ટર કરતી વખતે આપેલું નામ પોતાના સેશન સ્ટોરેજમાં રાખે છે. તમે ટૅબ બંધ કરો ત્યારે તે સામાન્ય રીતે દૂર થઈ જાય છે."],
    security: ["ડેટા સુરક્ષા", "તમારી માહિતીને અનધિકૃત ઍક્સેસ, જાહેર થવા અથવા ગુમ થવાથી બચાવવા અમે વાજબી પગલાં લઈએ છીએ. જોકે, ઇન્ટરનેટ પર માહિતી મોકલવાની કોઈ પણ પદ્ધતિ સંપૂર્ણપણે સુરક્ષિત નથી."],
    retention: ["ડેટા કેટલો સમય રાખવામાં આવે છે", "અમે વ્યક્તિગત માહિતી આ નીતિમાં જણાવેલા હેતુઓ પૂરા કરવા માટે જરૂરી હોય તેટલા જ સમય સુધી રાખીએ છીએ, સિવાય કે કાયદા મુજબ તેને વધુ સમય રાખવી જરૂરી હોય."],
    "third-party-links": ["તૃતીય-પક્ષ લિંક્સ", "અમારી વેબસાઇટમાં પોતાની ગોપનીયતા પ્રથાઓ ધરાવતી તૃતીય-પક્ષ વેબસાઇટ્સની લિંક્સ હોઈ શકે છે. તે સાઇટ્સની સામગ્રી અથવા ગોપનીયતા પ્રથાઓ માટે અમે જવાબદાર નથી."],
    children: ["બાળકોની ગોપનીયતા", "અમારી સેવાઓ 13 વર્ષથી નાની ઉંમરના બાળકો માટે નથી, અને અમે જાણી જોઈને બાળકો પાસેથી વ્યક્તિગત માહિતી એકત્રિત કરતા નથી."],
    "your-choices": ["તમારા વિકલ્પો", "કાનૂની આવશ્યકતાઓને આધીન, તમારી વ્યક્તિગત માહિતીની સમીક્ષા કરવા, તેને અપડેટ કરવા અથવા તેને કાઢી નાખવાની વિનંતી કરવા તમે અમારો સંપર્ક કરી શકો છો. તમે કોઈ પણ સમયે માર્કેટિંગ સંદેશા મેળવવાનું બંધ પણ કરી શકો છો."],
    changes: ["આ નીતિમાં ફેરફાર", "અમે આ ગોપનીયતા નીતિને સમયાંતરે અપડેટ કરી શકીએ છીએ. ફેરફારો આ પેજ પર, અમલમાં આવવાની નવી તારીખ સાથે પોસ્ટ કરવામાં આવશે."],
    questions: ["સંપર્ક કરો", "જો આ ગોપનીયતા નીતિ વિશે તમને કોઈ પ્રશ્ન હોય, તો કૃપા કરીને hello@noxusware.com પર અમારો સંપર્ક કરો."],
  },
};

const zh: Legal = {
  onThisPage: "本页内容",
  terms: {
    acceptance: ["条款接受", "访问或使用 Noxusware 的网站和服务，即表示您同意受本条款与条件的约束。如果您不同意其中任何部分，请不要使用我们的服务。"],
    services: ["服务说明", "Noxusware 提供 AI 驱动的策略、营销自动化、网站开发及相关服务。我们可能随时更新、修改或终止服务的任何部分，恕不事先通知。"],
    use: ["服务使用", "您同意仅将我们的网站和服务用于合法目的，且使用方式不得侵犯他人权利，也不得限制他人使用和享受这些服务。"],
    "intellectual-property": ["知识产权", "本网站上的所有内容、品牌标识、徽标和材料均归 Noxusware 或其许可方所有，并受适用的知识产权法律保护。未经事先书面许可，您不得复制、转载或再次使用。"],
    "third-party-links": ["第三方链接", "我们的网站可能包含指向第三方网站或服务的链接，这些网站或服务并非由我们拥有或控制。对于这些第三方服务的内容、隐私做法或可用性，我们不承担责任。"],
    warranties: ["免责声明", "我们的服务按“现状”和“现有”基础提供，不作任何明示或默示的保证。"],
    liability: ["责任限制", "在法律允许的最大范围内，对于因您使用我们的服务而产生或与之相关的任何间接、附带、特殊、后果性或惩罚性损害赔偿，Noxusware 概不负责。"],
    "governing-law": ["适用法律", "本条款与条件受 Noxusware 运营所在司法管辖区的法律管辖，并依其解释。"],
    changes: ["条款变更", "我们可能不时更新本条款与条件。变更发布后继续使用本网站，即表示您接受更新后的条款。"],
    questions: ["联系我们", "如果您对本条款与条件有任何疑问，请通过 hello@noxusware.com 联系我们。"],
  },
  privacy: {
    "information-we-collect": ["我们收集的信息", "当您联系我们或使用我们的服务时，我们可能收集您直接提供的信息，例如您的姓名、电子邮箱、电话号码、公司名称和咨询详情。\n\n咨询表单要求填写您的姓名、电子邮箱和留言。公司名称和电话号码为选填项。"],
    "how-we-use-it": ["我们如何使用信息", "我们使用这些信息来回复咨询、提供和改进服务、为您提供个性化体验，并就相关更新和优惠与您沟通。"],
    sharing: ["信息共享", "我们不出售您的个人信息。我们可能与帮助我们运营网站和提供服务的可信服务商共享信息，也可能在法律要求时共享信息。\n\nGoogle 是其中一家服务商。当您提交咨询表单时，您填写的内容会经由 Google Apps Script 传输，并保存在 Google 表格中。\n\n咨询页面还显示来自 Google 地图的地图。地图加载时，您的浏览器会连接到 Google。Google 会收到您的 IP 地址等技术信息，并可能使用自己的 Cookie。这部分适用 Google 自己的隐私政策。"],
    "cookies-and-storage": ["Cookie 和追踪", "我们的网站可能使用 Cookie 和类似技术来改善您的体验并分析使用情况。您可以通过浏览器设置来控制 Cookie。\n\n如果您更改语言或浅色、深色主题，浏览器会将该选择保存在本地存储中，以便您下次访问时网站继续使用。在您清除浏览器中本网站的数据之前，它会一直保留在您的设备上。\n\n如果您使用登录或注册页面，浏览器会在会话存储中保留您已登录的标记，以及您注册时填写的姓名。关闭标签页后，这些内容通常会被删除。"],
    security: ["数据安全", "我们采取合理措施保护您的信息，防止未经授权的访问、披露或丢失。但是，没有任何一种互联网传输方式是完全安全的。"],
    retention: ["数据保留", "我们仅在实现本政策所述目的所需的时间内保留个人信息，除非法律要求更长的保留期限。"],
    "third-party-links": ["第三方链接", "我们的网站可能链接到第三方网站，这些网站有各自的隐私做法。对于这些网站的内容或隐私做法，我们不承担责任。"],
    children: ["儿童隐私", "我们的服务不面向 13 岁以下儿童，我们也不会在知情的情况下收集儿童的个人信息。"],
    "your-choices": ["您的选择", "在符合法律要求的前提下，您可以联系我们查看、更新或请求删除您的个人信息。您也可以随时选择不再接收营销信息。"],
    changes: ["本政策变更", "我们可能不时更新本隐私政策。变更将发布在本页面，并注明更新后的生效日期。"],
    questions: ["联系我们", "如果您对本隐私政策有任何疑问，请通过 hello@noxusware.com 联系我们。"],
  },
};

const ja: Legal = {
  onThisPage: "このページの内容",
  terms: {
    acceptance: ["規約への同意", "Noxusware のウェブサイトおよびサービスにアクセスまたは利用することにより、お客様は本利用規約に拘束されることに同意したものとみなされます。本規約のいずれかの部分に同意いただけない場合は、当社サービスを利用しないでください。"],
    services: ["サービスの内容", "Noxusware は、AI を活用した戦略立案、マーケティングの自動化、ウェブサイト開発、および関連サービスを提供します。当社は、事前の通知なく、いつでもサービスの一部または全部を更新、変更、または終了する場合があります。"],
    use: ["サービスの利用", "お客様は、当社のウェブサイトおよびサービスを合法的な目的にのみ、また他者の権利を侵害せず、他者によるサービスの利用や享受を妨げない方法で利用することに同意するものとします。"],
    "intellectual-property": ["知的財産", "本ウェブサイト上のすべてのコンテンツ、ブランド表示、ロゴ、および資料は、Noxusware またはそのライセンサーが所有し、適用される知的財産法によって保護されています。事前の書面による許可なく、複製、転載、または再利用することはできません。"],
    "third-party-links": ["第三者へのリンク", "当社のウェブサイトには、当社が所有または管理していない第三者のウェブサイトやサービスへのリンクが含まれる場合があります。当社は、それら第三者サービスの内容、プライバシーの取り扱い、または利用可能性について責任を負いません。"],
    warranties: ["保証の否認", "当社サービスは「現状のまま」かつ「提供可能な限度」で提供され、明示または黙示を問わず、いかなる種類の保証も行いません。"],
    liability: ["責任の制限", "法律で認められる最大限の範囲において、Noxusware は、お客様による当社サービスの利用に起因または関連する間接的、付随的、特別、結果的、または懲罰的損害について、一切の責任を負いません。"],
    "governing-law": ["準拠法", "本利用規約は、Noxusware が事業を行う法域の法律に準拠し、それに従って解釈されます。"],
    changes: ["規約の変更", "当社は、本利用規約を随時更新する場合があります。変更の掲載後もウェブサイトの利用を続けた場合、更新後の規約に同意したことになります。"],
    questions: ["お問い合わせ", "本利用規約についてご質問がある場合は、hello@noxusware.com までご連絡ください。"],
  },
  privacy: {
    "information-we-collect": ["収集する情報", "お客様が当社に連絡する際、または当社サービスを利用する際に、氏名、メールアドレス、電話番号、会社名、お問い合わせ内容など、お客様が直接提供する情報を収集する場合があります。\n\nお問い合わせフォームでは、氏名、メールアドレス、メッセージの入力をお願いしています。会社名と電話番号の入力は任意です。"],
    "how-we-use-it": ["情報の利用方法", "当社は、お問い合わせへの対応、サービスの提供と改善、お客様に合わせた体験の提供、および関連する最新情報や特典のご案内のために情報を利用します。"],
    sharing: ["情報の共有", "当社がお客様の個人情報を販売することはありません。ウェブサイトの運営やサービスの提供を支援する信頼できるサービス提供者と共有する場合、および法律で求められる場合に、情報を共有することがあります。\n\nGoogle はこうした提供者の一つです。お問い合わせフォームを送信すると、入力内容は Google Apps Script を経由し、Google スプレッドシートに保存されます。\n\nお問い合わせページには Google マップの地図も表示されます。地図が読み込まれると、お客様のブラウザが Google に接続します。Google は IP アドレスなどの技術情報を受け取り、独自の Cookie を使用する場合があります。これには Google のプライバシーポリシーが適用されます。"],
    "cookies-and-storage": ["Cookie とトラッキング", "当社のウェブサイトは、体験の向上と利用状況の分析のために、Cookie および類似の技術を使用する場合があります。Cookie はブラウザの設定で管理できます。\n\n言語、またはライト・ダークのテーマを変更すると、次回の訪問時にも使えるように、ブラウザがその選択をローカルストレージに保存します。ブラウザで当サイトのデータを消去するまで、お使いの端末に残ります。\n\nログインページまたは登録ページを利用すると、ログイン中であることを示す記録と、登録時に入力した氏名が、ブラウザのセッションストレージに保存されます。通常、タブを閉じると削除されます。"],
    security: ["データの安全", "当社は、不正なアクセス、開示、または紛失からお客様の情報を保護するため、合理的な措置を講じています。ただし、インターネット上の送信方法で完全に安全なものはありません。"],
    retention: ["データの保持", "当社は、法律でより長い保持期間が求められる場合を除き、本ポリシーに記載された目的を果たすために必要な期間に限り、個人情報を保持します。"],
    "third-party-links": ["第三者へのリンク", "当社のウェブサイトは、独自のプライバシーの取り扱いを定める第三者のウェブサイトへリンクする場合があります。当社は、それらのサイトの内容やプライバシーの取り扱いについて責任を負いません。"],
    children: ["子どものプライバシー", "当社サービスは 13 歳未満の子どもを対象としておらず、当社が子どもの個人情報を故意に収集することはありません。"],
    "your-choices": ["お客様の選択", "法律上の要件に従うことを条件に、お客様は当社に連絡し、ご自身の個人情報の確認、更新、または削除を依頼できます。また、マーケティングに関する連絡の受け取りはいつでも停止できます。"],
    changes: ["本ポリシーの変更", "当社は、本プライバシーポリシーを随時更新する場合があります。変更は、更新後の発効日とともにこのページに掲載します。"],
    questions: ["お問い合わせ", "本プライバシーポリシーについてご質問がある場合は、hello@noxusware.com までご連絡ください。"],
  },
};

const ar: Legal = {
  onThisPage: "في هذه الصفحة",
  terms: {
    acceptance: ["قبول الشروط", "بدخولك إلى موقع Noxusware وخدماتها أو استخدامك لها، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، فيرجى عدم استخدام خدماتنا."],
    services: ["وصف الخدمات", "تقدم Noxusware خدمات الاستراتيجية المدعومة بالذكاء الاصطناعي وأتمتة التسويق وتطوير المواقع والخدمات ذات الصلة. ويجوز لنا تحديث أي جزء من خدماتنا أو تعديله أو إيقافه في أي وقت دون إشعار مسبق."],
    use: ["استخدام الخدمات", "توافق على استخدام موقعنا وخدماتنا لأغراض مشروعة فقط، وبطريقة لا تنتهك حقوق الآخرين ولا تقيّد استخدامهم للخدمات أو انتفاعهم بها."],
    "intellectual-property": ["الملكية الفكرية", "جميع المحتويات والعلامات التجارية والشعارات والمواد الموجودة على هذا الموقع مملوكة لـ Noxusware أو للجهات المرخِّصة لها، وهي محمية بموجب قوانين الملكية الفكرية المعمول بها. ولا يجوز لك نسخها أو إعادة إنتاجها أو إعادة استخدامها دون إذن كتابي مسبق."],
    "third-party-links": ["روابط الأطراف الثالثة", "قد يحتوي موقعنا على روابط لمواقع أو خدمات تابعة لأطراف ثالثة لا نملكها ولا نتحكم فيها. ولا نتحمل المسؤولية عن محتوى تلك الخدمات أو ممارسات الخصوصية لديها أو مدى توفرها."],
    warranties: ["إخلاء المسؤولية عن الضمانات", "تُقدَّم خدماتنا «كما هي» و«حسب توفرها» دون أي ضمانات من أي نوع، صريحة كانت أو ضمنية."],
    liability: ["تحديد المسؤولية", "إلى أقصى حد يسمح به القانون، لا تتحمل Noxusware المسؤولية عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية تنشأ عن استخدامك لخدماتنا أو تتعلق به."],
    "governing-law": ["القانون الحاكم", "تخضع هذه الشروط والأحكام لقوانين الولاية القضائية التي تعمل فيها Noxusware وتُفسَّر وفقًا لها."],
    changes: ["تغييرات الشروط", "قد نحدّث هذه الشروط والأحكام من وقت لآخر. واستمرارك في استخدام الموقع بعد نشر التغييرات يعني قبولك للشروط المحدَّثة."],
    questions: ["اتصل بنا", "إذا كانت لديك أي أسئلة حول هذه الشروط والأحكام، فيرجى التواصل معنا عبر hello@noxusware.com."],
  },
  privacy: {
    "information-we-collect": ["المعلومات التي نجمعها", "قد نجمع المعلومات التي تقدمها مباشرة عند التواصل معنا أو استخدام خدماتنا، مثل اسمك وعنوان بريدك الإلكتروني ورقم هاتفك واسم شركتك وتفاصيل استفسارك.\n\nيطلب نموذج الاستفسار اسمك وعنوان بريدك الإلكتروني ورسالة. أما اسم الشركة ورقم الهاتف فاختياريان."],
    "how-we-use-it": ["كيف نستخدم المعلومات", "نستخدم المعلومات للرد على الاستفسارات، وتقديم خدماتنا وتحسينها، وتخصيص تجربتك، والتواصل معك بشأن التحديثات والعروض ذات الصلة."],
    sharing: ["مشاركة المعلومات", "لا نبيع معلوماتك الشخصية. وقد نشارك المعلومات مع مقدمي خدمات موثوقين يساعدوننا في تشغيل موقعنا وتقديم خدماتنا، وعندما يقتضي القانون ذلك.\n\nGoogle من مقدمي الخدمات هؤلاء. فعند إرسال نموذج الاستفسار، تمر البيانات التي أدخلتها عبر Google Apps Script وتُحفظ في جدول بيانات Google.\n\nتعرض صفحة الاستفسار أيضًا خريطة من خرائط Google. وعند تحميل الخريطة، يتصل متصفحك بـ Google التي تتلقى معلومات تقنية مثل عنوان IP الخاص بك، وقد تستخدم ملفات تعريف ارتباط خاصة بها. وتسري على ذلك سياسة الخصوصية الخاصة بـ Google."],
    "cookies-and-storage": ["ملفات تعريف الارتباط والتتبع", "قد يستخدم موقعنا ملفات تعريف الارتباط وتقنيات مشابهة لتحسين تجربتك وتحليل الاستخدام. ويمكنك التحكم في ملفات تعريف الارتباط من إعدادات متصفحك.\n\nإذا غيّرت اللغة أو المظهر الفاتح أو الداكن، يحفظ متصفحك هذا الاختيار في التخزين المحلي كي يستخدمه الموقع في زيارتك التالية. ويبقى على جهازك إلى أن تمسح بيانات الموقع من متصفحك.\n\nإذا استخدمت صفحة تسجيل الدخول أو إنشاء الحساب، يحتفظ متصفحك في تخزين الجلسة بإشارة إلى أنك سجلت الدخول وبالاسم الذي سجلت به. وعادةً ما تُحذف هذه البيانات عند إغلاق علامة التبويب."],
    security: ["أمن البيانات", "نتخذ إجراءات معقولة لحماية معلوماتك من الوصول غير المصرح به أو الإفصاح عنها أو فقدانها. ومع ذلك، لا توجد وسيلة نقل عبر الإنترنت آمنة تمامًا."],
    retention: ["الاحتفاظ بالبيانات", "نحتفظ بالمعلومات الشخصية فقط للمدة اللازمة لتحقيق الأغراض الموضحة في هذه السياسة، ما لم يفرض القانون مدة احتفاظ أطول."],
    "third-party-links": ["روابط الأطراف الثالثة", "قد يتضمن موقعنا روابط لمواقع تابعة لأطراف ثالثة لها ممارسات خصوصية خاصة بها. ولا نتحمل المسؤولية عن محتوى تلك المواقع أو ممارسات الخصوصية لديها."],
    children: ["خصوصية الأطفال", "خدماتنا غير موجهة للأطفال دون سن 13 عامًا، ولا نجمع معلومات شخصية من الأطفال عن علم."],
    "your-choices": ["خياراتك", "يمكنك التواصل معنا لمراجعة معلوماتك الشخصية أو تحديثها أو طلب حذفها، مع مراعاة المتطلبات القانونية. ويمكنك أيضًا إلغاء تلقي الرسائل التسويقية في أي وقت."],
    changes: ["تغييرات هذه السياسة", "قد نحدّث سياسة الخصوصية هذه من وقت لآخر. وستُنشر التغييرات في هذه الصفحة مع تاريخ سريان محدَّث."],
    questions: ["اتصل بنا", "إذا كانت لديك أي أسئلة حول سياسة الخصوصية هذه، فيرجى التواصل معنا عبر hello@noxusware.com."],
  },
};

const es: Legal = {
  onThisPage: "En esta página",
  terms: {
    acceptance: ["Aceptación de los términos", "Al acceder al sitio web y a los servicios de Noxusware o utilizarlos, aceptas quedar vinculado por estos Términos y condiciones. Si no estás de acuerdo con alguna parte de estos términos, no utilices nuestros servicios."],
    services: ["Descripción de los servicios", "Noxusware ofrece estrategia con IA, automatización de marketing, desarrollo web y servicios relacionados. Podemos actualizar, modificar o interrumpir cualquier parte de nuestros servicios en cualquier momento y sin previo aviso."],
    use: ["Uso de los servicios", "Aceptas utilizar nuestro sitio web y nuestros servicios solo con fines lícitos y de una manera que no infrinja los derechos de otras personas ni limite su uso y disfrute de los servicios."],
    "intellectual-property": ["Propiedad intelectual", "Todos los contenidos, elementos de marca, logotipos y materiales de este sitio web pertenecen a Noxusware o a sus licenciantes y están protegidos por las leyes de propiedad intelectual aplicables. No puedes copiarlos, reproducirlos ni reutilizarlos sin permiso previo por escrito."],
    "third-party-links": ["Enlaces de terceros", "Nuestro sitio web puede contener enlaces a sitios web o servicios de terceros que no son de nuestra propiedad ni están bajo nuestro control. No somos responsables del contenido, las prácticas de privacidad ni la disponibilidad de esos servicios de terceros."],
    warranties: ["Exención de garantías", "Nuestros servicios se prestan «tal cual» y «según disponibilidad», sin garantías de ningún tipo, ya sean expresas o implícitas."],
    liability: ["Limitación de responsabilidad", "En la máxima medida permitida por la ley, Noxusware no será responsable de ningún daño indirecto, incidental, especial, consecuente o punitivo que surja del uso que hagas de nuestros servicios o esté relacionado con él."],
    "governing-law": ["Ley aplicable", "Estos Términos y condiciones se rigen por las leyes de la jurisdicción en la que opera Noxusware y se interpretan de acuerdo con ellas."],
    changes: ["Cambios en los términos", "Podemos actualizar estos Términos y condiciones de vez en cuando. Si sigues utilizando el sitio web después de que se publiquen los cambios, aceptas los términos actualizados."],
    questions: ["Contáctanos", "Si tienes alguna pregunta sobre estos Términos y condiciones, escríbenos a hello@noxusware.com."],
  },
  privacy: {
    "information-we-collect": ["Información que recopilamos", "Podemos recopilar la información que nos das directamente, como tu nombre, correo electrónico, número de teléfono, nombre de la empresa y los detalles de tu consulta, cuando te pones en contacto con nosotros o utilizas nuestros servicios.\n\nEl formulario de consulta pide tu nombre, tu correo electrónico y un mensaje. El nombre de la empresa y el número de teléfono son opcionales."],
    "how-we-use-it": ["Cómo usamos la información", "Usamos la información para responder a las consultas, prestar y mejorar nuestros servicios, personalizar tu experiencia y comunicarnos contigo sobre novedades y ofertas relevantes."],
    sharing: ["Compartir información", "No vendemos tu información personal. Podemos compartir información con proveedores de servicios de confianza que nos ayudan a operar nuestro sitio web y a prestar nuestros servicios, y cuando la ley lo exija.\n\nGoogle es uno de estos proveedores. Cuando envías el formulario de consulta, los datos que escribiste pasan por Google Apps Script y se guardan en una hoja de cálculo de Google.\n\nLa página de consulta también muestra un mapa de Google Maps. Cuando se carga el mapa, tu navegador se conecta con Google, que recibe información técnica como tu dirección IP y puede usar sus propias cookies. A eso se le aplica la política de privacidad de Google."],
    "cookies-and-storage": ["Cookies y seguimiento", "Nuestro sitio web puede usar cookies y tecnologías similares para mejorar tu experiencia y analizar el uso. Puedes controlar las cookies en la configuración de tu navegador.\n\nSi cambias el idioma o el tema claro u oscuro, tu navegador guarda esa elección en su almacenamiento local para que el sitio la use en tu próxima visita. Permanece en tu dispositivo hasta que borres los datos del sitio en tu navegador.\n\nSi usas la página de inicio de sesión o de registro, tu navegador conserva en su almacenamiento de sesión una indicación de que has iniciado sesión y el nombre con el que te registraste. Normalmente se eliminan al cerrar la pestaña."],
    security: ["Seguridad de los datos", "Tomamos medidas razonables para proteger tu información frente al acceso no autorizado, la divulgación o la pérdida. Sin embargo, ningún método de transmisión por internet es completamente seguro."],
    retention: ["Conservación de los datos", "Conservamos la información personal solo durante el tiempo necesario para cumplir los fines descritos en esta política, salvo que la ley exija un plazo de conservación más largo."],
    "third-party-links": ["Enlaces de terceros", "Nuestro sitio web puede enlazar a sitios web de terceros que tienen sus propias prácticas de privacidad. No somos responsables del contenido ni de las prácticas de privacidad de esos sitios."],
    children: ["Privacidad infantil", "Nuestros servicios no están dirigidos a menores de 13 años y no recopilamos información personal de niños a sabiendas."],
    "your-choices": ["Tus opciones", "Puedes ponerte en contacto con nosotros para revisar, actualizar o solicitar la eliminación de tu información personal, con sujeción a los requisitos legales. También puedes dejar de recibir comunicaciones de marketing en cualquier momento."],
    changes: ["Cambios en esta política", "Podemos actualizar esta Política de privacidad de vez en cuando. Los cambios se publicarán en esta página con la nueva fecha de entrada en vigor."],
    questions: ["Contáctanos", "Si tienes alguna pregunta sobre esta Política de privacidad, escríbenos a hello@noxusware.com."],
  },
};

const fr: Legal = {
  onThisPage: "Sur cette page",
  terms: {
    acceptance: ["Acceptation des conditions", "En accédant au site web et aux services de Noxusware ou en les utilisant, vous acceptez d’être lié par les présentes Conditions générales. Si vous n’acceptez pas une partie de ces conditions, veuillez ne pas utiliser nos services."],
    services: ["Description des services", "Noxusware propose des services de stratégie assistée par l’IA, d’automatisation du marketing, de développement de sites web et des services connexes. Nous pouvons mettre à jour, modifier ou interrompre toute partie de nos services à tout moment et sans préavis."],
    use: ["Utilisation des services", "Vous acceptez d’utiliser notre site web et nos services uniquement à des fins licites et d’une manière qui ne porte pas atteinte aux droits d’autrui et ne restreint pas leur utilisation ou leur jouissance des services."],
    "intellectual-property": ["Propriété intellectuelle", "L’ensemble des contenus, éléments de marque, logos et supports présents sur ce site web appartiennent à Noxusware ou à ses concédants de licence et sont protégés par les lois applicables en matière de propriété intellectuelle. Vous ne pouvez pas les copier, les reproduire ni les réutiliser sans autorisation écrite préalable."],
    "third-party-links": ["Liens vers des tiers", "Notre site web peut contenir des liens vers des sites web ou des services tiers que nous ne possédons pas et ne contrôlons pas. Nous ne sommes pas responsables du contenu, des pratiques de confidentialité ni de la disponibilité de ces services tiers."],
    warranties: ["Exclusion de garanties", "Nos services sont fournis « en l’état » et « selon disponibilité », sans garantie d’aucune sorte, expresse ou implicite."],
    liability: ["Limitation de responsabilité", "Dans toute la mesure permise par la loi, Noxusware ne pourra être tenue responsable des dommages indirects, accessoires, spéciaux, consécutifs ou punitifs découlant de votre utilisation de nos services ou liés à celle-ci."],
    "governing-law": ["Droit applicable", "Les présentes Conditions générales sont régies par les lois de la juridiction dans laquelle Noxusware exerce ses activités et interprétées conformément à celles-ci."],
    changes: ["Modification des conditions", "Nous pouvons mettre à jour les présentes Conditions générales de temps à autre. Si vous continuez à utiliser le site web après la publication des modifications, vous acceptez les conditions mises à jour."],
    questions: ["Contactez-nous", "Pour toute question sur les présentes Conditions générales, écrivez-nous à hello@noxusware.com."],
  },
  privacy: {
    "information-we-collect": ["Informations que nous recueillons", "Nous pouvons recueillir les informations que vous nous fournissez directement, comme votre nom, votre adresse e-mail, votre numéro de téléphone, le nom de votre entreprise et les détails de votre demande, lorsque vous nous contactez ou utilisez nos services.\n\nLe formulaire de contact demande votre nom, votre adresse e-mail et un message. Le nom de l’entreprise et le numéro de téléphone sont facultatifs."],
    "how-we-use-it": ["Utilisation des informations", "Nous utilisons ces informations pour répondre aux demandes, fournir et améliorer nos services, personnaliser votre expérience et vous informer des nouveautés et des offres pertinentes."],
    sharing: ["Partage des informations", "Nous ne vendons pas vos informations personnelles. Nous pouvons partager des informations avec des prestataires de confiance qui nous aident à exploiter notre site web et à fournir nos services, ainsi que lorsque la loi l’exige.\n\nGoogle est l’un de ces prestataires. Lorsque vous envoyez le formulaire de contact, les données saisies passent par Google Apps Script et sont enregistrées dans une feuille de calcul Google Sheets.\n\nLa page de contact affiche aussi une carte Google Maps. Lorsque la carte se charge, votre navigateur se connecte à Google, qui reçoit des informations techniques comme votre adresse IP et peut utiliser ses propres cookies. La politique de confidentialité de Google s’applique alors."],
    "cookies-and-storage": ["Cookies et suivi", "Notre site web peut utiliser des cookies et des technologies similaires pour améliorer votre expérience et analyser l’utilisation du site. Vous pouvez gérer les cookies dans les paramètres de votre navigateur.\n\nSi vous changez la langue ou le thème clair ou sombre, votre navigateur enregistre ce choix dans son stockage local afin que le site l’utilise lors de votre prochaine visite. Il reste sur votre appareil jusqu’à ce que vous effaciez les données du site dans votre navigateur.\n\nSi vous utilisez la page de connexion ou d’inscription, votre navigateur conserve dans son stockage de session une indication que vous êtes connecté et le nom utilisé lors de l’inscription. Ces données sont normalement supprimées à la fermeture de l’onglet."],
    security: ["Sécurité des données", "Nous prenons des mesures raisonnables pour protéger vos informations contre l’accès non autorisé, la divulgation ou la perte. Toutefois, aucun mode de transmission sur Internet n’est totalement sûr."],
    retention: ["Conservation des données", "Nous conservons les informations personnelles uniquement pendant la durée nécessaire aux finalités décrites dans cette politique, sauf si la loi impose une durée de conservation plus longue."],
    "third-party-links": ["Liens vers des tiers", "Notre site web peut renvoyer vers des sites web tiers qui ont leurs propres pratiques de confidentialité. Nous ne sommes pas responsables du contenu ni des pratiques de confidentialité de ces sites."],
    children: ["Confidentialité des enfants", "Nos services ne s’adressent pas aux enfants de moins de 13 ans et nous ne recueillons pas sciemment d’informations personnelles auprès d’enfants."],
    "your-choices": ["Vos choix", "Vous pouvez nous contacter pour consulter ou mettre à jour vos informations personnelles, ou pour en demander la suppression, sous réserve des exigences légales. Vous pouvez aussi vous désinscrire des communications marketing à tout moment."],
    changes: ["Modification de cette politique", "Nous pouvons mettre à jour cette Politique de confidentialité de temps à autre. Les modifications seront publiées sur cette page avec une nouvelle date d’entrée en vigueur."],
    questions: ["Contactez-nous", "Pour toute question sur cette Politique de confidentialité, écrivez-nous à hello@noxusware.com."],
  },
};

const legal: Record<Lang, Legal> = { en, hi, mr, gu, zh, ja, ar, es, fr };

const toSection = (id: string, [title, body]: Entry): LegalSection => ({
  id,
  title,
  paragraphs: body.split("\n\n"),
});

export function getLegal(lang: Lang) {
  const { onThisPage, terms, privacy } = legal[lang];
  return {
    onThisPage,
    terms: termsIds.map((id) => toSection(id, terms[id])),
    privacy: privacyIds.map((id) => toSection(id, privacy[id])),
  };
}
