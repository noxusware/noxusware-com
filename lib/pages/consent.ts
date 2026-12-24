import type { Lang } from "@/lib/i18n";

type Text = {
  title: string;
  body: string;
  accept: string;
  decline: string;
  /** Footer link that asks again. */
  settings: string;
  /** Paragraph on the privacy page. */
  privacy: string;
};

const text: Record<Lang, Text> = {
  en: {
    title: "May we count visits?",
    body: "Google Analytics would set cookies to show us which pages people read. We do not use it for ads.",
    accept: "Accept",
    decline: "Decline",
    settings: "Cookie settings",
    privacy: "We use Google Analytics only if you accept it. It then sets cookies and sends Google technical details such as the pages you open, your approximate location and your device. We use this to see which pages are useful, not for advertising. We never send Google Analytics what you write in the form. You can change your choice at any time under “Cookie settings” at the bottom of every page.",
  },
  hi: {
    title: "क्या हम विज़िट गिन सकते हैं?",
    body: "Google Analytics कुकीज़ लगाकर हमें बताएगा कि लोग कौन से पेज पढ़ते हैं। हम इसका उपयोग विज्ञापनों के लिए नहीं करते।",
    accept: "स्वीकार करें",
    decline: "अस्वीकार करें",
    settings: "कुकी सेटिंग",
    privacy: "हम Google Analytics का उपयोग केवल तब करते हैं जब आप इसे स्वीकार करते हैं। तब यह कुकीज़ लगाता है और Google को तकनीकी जानकारी भेजता है, जैसे आपके खोले हुए पेज, आपका अनुमानित स्थान और आपका डिवाइस। हम इसका उपयोग यह देखने के लिए करते हैं कि कौन से पेज काम के हैं, विज्ञापन के लिए नहीं। फ़ॉर्म में लिखी आपकी बातें हम Google Analytics को कभी नहीं भेजते। आप हर पेज के नीचे “कुकी सेटिंग” में अपनी पसंद कभी भी बदल सकते हैं।",
  },
  mr: {
    title: "आम्ही भेटी मोजू का?",
    body: "लोक कोणती पेजेस वाचतात हे दाखवण्यासाठी Google Analytics कुकीज वापरेल. आम्ही त्याचा वापर जाहिरातींसाठी करत नाही.",
    accept: "स्वीकारा",
    decline: "नाकारा",
    settings: "कुकी सेटिंग",
    privacy: "तुम्ही स्वीकारले तरच आम्ही Google Analytics वापरतो. तेव्हा ते कुकीज ठेवते आणि तुम्ही उघडलेली पेजेस, तुमचे अंदाजे ठिकाण आणि तुमचे डिव्हाइस अशी तांत्रिक माहिती Google ला पाठवते. कोणती पेजेस उपयोगी आहेत हे पाहण्यासाठी आम्ही ती वापरतो, जाहिरातींसाठी नाही. तुम्ही फॉर्ममध्ये लिहिलेले आम्ही Google Analytics ला कधीही पाठवत नाही. प्रत्येक पेजच्या तळाशी “कुकी सेटिंग” मध्ये तुम्ही तुमची निवड कधीही बदलू शकता.",
  },
  gu: {
    title: "અમે મુલાકાતો ગણી શકીએ?",
    body: "લોકો કયાં પેજ વાંચે છે તે બતાવવા Google Analytics કૂકીઝ મૂકશે. અમે તેનો ઉપયોગ જાહેરાતો માટે કરતા નથી.",
    accept: "સ્વીકારો",
    decline: "નકારો",
    settings: "કૂકી સેટિંગ્સ",
    privacy: "તમે સ્વીકારો તો જ અમે Google Analytics વાપરીએ છીએ. ત્યારે તે કૂકીઝ મૂકે છે અને તમે ખોલેલાં પેજ, તમારું અંદાજિત સ્થાન અને તમારું ડિવાઇસ જેવી તકનીકી માહિતી Googleને મોકલે છે. કયાં પેજ ઉપયોગી છે તે જોવા અમે તે વાપરીએ છીએ, જાહેરાત માટે નહીં. તમે ફોર્મમાં લખેલું અમે Google Analyticsને ક્યારેય મોકલતા નથી. દરેક પેજની નીચે “કૂકી સેટિંગ્સ”માં તમે તમારી પસંદગી ગમે ત્યારે બદલી શકો છો.",
  },
  zh: {
    title: "可以统计访问量吗？",
    body: "Google Analytics 会设置 Cookie，让我们了解哪些页面有人阅读。我们不会将其用于广告。",
    accept: "接受",
    decline: "拒绝",
    settings: "Cookie 设置",
    privacy: "只有在您接受后，我们才会使用 Google Analytics。届时它会设置 Cookie，并向 Google 发送技术信息，例如您打开的页面、大致位置和设备。我们用这些信息了解哪些页面有用，而不用于广告。我们绝不会把您在表单中填写的内容发送给 Google Analytics。您可以随时在每个页面底部的“Cookie 设置”中更改选择。",
  },
  ja: {
    title: "アクセス数を計測してもよろしいですか？",
    body: "Google AnalyticsがCookieを設定し、どのページが読まれているかを知らせてくれます。広告には使いません。",
    accept: "同意する",
    decline: "同意しない",
    settings: "Cookieの設定",
    privacy: "Google Analyticsは、同意いただいた場合にのみ使用します。その際はCookieが設定され、開いたページ、おおよその場所、端末などの技術情報がGoogleに送られます。どのページが役立っているかを知るために使い、広告には使いません。フォームに入力された内容をGoogle Analyticsに送ることは決してありません。選択は各ページ下部の「Cookieの設定」からいつでも変更できます。",
  },
  ar: {
    title: "هل تسمح لنا بإحصاء الزيارات؟",
    body: "إذا وافقت، فسيضع Google Analytics ملفات تعريف ارتباط ليبيّن لنا الصفحات التي يقرؤها الناس. ولا نستخدمه للإعلانات.",
    accept: "قبول",
    decline: "رفض",
    settings: "إعدادات ملفات تعريف الارتباط",
    privacy: "لا نستخدم Google Analytics إلا إذا وافقت عليه. عندها يضع ملفات تعريف ارتباط ويرسل إلى Google معلومات تقنية مثل الصفحات التي تفتحها وموقعك التقريبي وجهازك. نستخدم ذلك لمعرفة الصفحات المفيدة، لا للإعلانات. ولا نرسل أبدًا إلى Google Analytics ما تكتبه في النموذج. يمكنك تغيير اختيارك في أي وقت من «إعدادات ملفات تعريف الارتباط» أسفل كل صفحة.",
  },
  es: {
    title: "¿Podemos contar las visitas?",
    body: "Google Analytics usaría cookies para mostrarnos qué páginas se leen. No lo usamos para anuncios.",
    accept: "Aceptar",
    decline: "Rechazar",
    settings: "Ajustes de cookies",
    privacy: "Solo usamos Google Analytics si lo aceptas. En ese caso instala cookies y envía a Google datos técnicos, como las páginas que abres, tu ubicación aproximada y tu dispositivo. Lo usamos para saber qué páginas son útiles, no para publicidad. Nunca enviamos a Google Analytics lo que escribes en el formulario. Puedes cambiar tu elección cuando quieras en «Ajustes de cookies», al final de cada página.",
  },
  fr: {
    title: "Pouvons-nous compter les visites ?",
    body: "Google Analytics déposerait des cookies pour nous montrer quelles pages sont lues. Nous ne l’utilisons pas pour la publicité.",
    accept: "Accepter",
    decline: "Refuser",
    settings: "Réglages des cookies",
    privacy: "Nous n’utilisons Google Analytics que si vous l’acceptez. Il dépose alors des cookies et envoie à Google des données techniques, comme les pages ouvertes, votre position approximative et votre appareil. Cela nous sert à savoir quelles pages sont utiles, pas à faire de la publicité. Nous n’envoyons jamais à Google Analytics ce que vous écrivez dans le formulaire. Vous pouvez changer d’avis à tout moment dans « Réglages des cookies », en bas de chaque page.",
  },
};

export const getConsentText = (lang: Lang) => text[lang];
