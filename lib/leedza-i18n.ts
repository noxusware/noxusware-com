import type { Lang } from "@/lib/i18n";
import { leedzaEn, type LeedzaCopy } from "@/lib/leedza";

/** Translations of `leedzaEn`. Change them together with the English. */
const copy: Record<Lang, LeedzaCopy> = {
  en: leedzaEn,

  hi: {
    byline: "Leedza, Noxusware का उत्पाद",
    hero: {
      title: "आपके हर उत्पाद के लिए एक मार्केटिंग योजना।",
      sub: "Leedza आपकी वेबसाइट पढ़ता है, पता लगाता है कि आप क्या बेचते हैं, और हर उत्पाद या सेवा के लिए 3 महीने की योजना लिखता है। आप देखते हैं कि क्या पोस्ट करना है, कौन से विज्ञापन चलाने हैं और बजट कैसे बाँटना है।",
      secondary: "देखें यह कैसे काम करता है",
      note: "मुफ़्त योजना। कार्ड की ज़रूरत नहीं।",
    },
    how: {
      title: "Leedza कैसे काम करता है",
      steps: [
        { title: "शुरुआत आपकी वेबसाइट से होती है।", body: "Leedza आपके उत्पादों और सेवाओं की सूची बनाता है और साइज़ व रंगों को एक साथ रखता है। जो गलत है उसे आप ठीक करते हैं और जो छूटा है उसे जोड़ते हैं, जैसे इसे कौन खरीदता है।" },
        { title: "फिर आपको पता होता है कि हर हफ़्ते क्या करना है।", body: "हर पोस्ट और विज्ञापन का एक दिन, एक विषय और एक छोटा ब्रीफ़ होता है। कुछ अलग चाहिए? अपने शब्दों में कहें, बदलाव देखें और पसंद आए तभी रखें।" },
        { title: "आपकी मंज़ूरी के बिना कुछ इस्तेमाल नहीं होता।", body: "Leedza अगले दो हफ़्तों के कैप्शन लिखता है और इमेज बनाता है। हर एक को मंज़ूर करें या दोबारा बनवाएँ।" },
      ],
    },
    get: {
      title: "हर उत्पाद के लिए आपको क्या मिलता है",
      items: [
        { title: "तारीख़ वाले पोस्ट", body: "तीन महीने के पोस्ट, हर एक के दिन, विषय और ब्रीफ़ के साथ।" },
        { title: "विज्ञापन", body: "Google और Meta पर कौन से विज्ञापन चलाने हैं, किसके लिए और उनमें क्या लिखना है।" },
        { title: "हर महीने का बजट", body: "आपका अपना बजट, तीन महीनों और विज्ञापन की जगहों में बँटा हुआ।" },
        { title: "लक्ष्य", body: "आपके बजट, कीमत और मार्जिन से निकाले गए, ताकि आप जानें कि अच्छा महीना कैसा होता है।" },
        { title: "इमेज और वीडियो", body: "आपके पोस्ट और विज्ञापनों के लिए बनाए गए। इनमें क्रेडिट लगते हैं और बटन पहले लागत दिखाता है।" },
        { title: "साझा करने लायक योजना", body: "मंज़ूरी के लिए लिंक भेजें, PDF डाउनलोड करें या योजना को अपने कैलेंडर में जोड़ें।" },
      ],
    },
    where: {
      title: "यह किनके साथ काम करता है",
      items: [
        { title: "आपकी वेबसाइट", body: "Shopify और WooCommerce स्टोर, और दूसरी व्यावसायिक वेबसाइटें।" },
        { title: "सोशल पोस्ट", body: "Instagram, Facebook, LinkedIn, TikTok और YouTube। अपने खाते जोड़ें, पोस्ट को मंज़ूरी दें, और Leedza उसे तय दिन पर पोस्ट कर देता है।" },
        { title: "पेड विज्ञापन", body: "Leedza Instagram और दूसरे सोशल मीडिया पर आपके विज्ञापन चलाता है और आपके Google विज्ञापनों की योजना भी बनाता है। हर विज्ञापन और उसके बजट को पहले आप मंज़ूरी देते हैं।" },
        { title: "AI असिस्टेंट", body: "Claude या ChatGPT को जोड़ें और अपनी योजनाओं के बारे में पूछें। असिस्टेंट विज्ञापन अभियान का ड्राफ़्ट बना सकता है, लेकिन न पोस्ट कर सकता है और न ही पैसे खर्च कर सकता है।" },
      ],
    },
    who: {
      title: "यह किसके लिए है",
      items: [
        { title: "ऑनलाइन दुकानें", body: "हर उत्पाद को अपनी योजना मिलती है, इसलिए पूरे कैटलॉग को एक ही सामान्य अभियान साझा नहीं करना पड़ता।" },
        { title: "सेवा व्यवसाय", body: "क्लिनिक, स्टूडियो, कोच और स्थानीय सेवाओं को उनकी अपनी वेबसाइट पर आधारित पोस्ट और इमेज मिलती हैं।" },
        { title: "एजेंसियाँ और फ़्रीलांसर", body: "ग्राहकों के ब्रांड एक ही खाते में रखें और हर ग्राहक को मंज़ूरी के लिए योजना भेजें।" },
      ],
    },
    pricing: {
      title: "कीमत",
      lead: "मुफ़्त शुरू करें। पूरी योजना चाहिए तब भुगतान करें।",
      perMonth: "प्रति माह",
      plans: [
        [
          "एक ब्रांड के लिए महीने में 1 मार्केटिंग योजना",
          "दो हफ़्ते के पोस्ट और एक विज्ञापन दिखते हैं",
        ],
        [
          "महीने में 5 मार्केटिंग योजनाएँ",
          "हर योजना के पूरे 3 महीने, सभी पोस्ट और हर महीने 3 विज्ञापन",
        ],
        [
          "महीने में 15 मार्केटिंग योजनाएँ",
          "सभी पोस्ट और सभी विज्ञापन",
        ],
        [
          "महीने में 30 मार्केटिंग योजनाएँ, बड़े कैटलॉग के लिए",
          "सभी पोस्ट और सभी विज्ञापन",
        ],
        [
          "महीने में 60 मार्केटिंग योजनाएँ, ग्राहकों के ब्रांड और टीम एक्सेस के साथ",
        ],
      ],
      note: "कीमतें अमेरिकी डॉलर में हैं। चेकआउट पर टैक्स जुड़ सकता है। कभी भी रद्द करें।",
    },
    faq: {
      title: "सवाल",
      items: [
        { q: "शुरू करने के लिए क्या चाहिए?", a: "सिर्फ़ आपकी वेबसाइट का पता। Leedza आपके उत्पाद और सेवाएँ ढूँढता है, आप ग़लतियाँ ठीक करते हैं, और वह हर एक के लिए 3 महीने की योजना लिखता है। Free प्लान के लिए कार्ड नहीं चाहिए।" },
        { q: "क्या यह मेरे लिए Instagram पर पोस्ट करेगा?", a: "हाँ। Instagram और अपने दूसरे सोशल खाते जोड़ें, और Leedza तय दिनों पर आपके लिए पोस्ट करता है। हर पोस्ट को पहले आप मंज़ूरी देते हैं, इसलिए बिना आपके देखे कुछ भी पोस्ट नहीं होता।" },
        { q: "क्या यह मेरे विज्ञापन भी चला सकता है?", a: "हाँ। Leedza आपकी योजना के दर्शक, शब्द और बजट लेकर Instagram और दूसरे सोशल मीडिया पर विज्ञापन चलाता है। शुरू होने से पहले आप उन्हें मंज़ूरी देते हैं। विज्ञापनों का ख़र्च Leedza की क़ीमत से अलग है।" },
        { q: "क्या मैं इसका लिखा बदल सकता/सकती हूँ?", a: "हाँ। अपने शब्दों में बताएँ, जैसे “इसे थोड़ा मज़ेदार बनाओ” या “इसे शुक्रवार को रखो”। बदलाव पहले आपको दिखता है, और पसंद आए तभी आप उसे रखते हैं।" },
        { q: "यह ChatGPT से कैसे अलग है?", a: "Leedza आपकी वेबसाइट और आपके उत्पादों से शुरू करता है। यह योजना को तारीख़ों और बजट के साथ रखता है, बताता है कि बाहरी आँकड़े कहाँ से आए, और उसी से आपके पोस्ट की इमेज बनाता है।" },
        { q: "इसकी क़ीमत कितनी है?", a: "Free $0 का है: एक ब्रांड के लिए महीने में एक योजना, जिसमें दो हफ़्ते के पोस्ट और एक विज्ञापन दिखता है। पेड प्लान $10 प्रति माह से शुरू होते हैं और तीनों महीने दिखाते हैं।" },
        { q: "क्रेडिट क्या हैं?", a: "क्रेडिट योजना लिखने के अलावा बाकी काम के लिए हैं, जैसे इमेज, वीडियो और बदलाव। बटन दबाने से पहले लागत दिखती है। इमेज न बन पाए तो उसके क्रेडिट वापस मिलते हैं।" },
      ],
    },
    end: {
      title: "अपनी वेबसाइट से शुरू करें।",
      body: "leedza.com पर उसका पता डालें और देखें कि Leedza कौन से उत्पाद ढूँढता है।",
      questions: "कोई सवाल? लिखें",
    },
  },

  mr: {
    byline: "Leedza, Noxusware चे उत्पादन",
    hero: {
      title: "तुमच्या प्रत्येक उत्पादनासाठी एक मार्केटिंग योजना.",
      sub: "Leedza तुमची वेबसाइट वाचते, तुम्ही काय विकता ते शोधते आणि प्रत्येक उत्पादन किंवा सेवेसाठी 3 महिन्यांची योजना लिहिते. काय पोस्ट करायचे, कोणत्या जाहिराती चालवायच्या आणि बजेट कसे विभागायचे ते तुम्हाला दिसते.",
      secondary: "हे कसे चालते ते पाहा",
      note: "मोफत योजना. कार्डची गरज नाही.",
    },
    how: {
      title: "Leedza कसे काम करते",
      steps: [
        { title: "सुरुवात तुमच्या वेबसाइटपासून होते.", body: "Leedza तुमची उत्पादने आणि सेवांची यादी करते आणि आकार व रंग एकत्र ठेवते. चुकीचे तुम्ही दुरुस्त करता आणि राहिलेले जोडता, जसे की ते कोण विकत घेते." },
        { title: "मग दर आठवड्याला काय करायचे ते तुम्हाला माहीत असते.", body: "प्रत्येक पोस्ट आणि जाहिरातीला एक दिवस, एक विषय आणि एक छोटा ब्रीफ असतो. काही वेगळे हवे आहे? तुमच्या शब्दांत सांगा, बदल पाहा आणि आवडला तरच ठेवा." },
        { title: "तुमच्या मंजुरीशिवाय काहीही वापरले जात नाही.", body: "Leedza पुढील दोन आठवड्यांची कॅप्शन लिहिते आणि प्रतिमा बनवते. प्रत्येक मंजूर करा किंवा पुन्हा बनवून घ्या." },
      ],
    },
    get: {
      title: "प्रत्येक उत्पादनासाठी तुम्हाला काय मिळते",
      items: [
        { title: "तारखांसह पोस्ट", body: "तीन महिन्यांच्या पोस्ट, प्रत्येकीचा दिवस, विषय आणि ब्रीफ यांसह." },
        { title: "जाहिराती", body: "Google आणि Meta वर कोणत्या जाहिराती चालवायच्या, कोणासाठी आणि त्यात काय लिहायचे." },
        { title: "प्रत्येक महिन्याचे बजेट", body: "तुमचे स्वतःचे बजेट, तीन महिन्यांत आणि जाहिरातीच्या ठिकाणांमध्ये विभागलेले." },
        { title: "उद्दिष्टे", body: "तुमचे बजेट, किंमत आणि मार्जिन यांवरून काढलेली, म्हणजे चांगला महिना कसा असतो ते कळते." },
        { title: "प्रतिमा आणि व्हिडिओ", body: "तुमच्या पोस्ट आणि जाहिरातींसाठी बनवलेले. त्यांना क्रेडिट लागतात आणि बटण आधी खर्च दाखवते." },
        { title: "शेअर करता येणारी योजना", body: "मंजुरीसाठी लिंक पाठवा, PDF डाउनलोड करा किंवा योजना तुमच्या कॅलेंडरमध्ये जोडा." },
      ],
    },
    where: {
      title: "हे कशासोबत काम करते",
      items: [
        { title: "तुमची वेबसाइट", body: "Shopify आणि WooCommerce स्टोअर, तसेच इतर व्यावसायिक वेबसाइट." },
        { title: "सोशल पोस्ट", body: "Instagram, Facebook, LinkedIn, TikTok आणि YouTube. तुमची खाती जोडा, पोस्टला मंजुरी द्या, आणि Leedza ती ठरलेल्या दिवशी पोस्ट करते." },
        { title: "सशुल्क जाहिराती", body: "Leedza Instagram आणि इतर सोशल मीडियावर तुमच्या जाहिराती चालवते आणि तुमच्या Google जाहिरातींचे नियोजनही करते. प्रत्येक जाहिरात आणि तिच्या बजेटला आधी तुम्ही मंजुरी देता." },
        { title: "AI असिस्टंट", body: "Claude किंवा ChatGPT जोडा आणि तुमच्या योजनांबद्दल विचारा. असिस्टंट जाहिरात मोहिमेचा मसुदा बनवू शकतो, पण पोस्ट करू शकत नाही किंवा पैसे खर्च करू शकत नाही." },
      ],
    },
    who: {
      title: "हे कोणासाठी आहे",
      items: [
        { title: "ऑनलाइन दुकाने", body: "प्रत्येक उत्पादनाला स्वतःची योजना मिळते, त्यामुळे संपूर्ण कॅटलॉगला एकच सर्वसाधारण मोहीम वापरावी लागत नाही." },
        { title: "सेवा व्यवसाय", body: "क्लिनिक, स्टुडिओ, प्रशिक्षक आणि स्थानिक सेवांना त्यांच्या स्वतःच्या वेबसाइटवर आधारित पोस्ट आणि प्रतिमा मिळतात." },
        { title: "एजन्सी आणि फ्रीलान्सर", body: "ग्राहकांचे ब्रँड एकाच खात्यात ठेवा आणि प्रत्येक ग्राहकाला मंजुरीसाठी योजना पाठवा." },
      ],
    },
    pricing: {
      title: "किंमत",
      lead: "मोफत सुरू करा. पूर्ण योजना हवी तेव्हा पैसे द्या.",
      perMonth: "दरमहा",
      plans: [
        [
          "एका ब्रँडसाठी महिन्याला 1 मार्केटिंग योजना",
          "दोन आठवड्यांच्या पोस्ट आणि एक जाहिरात दिसते",
        ],
        [
          "महिन्याला 5 मार्केटिंग योजना",
          "प्रत्येक योजनेचे सर्व 3 महिने, सर्व पोस्ट आणि दरमहा 3 जाहिराती",
        ],
        [
          "महिन्याला 15 मार्केटिंग योजना",
          "सर्व पोस्ट आणि सर्व जाहिराती",
        ],
        [
          "महिन्याला 30 मार्केटिंग योजना, मोठ्या कॅटलॉगसाठी",
          "सर्व पोस्ट आणि सर्व जाहिराती",
        ],
        [
          "महिन्याला 60 मार्केटिंग योजना, ग्राहकांचे ब्रँड आणि टीम अ‍ॅक्सेससह",
        ],
      ],
      note: "किमती अमेरिकन डॉलरमध्ये आहेत. चेकआउटवर कर जोडला जाऊ शकतो. कधीही रद्द करा.",
    },
    faq: {
      title: "प्रश्न",
      items: [
        { q: "सुरुवात करण्यासाठी काय लागते?", a: "फक्त तुमच्या वेबसाइटचा पत्ता. Leedza तुमची उत्पादने आणि सेवा शोधते, तुम्ही चुका दुरुस्त करता, आणि ते प्रत्येकासाठी 3 महिन्यांची योजना लिहिते. Free प्लॅनसाठी कार्ड लागत नाही." },
        { q: "ते माझ्यासाठी Instagram वर पोस्ट करेल का?", a: "हो. Instagram आणि तुमची इतर सोशल खाती जोडा, आणि Leedza ठरलेल्या दिवशी तुमच्यासाठी पोस्ट करते. प्रत्येक पोस्टला आधी तुम्ही मंजुरी देता, त्यामुळे तुम्ही न पाहिलेले काहीही पोस्ट होत नाही." },
        { q: "ते माझ्या जाहिरातीही चालवू शकते का?", a: "हो. Leedza तुमच्या योजनेतील प्रेक्षक, मजकूर आणि बजेट वापरून Instagram आणि इतर सोशल मीडियावर जाहिराती चालवते. त्या सुरू होण्यापूर्वी तुम्ही मंजुरी देता. जाहिरातींचा खर्च Leedza च्या किमतीपेक्षा वेगळा असतो." },
        { q: "त्याने लिहिलेले मी बदलू शकतो/शकते का?", a: "हो. तुमच्या शब्दांत सांगा, जसे “हे थोडे गमतीशीर करा” किंवा “हे शुक्रवारी ठेवा”. बदल आधी तुम्हाला दिसतो, आणि आवडला तरच तुम्ही तो ठेवता." },
        { q: "हे ChatGPT पेक्षा वेगळे कसे आहे?", a: "Leedza तुमची वेबसाइट आणि तुमच्या उत्पादनांपासून सुरुवात करते. ते योजना तारखा आणि बजेटसह एकत्र ठेवते, बाहेरील आकडे कुठून आले ते दाखवते आणि त्यावरूनच तुमच्या पोस्टच्या प्रतिमा बनवते." },
        { q: "याची किंमत किती आहे?", a: "Free $0 ला आहे: एका ब्रँडसाठी महिन्याला एक योजना, ज्यात दोन आठवड्यांच्या पोस्ट आणि एक जाहिरात दिसते. सशुल्क प्लॅन महिन्याला $10 पासून सुरू होतात आणि तिन्ही महिने दाखवतात." },
        { q: "क्रेडिट म्हणजे काय?", a: "योजना लिहिण्यापलीकडील कामासाठी क्रेडिट लागतात, जसे की प्रतिमा, व्हिडिओ आणि बदल. बटण दाबण्यापूर्वी खर्च दिसतो. प्रतिमा तयार झाली नाही तर तिचे क्रेडिट परत मिळतात." },
      ],
    },
    end: {
      title: "तुमच्या वेबसाइटपासून सुरुवात करा.",
      body: "leedza.com वर तिचा पत्ता टाका आणि Leedza कोणती उत्पादने शोधते ते पाहा.",
      questions: "काही प्रश्न? लिहा",
    },
  },

  gu: {
    byline: "Leedza, Noxusware નું ઉત્પાદન",
    hero: {
      title: "તમારા દરેક ઉત્પાદન માટે એક માર્કેટિંગ યોજના.",
      sub: "Leedza તમારી વેબસાઇટ વાંચે છે, તમે શું વેચો છો તે શોધે છે અને દરેક ઉત્પાદન કે સેવા માટે 3 મહિનાની યોજના લખે છે. શું પોસ્ટ કરવું, કઈ જાહેરાતો ચલાવવી અને બજેટ કેવી રીતે વહેંચવું તે તમને દેખાય છે.",
      secondary: "તે કેવી રીતે કામ કરે છે તે જુઓ",
      note: "મફત યોજના. કાર્ડની જરૂર નથી.",
    },
    how: {
      title: "Leedza કેવી રીતે કામ કરે છે",
      steps: [
        { title: "શરૂઆત તમારી વેબસાઇટથી થાય છે.", body: "Leedza તમારાં ઉત્પાદનો અને સેવાઓની યાદી બનાવે છે અને સાઇઝ તથા રંગોને સાથે રાખે છે. જે ખોટું હોય તે તમે સુધારો છો અને જે ખૂટતું હોય તે ઉમેરો છો, જેમ કે તે કોણ ખરીદે છે." },
        { title: "પછી દર અઠવાડિયે શું કરવું તે તમને ખબર હોય છે.", body: "દરેક પોસ્ટ અને જાહેરાતનો એક દિવસ, એક વિષય અને એક ટૂંકો બ્રીફ હોય છે. કંઈક અલગ જોઈએ છે? તમારા શબ્દોમાં કહો, ફેરફાર જુઓ અને ગમે તો જ રાખો." },
        { title: "તમારી મંજૂરી વિના કંઈ વપરાતું નથી.", body: "Leedza આગામી બે અઠવાડિયાના કૅપ્શન લખે છે અને ઇમેજ બનાવે છે. દરેકને મંજૂર કરો અથવા ફરીથી બનાવડાવો." },
      ],
    },
    get: {
      title: "દરેક ઉત્પાદન માટે તમને શું મળે છે",
      items: [
        { title: "તારીખવાળી પોસ્ટ", body: "ત્રણ મહિનાની પોસ્ટ, દરેકના દિવસ, વિષય અને બ્રીફ સાથે." },
        { title: "જાહેરાતો", body: "Google અને Meta પર કઈ જાહેરાતો ચલાવવી, કોના માટે અને તેમાં શું લખવું." },
        { title: "દરેક મહિનાનું બજેટ", body: "તમારું પોતાનું બજેટ, ત્રણ મહિના અને જાહેરાતની જગ્યાઓમાં વહેંચાયેલું." },
        { title: "લક્ષ્યો", body: "તમારા બજેટ, કિંમત અને માર્જિન પરથી ગણેલા, જેથી સારો મહિનો કેવો હોય તે તમે જાણો." },
        { title: "ઇમેજ અને વીડિયો", body: "તમારી પોસ્ટ અને જાહેરાતો માટે બનાવેલા. તેમાં ક્રેડિટ વપરાય છે અને બટન પહેલાં ખર્ચ બતાવે છે." },
        { title: "શેર કરી શકાય તેવી યોજના", body: "મંજૂરી માટે લિંક મોકલો, PDF ડાઉનલોડ કરો અથવા યોજના તમારા કૅલેન્ડરમાં ઉમેરો." },
      ],
    },
    where: {
      title: "તે શેની સાથે કામ કરે છે",
      items: [
        { title: "તમારી વેબસાઇટ", body: "Shopify અને WooCommerce સ્ટોર, અને અન્ય વ્યવસાયિક વેબસાઇટ." },
        { title: "સોશિયલ પોસ્ટ", body: "Instagram, Facebook, LinkedIn, TikTok અને YouTube. તમારાં ખાતાં જોડો, પોસ્ટને મંજૂરી આપો, અને Leedza તેને નક્કી કરેલા દિવસે પોસ્ટ કરે છે." },
        { title: "પેઇડ જાહેરાતો", body: "Leedza Instagram અને અન્ય સોશિયલ મીડિયા પર તમારી જાહેરાતો ચલાવે છે અને તમારી Google જાહેરાતોનું આયોજન પણ કરે છે. દરેક જાહેરાત અને તેના બજેટને પહેલાં તમે મંજૂરી આપો છો." },
        { title: "AI આસિસ્ટન્ટ", body: "Claude અથવા ChatGPT ને જોડો અને તમારી યોજનાઓ વિશે પૂછો. આસિસ્ટન્ટ જાહેરાત ઝુંબેશનો ડ્રાફ્ટ બનાવી શકે છે, પણ પોસ્ટ કરી શકતો નથી કે પૈસા ખર્ચી શકતો નથી." },
      ],
    },
    who: {
      title: "તે કોના માટે છે",
      items: [
        { title: "ઑનલાઇન દુકાનો", body: "દરેક ઉત્પાદનને પોતાની યોજના મળે છે, તેથી આખા કૅટલૉગને એક જ સામાન્ય ઝુંબેશ વાપરવી પડતી નથી." },
        { title: "સેવા વ્યવસાયો", body: "ક્લિનિક, સ્ટુડિયો, કોચ અને સ્થાનિક સેવાઓને તેમની પોતાની વેબસાઇટ પર આધારિત પોસ્ટ અને ઇમેજ મળે છે." },
        { title: "એજન્સી અને ફ્રીલાન્સર", body: "ગ્રાહકોની બ્રાન્ડ એક જ ખાતામાં રાખો અને દરેક ગ્રાહકને મંજૂરી માટે યોજના મોકલો." },
      ],
    },
    pricing: {
      title: "કિંમત",
      lead: "મફત શરૂ કરો. પૂરી યોજના જોઈએ ત્યારે ચૂકવો.",
      perMonth: "દર મહિને",
      plans: [
        [
          "એક બ્રાન્ડ માટે મહિને 1 માર્કેટિંગ યોજના",
          "બે અઠવાડિયાની પોસ્ટ અને એક જાહેરાત દેખાય છે",
        ],
        [
          "મહિને 5 માર્કેટિંગ યોજનાઓ",
          "દરેક યોજનાના પૂરા 3 મહિના, બધી પોસ્ટ અને દર મહિને 3 જાહેરાતો",
        ],
        [
          "મહિને 15 માર્કેટિંગ યોજનાઓ",
          "બધી પોસ્ટ અને બધી જાહેરાતો",
        ],
        [
          "મહિને 30 માર્કેટિંગ યોજનાઓ, મોટા કૅટલૉગ માટે",
          "બધી પોસ્ટ અને બધી જાહેરાતો",
        ],
        [
          "મહિને 60 માર્કેટિંગ યોજનાઓ, ગ્રાહકોની બ્રાન્ડ અને ટીમ ઍક્સેસ સાથે",
        ],
      ],
      note: "કિંમતો અમેરિકન ડૉલરમાં છે. ચેકઆઉટ પર ટૅક્સ ઉમેરાઈ શકે છે. ગમે ત્યારે રદ કરો.",
    },
    faq: {
      title: "પ્રશ્નો",
      items: [
        { q: "શરૂ કરવા માટે શું જોઈએ?", a: "ફક્ત તમારી વેબસાઇટનું સરનામું. Leedza તમારાં ઉત્પાદનો અને સેવાઓ શોધે છે, તમે ભૂલો સુધારો છો, અને તે દરેક માટે 3 મહિનાની યોજના લખે છે. Free પ્લાન માટે કાર્ડની જરૂર નથી." },
        { q: "શું તે મારા માટે Instagram પર પોસ્ટ કરશે?", a: "હા. Instagram અને તમારાં અન્ય સોશિયલ ખાતાં જોડો, અને Leedza નક્કી કરેલા દિવસોએ તમારા માટે પોસ્ટ કરે છે. દરેક પોસ્ટને પહેલાં તમે મંજૂરી આપો છો, એટલે તમે ન જોયેલું કંઈ પોસ્ટ થતું નથી." },
        { q: "શું તે મારી જાહેરાતો પણ ચલાવી શકે?", a: "હા. Leedza તમારી યોજનાના પ્રેક્ષકો, શબ્દો અને બજેટ વાપરીને Instagram અને અન્ય સોશિયલ મીડિયા પર જાહેરાતો ચલાવે છે. તે શરૂ થાય તે પહેલાં તમે મંજૂરી આપો છો. જાહેરાતોનો ખર્ચ Leedza ની કિંમતથી અલગ છે." },
        { q: "તેણે લખેલું હું બદલી શકું?", a: "હા. તમારા શબ્દોમાં કહો, જેમ કે “આને થોડું મજેદાર બનાવો” અથવા “આને શુક્રવારે રાખો”. ફેરફાર પહેલાં તમને દેખાય છે, અને ગમે તો જ તમે તેને રાખો છો." },
        { q: "આ ChatGPT થી કેવી રીતે અલગ છે?", a: "Leedza તમારી વેબસાઇટ અને તમારાં ઉત્પાદનોથી શરૂ કરે છે. તે યોજનાને તારીખો અને બજેટ સાથે રાખે છે, બહારના આંકડા ક્યાંથી આવ્યા તે બતાવે છે અને તેના પરથી જ તમારી પોસ્ટની ઇમેજ બનાવે છે." },
        { q: "તેની કિંમત કેટલી છે?", a: "Free $0 નો છે: એક બ્રાન્ડ માટે મહિને એક યોજના, જેમાં બે અઠવાડિયાની પોસ્ટ અને એક જાહેરાત દેખાય છે. પેઇડ પ્લાન મહિને $10 થી શરૂ થાય છે અને ત્રણેય મહિના બતાવે છે." },
        { q: "ક્રેડિટ શું છે?", a: "યોજના લખવા સિવાયના કામ માટે ક્રેડિટ વપરાય છે, જેમ કે ઇમેજ, વીડિયો અને ફેરફારો. બટન દબાવતાં પહેલાં ખર્ચ દેખાય છે. ઇમેજ ન બને તો તેની ક્રેડિટ પાછી મળે છે." },
      ],
    },
    end: {
      title: "તમારી વેબસાઇટથી શરૂ કરો.",
      body: "leedza.com પર તેનું સરનામું નાખો અને જુઓ કે Leedza કયાં ઉત્પાદનો શોધે છે.",
      questions: "પ્રશ્ન છે? લખો",
    },
  },

  zh: {
    byline: "Leedza，Noxusware 出品",
    hero: {
      title: "为您销售的每件产品制定一份营销计划。",
      sub: "Leedza 会阅读您的网站，找出您销售的内容，并为每个产品或服务撰写一份为期 3 个月的计划。您会看到该发布什么、投放哪些广告以及如何分配预算。",
      secondary: "了解运作方式",
      note: "提供免费方案，无需银行卡。",
    },
    how: {
      title: "Leedza 如何运作",
      steps: [
        { title: "从您网站上的内容开始。", body: "Leedza 会列出您的产品和服务，并把不同尺寸和颜色归为一组。您可以更正错误，补充缺少的信息，例如谁会购买。" },
        { title: "然后您就知道每周该做什么。", body: "每条帖子和广告都有日期、主题和简短说明。想要不同的内容？用自己的话提出来，查看改动，满意再保留。" },
        { title: "未经您批准，任何内容都不会使用。", body: "Leedza 会为接下来的两周撰写文案并制作图片。您可以逐一批准，也可以要求重新制作。" },
      ],
    },
    get: {
      title: "每件产品您会得到什么",
      items: [
        { title: "带日期的帖子", body: "三个月的帖子，每条都有日期、主题和说明。" },
        { title: "广告", body: "该投放哪些 Google 和 Meta 广告、面向谁、写什么。" },
        { title: "每月预算", body: "您自己的预算，按三个月和各广告渠道分配。" },
        { title: "目标", body: "根据您的预算、价格和利润率计算，让您知道怎样才算表现好的一个月。" },
        { title: "图片和视频", body: "为您的帖子和广告制作。它们会使用积分，按钮会先显示费用。" },
        { title: "可分享的计划", body: "发送链接征求批准、下载 PDF，或将计划添加到日历。" },
      ],
    },
    where: {
      title: "支持的平台",
      items: [
        { title: "您的网站", body: "Shopify 和 WooCommerce 商店，以及其他企业网站。" },
        { title: "社交帖子", body: "Instagram、Facebook、LinkedIn、TikTok 和 YouTube。连接您的账户并批准帖子，Leedza 会在计划的日期发布。" },
        { title: "付费广告", body: "Leedza 会在 Instagram 和其他社交媒体上为您投放广告，也会规划您的 Google 广告。每条广告及其预算都先由您批准。" },
        { title: "AI 助手", body: "连接 Claude 或 ChatGPT，询问您的计划。助手可以为您起草广告活动，但不能发布内容或花钱。" },
      ],
    },
    who: {
      title: "适合谁",
      items: [
        { title: "网店", body: "每件产品都有自己的计划，整个产品目录不必共用一个笼统的活动。" },
        { title: "服务型企业", body: "诊所、工作室、教练和本地服务可获得基于自己网站的帖子和图片。" },
        { title: "代理商和自由职业者", body: "在一个账户中管理客户品牌，并把计划发给每位客户批准。" },
      ],
    },
    pricing: {
      title: "价格",
      lead: "免费开始。需要完整计划时再付费。",
      perMonth: "每月",
      plans: [
        [
          "每月为一个品牌制定 1 份营销计划",
          "可查看两周的帖子和一条广告",
        ],
        [
          "每月 5 份营销计划",
          "每份计划的全部 3 个月，包含所有帖子和每月 3 条广告",
        ],
        [
          "每月 15 份营销计划",
          "所有帖子和所有广告",
        ],
        [
          "每月 30 份营销计划，适合大型产品目录",
          "所有帖子和所有广告",
        ],
        [
          "每月 60 份营销计划，包含客户品牌和团队访问权限",
        ],
      ],
      note: "价格以美元计。结账时可能加收税费。可随时取消。",
    },
    faq: {
      title: "常见问题",
      items: [
        { q: "开始使用需要什么？", a: "只需要您的网站地址。Leedza 会找出您的产品和服务，您更正有误的地方，它就会为每一项写一份 3 个月的计划。Free 方案无需绑定银行卡。" },
        { q: "它会替我在 Instagram 上发帖吗？", a: "会。连接 Instagram 和您的其他社交账户后，Leedza 会在计划的日期替您发布。每条帖子都先由您批准，您没看过的内容不会发出去。" },
        { q: "它也能投放我的广告吗？", a: "能。Leedza 会按照计划中的受众、文案和预算，在 Instagram 和其他社交媒体上投放广告。广告开始前由您批准。广告花费与 Leedza 的价格分开计算。" },
        { q: "我可以修改它写的内容吗？", a: "可以。用您自己的话说明即可，例如“写得更活泼一点”或“改到星期五”。您会先看到修改结果，满意才保留。" },
        { q: "它和 ChatGPT 有什么不同？", a: "Leedza 从您的网站和产品出发。它把计划与日期和预算放在一起，说明外部数据的来源，并据此为您的帖子制作图片。" },
        { q: "价格是多少？", a: "Free 为 $0：每月为一个品牌提供一份计划，可查看两周的帖子和一条广告。付费方案每月 $10 起，可查看全部三个月。" },
        { q: "积分是什么？", a: "积分用于撰写计划以外的工作，例如图片、视频和修改。点击按钮前会显示费用。如果图片制作失败，积分会退还。" },
      ],
    },
    end: {
      title: "从您的网站开始。",
      body: "在 leedza.com 输入网址，看看 Leedza 能找到哪些产品。",
      questions: "有疑问？请写信至",
    },
  },

  ja: {
    byline: "Leedza（Noxusware の製品）",
    hero: {
      title: "販売するすべての商品に、マーケティングプランを。",
      sub: "Leedza はウェブサイトを読み取り、販売しているものを見つけて、商品やサービスごとに 3 か月のプランを作成します。何を投稿するか、どの広告を出すか、予算をどう配分するかがわかります。",
      secondary: "仕組みを見る",
      note: "無料プランあり。カードは不要です。",
    },
    how: {
      title: "Leedza の仕組み",
      steps: [
        { title: "ウェブサイトの内容から始まります。", body: "Leedza は商品とサービスを一覧にし、サイズや色違いをまとめます。間違いを直し、購入者層など足りない情報を追加してください。" },
        { title: "毎週やることがわかります。", body: "すべての投稿と広告に、日付、テーマ、短い説明が付いています。変えたいときは自分の言葉で伝え、変更を確認し、気に入った場合だけ残せます。" },
        { title: "承認するまで何も使われません。", body: "Leedza は今後 2 週間分のキャプションを書き、画像を作成します。一つずつ承認するか、作り直しを依頼できます。" },
      ],
    },
    get: {
      title: "商品ごとに得られるもの",
      items: [
        { title: "日付付きの投稿", body: "3 か月分の投稿。それぞれに日付、テーマ、説明が付いています。" },
        { title: "広告", body: "Google と Meta でどの広告を、誰に向けて、どんな内容で出すか。" },
        { title: "月ごとの予算", body: "ご自身の予算を、3 か月と広告の掲載先に配分します。" },
        { title: "目標", body: "予算、価格、利益率から計算するため、良い月の目安がわかります。" },
        { title: "画像と動画", body: "投稿と広告のために作成します。クレジットを使い、ボタンに事前に費用が表示されます。" },
        { title: "共有できるプラン", body: "承認用リンクを送る、PDF をダウンロードする、カレンダーに追加することができます。" },
      ],
    },
    where: {
      title: "対応しているもの",
      items: [
        { title: "ウェブサイト", body: "Shopify と WooCommerce のストア、その他のビジネスサイト。" },
        { title: "SNS 投稿", body: "Instagram、Facebook、LinkedIn、TikTok、YouTube。アカウントを接続して投稿を承認すると、Leedza が予定日に投稿します。" },
        { title: "有料広告", body: "Leedza が Instagram などの SNS で広告を配信し、Google 広告のプランも作成します。広告と予算は、必ず先にご自身で承認します。" },
        { title: "AI アシスタント", body: "Claude や ChatGPT を接続して、プランについて質問できます。広告キャンペーンの下書きは作れますが、投稿や支出はできません。" },
      ],
    },
    who: {
      title: "こんな方に",
      items: [
        { title: "オンラインショップ", body: "商品ごとにプランができるので、カタログ全体で一つの汎用的なキャンペーンを使い回す必要がありません。" },
        { title: "サービス業", body: "クリニック、スタジオ、コーチ、地域のサービスに、自社サイトに基づく投稿と画像を提供します。" },
        { title: "代理店とフリーランス", body: "クライアントのブランドを一つのアカウントで管理し、各クライアントに承認用のプランを送れます。" },
      ],
    },
    pricing: {
      title: "料金",
      lead: "無料で始めて、完全なプランが必要になったらお支払いください。",
      perMonth: "/ 月",
      plans: [
        [
          "1 ブランド限定、月 1 件のマーケティングプラン",
          "2 週間分の投稿と広告 1 件を表示",
        ],
        [
          "月 5 件のマーケティングプラン",
          "各プランの 3 か月すべて、全投稿と月 3 件の広告",
        ],
        [
          "月 15 件のマーケティングプラン",
          "すべての投稿と広告",
        ],
        [
          "月 30 件のマーケティングプラン",
          "大規模なカタログ向け",
          "すべての投稿と広告",
        ],
        [
          "月 60 件のマーケティングプラン",
          "クライアントのブランドとチームアクセス付き",
        ],
      ],
      note: "価格は米ドルです。購入時に税金が加算される場合があります。いつでも解約できます。",
    },
    faq: {
      title: "よくある質問",
      items: [
        { q: "始めるには何が必要ですか？", a: "ウェブサイトのアドレスだけです。Leedza が商品やサービスを見つけ、間違いを直していただくと、それぞれに 3 か月のプランを書きます。Free プランにカードは不要です。" },
        { q: "Instagram に代わりに投稿してくれますか？", a: "はい。Instagram などの SNS アカウントを接続すると、Leedza が予定日に投稿します。投稿はすべて先に承認していただくので、確認していないものが公開されることはありません。" },
        { q: "広告も配信してくれますか？", a: "はい。プランのターゲット、文章、予算をもとに、Leedza が Instagram などの SNS で広告を配信します。開始前にご自身で承認します。広告費は Leedza の料金とは別です。" },
        { q: "書かれた内容は変更できますか？", a: "はい。「もっと楽しい雰囲気に」「金曜日に移して」など、ご自身の言葉で伝えてください。変更は先に確認でき、気に入ったときだけ採用できます。" },
        { q: "ChatGPT とは何が違いますか？", a: "Leedza はウェブサイトと商品から始めます。プランを日付や予算と一緒に管理し、外部の数値の出典を示し、そこから投稿用の画像を作成します。" },
        { q: "料金はいくらですか？", a: "Free は $0 です。1 ブランド限定で月 1 件のプランとなり、2 週間分の投稿と広告 1 件を見られます。有料プランは月 $10 からで、3 か月分すべてを見られます。" },
        { q: "クレジットとは何ですか？", a: "画像、動画、変更など、プラン作成以外の作業に使います。ボタンを押す前に費用が表示されます。画像の作成に失敗した場合、クレジットは戻ります。" },
      ],
    },
    end: {
      title: "まずはウェブサイトから。",
      body: "leedza.com にアドレスを入力して、Leedza が見つける商品を確認してください。",
      questions: "ご質問はこちらへ",
    },
  },

  ar: {
    byline: "Leedza من Noxusware",
    hero: {
      title: "خطة تسويق لكل منتج تبيعه.",
      sub: "يقرأ Leedza موقعك، ويعرف ما تبيعه، ويكتب خطة لمدة 3 أشهر لكل منتج أو خدمة. ترى ما تنشره، والإعلانات التي تشغّلها، وكيف توزّع ميزانيتك.",
      secondary: "شاهد كيف يعمل",
      note: "خطة مجانية. لا حاجة إلى بطاقة.",
    },
    how: {
      title: "كيف يعمل Leedza",
      steps: [
        { title: "يبدأ بما هو موجود على موقعك.", body: "يعرض Leedza منتجاتك وخدماتك ويجمع المقاسات والألوان معًا. تصحّح ما هو خطأ وتضيف ما ينقص، مثل من يشتري المنتج." },
        { title: "ثم تعرف ما عليك فعله كل أسبوع.", body: "لكل منشور وإعلان يوم وموضوع وملخص قصير. تريد شيئًا مختلفًا؟ اطلبه بكلماتك، وانظر إلى التغيير، واحتفظ به فقط إذا أعجبك." },
        { title: "لا يُستخدم أي شيء قبل موافقتك.", body: "يكتب Leedza النصوص ويصنع الصور للأسبوعين القادمين. وافق على كل واحدة أو اطلب إعادة صنعها." },
      ],
    },
    get: {
      title: "ما تحصل عليه لكل منتج",
      items: [
        { title: "منشورات بتواريخها", body: "منشورات لثلاثة أشهر، لكل منها يومه وموضوعه وملخصه." },
        { title: "الإعلانات", body: "أي إعلانات تشغّلها على Google وMeta، ولمن هي، وماذا تقول." },
        { title: "ميزانية لكل شهر", body: "ميزانيتك أنت، موزّعة على الأشهر الثلاثة وأماكن الإعلان." },
        { title: "الأهداف", body: "محسوبة من ميزانيتك وسعرك وهامش ربحك، لتعرف كيف يبدو الشهر الجيد." },
        { title: "الصور والفيديو", body: "تُصنع لمنشوراتك وإعلاناتك. تستخدم الرصيد، ويعرض الزر التكلفة أولًا." },
        { title: "خطة يمكنك مشاركتها", body: "أرسل رابطًا للموافقة، أو نزّل ملف PDF، أو أضف الخطة إلى تقويمك." },
      ],
    },
    where: {
      title: "ما الذي يعمل معه",
      items: [
        { title: "موقعك", body: "متاجر Shopify وWooCommerce ومواقع الأعمال الأخرى." },
        { title: "منشورات التواصل", body: "Instagram وFacebook وLinkedIn وTikTok وYouTube. اربط حساباتك ووافق على المنشور، وينشره Leedza في يومه." },
        { title: "الإعلانات المدفوعة", body: "يشغّل Leedza إعلاناتك على Instagram ووسائل التواصل الأخرى، ويخطط لإعلانات Google أيضًا. توافق أنت أولًا على كل إعلان وميزانيته." },
        { title: "مساعدو الذكاء الاصطناعي", body: "اربط Claude أو ChatGPT واسأل عن خططك. يمكن للمساعد إعداد مسودة حملة إعلانية، لكنه لا يستطيع النشر أو إنفاق المال." },
      ],
    },
    who: {
      title: "لمن هو",
      items: [
        { title: "المتاجر الإلكترونية", body: "يحصل كل منتج على خطته الخاصة، فلا يضطر الكتالوج كله إلى مشاركة حملة عامة واحدة." },
        { title: "شركات الخدمات", body: "تحصل العيادات والاستوديوهات والمدربون والخدمات المحلية على منشورات وصور مبنية على مواقعهم." },
        { title: "الوكالات والمستقلون", body: "احتفظ بعلامات العملاء في حساب واحد، وأرسل لكل عميل خطة ليوافق عليها." },
      ],
    },
    pricing: {
      title: "الأسعار",
      lead: "ابدأ مجانًا. ادفع عندما تريد الخطة الكاملة.",
      perMonth: "شهريًا",
      plans: [
        [
          "خطة تسويق واحدة شهريًا لعلامة تجارية واحدة",
          "ترى منشورات أسبوعين وإعلانًا واحدًا",
        ],
        [
          "5 خطط تسويق شهريًا",
          "الأشهر الثلاثة كاملة لكل خطة، مع كل المنشورات و3 إعلانات في الشهر",
        ],
        [
          "15 خطة تسويق شهريًا",
          "كل المنشورات وكل الإعلانات",
        ],
        [
          "30 خطة تسويق شهريًا للكتالوجات الكبيرة",
          "كل المنشورات وكل الإعلانات",
        ],
        [
          "60 خطة تسويق شهريًا، مع علامات العملاء ووصول الفريق",
        ],
      ],
      note: "الأسعار بالدولار الأمريكي. قد تُضاف الضريبة عند الدفع. يمكنك الإلغاء في أي وقت.",
    },
    faq: {
      title: "الأسئلة",
      items: [
        { q: "ماذا أحتاج لأبدأ؟", a: "عنوان موقعك فقط. يعثر Leedza على منتجاتك وخدماتك، وتصحح أنت ما أخطأ فيه، ثم يكتب خطة لمدة 3 أشهر لكل منها. لا تحتاج خطة Free إلى بطاقة." },
        { q: "هل ينشر على Instagram نيابة عني؟", a: "نعم. اربط Instagram وحساباتك الأخرى، وينشر Leedza نيابة عنك في الأيام المحددة. توافق على كل منشور أولًا، فلا يُنشر شيء لم تره." },
        { q: "هل يمكنه تشغيل إعلاناتي أيضًا؟", a: "نعم. يشغّل Leedza الإعلانات على Instagram ووسائل التواصل الأخرى وفق الجمهور والنص والميزانية في خطتك. توافق عليها قبل أن تبدأ. ما تنفقه على الإعلانات منفصل عن سعر Leedza." },
        { q: "هل يمكنني تغيير ما يكتبه؟", a: "نعم. قل ما تريده بكلماتك، مثل «اجعله أكثر مرحًا» أو «انقله إلى الجمعة». ترى التغيير أولًا ولا تحتفظ به إلا إذا أعجبك." },
        { q: "ما الفرق بينه وبين ChatGPT؟", a: "يبدأ Leedza من موقعك ومنتجاتك. يحفظ الخطة مع تواريخها وميزانيتها، ويوضح مصدر الأرقام الخارجية، ويصنع منها صور منشوراتك." },
        { q: "كم يكلف؟", a: "خطة Free بسعر $0: خطة واحدة شهريًا لعلامة تجارية واحدة، تعرض منشورات أسبوعين وإعلانًا واحدًا. تبدأ الخطط المدفوعة من $10 شهريًا وتعرض الأشهر الثلاثة كاملة." },
        { q: "ما هو الرصيد؟", a: "يغطي الرصيد العمل الذي يتجاوز كتابة الخطة، مثل الصور والفيديو والتعديلات. يعرض الزر التكلفة قبل أن تضغط عليه. إذا فشلت صورة، يعود رصيدها إليك." },
      ],
    },
    end: {
      title: "ابدأ بموقعك.",
      body: "أدخل عنوانه على leedza.com وانظر أي منتجات يجدها Leedza.",
      questions: "لديك أسئلة؟ اكتب إلى",
    },
  },

  es: {
    byline: "Leedza, creado por Noxusware",
    hero: {
      title: "Un plan de marketing para cada producto que vendes.",
      sub: "Leedza lee tu sitio web, encuentra lo que vendes y escribe un plan de 3 meses para cada producto o servicio. Ves qué publicar, qué anuncios lanzar y cómo repartir tu presupuesto.",
      secondary: "Ver cómo funciona",
      note: "Plan gratuito. Sin tarjeta.",
    },
    how: {
      title: "Cómo funciona Leedza",
      steps: [
        { title: "Empieza con lo que hay en tu sitio web.", body: "Leedza enumera tus productos y servicios, y agrupa tallas y colores. Tú corriges lo que esté mal y añades lo que falte, como quién lo compra." },
        { title: "Después sabes qué hacer cada semana.", body: "Cada publicación y anuncio tiene un día, un tema y un breve resumen. ¿Quieres algo distinto? Pídelo con tus palabras, mira el cambio y quédatelo solo si te gusta." },
        { title: "No se usa nada hasta que lo apruebas.", body: "Leedza escribe los textos y crea las imágenes de tus próximas dos semanas. Aprueba cada una o pide que se haga de nuevo." },
      ],
    },
    get: {
      title: "Qué obtienes para cada producto",
      items: [
        { title: "Publicaciones con fecha", body: "Tres meses de publicaciones, cada una con su día, tema y resumen." },
        { title: "Anuncios", body: "Qué anuncios lanzar en Google y Meta, para quién son y qué dicen." },
        { title: "Un presupuesto para cada mes", body: "Tu propio presupuesto, repartido entre los tres meses y los lugares donde te anuncias." },
        { title: "Objetivos", body: "Calculados a partir de tu presupuesto, precio y margen, para que sepas cómo es un buen mes." },
        { title: "Imágenes y vídeos", body: "Hechos para tus publicaciones y anuncios. Usan créditos, y el botón muestra antes el coste." },
        { title: "Un plan para compartir", body: "Envía un enlace para su aprobación, descarga un PDF o añade el plan a tu calendario." },
      ],
    },
    where: {
      title: "Con qué funciona",
      items: [
        { title: "Tu sitio web", body: "Tiendas Shopify y WooCommerce, y otros sitios web de empresas." },
        { title: "Publicaciones sociales", body: "Instagram, Facebook, LinkedIn, TikTok y YouTube. Conecta tus cuentas, aprueba una publicación y Leedza la publica en su día." },
        { title: "Anuncios de pago", body: "Leedza lanza tus anuncios en Instagram y otras redes sociales, y también planifica tus anuncios de Google. Tú apruebas antes cada anuncio y su presupuesto." },
        { title: "Asistentes de IA", body: "Conecta Claude o ChatGPT y pregunta por tus planes. Un asistente puede preparar un borrador de campaña, pero no puede publicar ni gastar dinero." },
      ],
    },
    who: {
      title: "Para quién es",
      items: [
        { title: "Tiendas en línea", body: "Cada producto tiene su propio plan, así que todo un catálogo no tiene que compartir una campaña genérica." },
        { title: "Empresas de servicios", body: "Clínicas, estudios, entrenadores y servicios locales obtienen publicaciones e imágenes basadas en su propio sitio web." },
        { title: "Agencias y autónomos", body: "Reúne las marcas de tus clientes en una cuenta y envía a cada cliente un plan para aprobar." },
      ],
    },
    pricing: {
      title: "Precios",
      lead: "Empieza gratis. Paga cuando quieras el plan completo.",
      perMonth: "al mes",
      plans: [
        [
          "1 plan de marketing al mes para una marca",
          "Ves dos semanas de publicaciones y un anuncio",
        ],
        [
          "5 planes de marketing al mes",
          "Los 3 meses de cada plan, con todas las publicaciones y 3 anuncios al mes",
        ],
        [
          "15 planes de marketing al mes",
          "Todas las publicaciones y todos los anuncios",
        ],
        [
          "30 planes de marketing al mes, para catálogos grandes",
          "Todas las publicaciones y todos los anuncios",
        ],
        [
          "60 planes de marketing al mes, con marcas de clientes y acceso para el equipo",
        ],
      ],
      note: "Precios en dólares estadounidenses. Se pueden añadir impuestos al pagar. Cancela cuando quieras.",
    },
    faq: {
      title: "Preguntas",
      items: [
        { q: "¿Qué necesito para empezar?", a: "Solo la dirección de tu sitio web. Leedza encuentra tus productos y servicios, tú corriges lo que esté mal y escribe un plan de 3 meses para cada uno. El plan Free no pide tarjeta." },
        { q: "¿Publica en Instagram por mí?", a: "Sí. Conecta Instagram y tus otras redes sociales, y Leedza publica por ti en los días previstos. Tú apruebas antes cada publicación, así que no sale nada que no hayas visto." },
        { q: "¿También puede llevar mis anuncios?", a: "Sí. Leedza lanza anuncios en Instagram y otras redes sociales con el público, los textos y el presupuesto de tu plan. Tú los apruebas antes de que empiecen. Lo que gastas en anuncios va aparte del precio de Leedza." },
        { q: "¿Puedo cambiar lo que escribe?", a: "Sí. Pídelo con tus palabras, como «hazlo más divertido» o «pásalo al viernes». Primero ves el cambio y solo lo conservas si te gusta." },
        { q: "¿En qué se diferencia de ChatGPT?", a: "Leedza parte de tu sitio web y tus productos. Mantiene el plan junto con sus fechas y presupuesto, muestra de dónde salen las cifras externas y crea a partir de él las imágenes de tus publicaciones." },
        { q: "¿Cuánto cuesta?", a: "Free cuesta $0: un plan al mes para una marca, con dos semanas de publicaciones y un anuncio a la vista. Los planes de pago empiezan en $10 al mes y muestran los tres meses." },
        { q: "¿Qué son los créditos?", a: "Los créditos pagan el trabajo más allá de escribir el plan, como imágenes, vídeos y cambios. El botón muestra el coste antes de pulsarlo. Si una imagen falla, recuperas sus créditos." },
      ],
    },
    end: {
      title: "Empieza con tu sitio web.",
      body: "Escribe su dirección en leedza.com y mira qué productos encuentra Leedza.",
      questions: "¿Preguntas? Escribe a",
    },
  },

  fr: {
    byline: "Leedza, créé par Noxusware",
    hero: {
      title: "Un plan marketing pour chaque produit que vous vendez.",
      sub: "Leedza lit votre site web, trouve ce que vous vendez et rédige un plan de 3 mois pour chaque produit ou service. Vous voyez quoi publier, quelles publicités lancer et comment répartir votre budget.",
      secondary: "Voir comment ça marche",
      note: "Offre gratuite. Sans carte bancaire.",
    },
    how: {
      title: "Comment fonctionne Leedza",
      steps: [
        { title: "Tout part de votre site web.", body: "Leedza liste vos produits et services, et regroupe les tailles et les couleurs. Vous corrigez les erreurs et ajoutez ce qui manque, par exemple qui achète le produit." },
        { title: "Ensuite, vous savez quoi faire chaque semaine.", body: "Chaque publication et publicité a un jour, un sujet et un court brief. Vous voulez autre chose ? Demandez-le avec vos mots, regardez le changement et gardez-le seulement s’il vous plaît." },
        { title: "Rien n’est utilisé sans votre accord.", body: "Leedza rédige les légendes et crée les images de vos deux prochaines semaines. Approuvez chacune ou faites-la refaire." },
      ],
    },
    get: {
      title: "Ce que vous obtenez pour chaque produit",
      items: [
        { title: "Des publications datées", body: "Trois mois de publications, chacune avec son jour, son sujet et son brief." },
        { title: "Des publicités", body: "Quelles publicités lancer sur Google et Meta, pour qui et avec quel message." },
        { title: "Un budget pour chaque mois", body: "Votre propre budget, réparti sur les trois mois et entre vos espaces publicitaires." },
        { title: "Des objectifs", body: "Calculés à partir de votre budget, de votre prix et de votre marge, pour savoir à quoi ressemble un bon mois." },
        { title: "Des images et des vidéos", body: "Créées pour vos publications et publicités. Elles utilisent des crédits, et le bouton affiche d’abord le coût." },
        { title: "Un plan à partager", body: "Envoyez un lien pour approbation, téléchargez un PDF ou ajoutez le plan à votre calendrier." },
      ],
    },
    where: {
      title: "Avec quoi ça fonctionne",
      items: [
        { title: "Votre site web", body: "Les boutiques Shopify et WooCommerce, et les autres sites d’entreprise." },
        { title: "Publications sociales", body: "Instagram, Facebook, LinkedIn, TikTok et YouTube. Connectez vos comptes, approuvez une publication, et Leedza la publie le jour prévu." },
        { title: "Publicités payantes", body: "Leedza diffuse vos publicités sur Instagram et d’autres réseaux sociaux, et planifie aussi vos publicités Google. Vous approuvez d’abord chaque publicité et son budget." },
        { title: "Assistants IA", body: "Connectez Claude ou ChatGPT et posez des questions sur vos plans. Un assistant peut préparer un brouillon de campagne, mais il ne peut ni publier ni dépenser d’argent." },
      ],
    },
    who: {
      title: "Pour qui",
      items: [
        { title: "Boutiques en ligne", body: "Chaque produit a son propre plan, et tout un catalogue n’a pas à partager une seule campagne générique." },
        { title: "Entreprises de services", body: "Cliniques, studios, coachs et services locaux obtiennent des publications et des images basées sur leur propre site." },
        { title: "Agences et indépendants", body: "Gardez les marques de vos clients dans un seul compte et envoyez à chaque client un plan à approuver." },
      ],
    },
    pricing: {
      title: "Tarifs",
      lead: "Commencez gratuitement. Payez quand vous voulez le plan complet.",
      perMonth: "par mois",
      plans: [
        [
          "1 plan marketing par mois pour une marque",
          "Vous voyez deux semaines de publications et une publicité",
        ],
        [
          "5 plans marketing par mois",
          "Les 3 mois de chaque plan, avec toutes les publications et 3 publicités par mois",
        ],
        [
          "15 plans marketing par mois",
          "Toutes les publications et toutes les publicités",
        ],
        [
          "30 plans marketing par mois, pour les grands catalogues",
          "Toutes les publications et toutes les publicités",
        ],
        [
          "60 plans marketing par mois, avec les marques de vos clients et l’accès de l’équipe",
        ],
      ],
      note: "Prix en dollars américains. Des taxes peuvent s’ajouter au paiement. Annulez à tout moment.",
    },
    faq: {
      title: "Questions",
      items: [
        { q: "De quoi ai-je besoin pour commencer ?", a: "Seulement de l’adresse de votre site. Leedza trouve vos produits et services, vous corrigez les erreurs, et il rédige un plan de 3 mois pour chacun. L’offre Free ne demande pas de carte." },
        { q: "Publie-t-il sur Instagram à ma place ?", a: "Oui. Connectez Instagram et vos autres réseaux sociaux, et Leedza publie pour vous aux jours prévus. Vous approuvez d’abord chaque publication : rien ne part sans que vous l’ayez vu." },
        { q: "Peut-il aussi gérer mes publicités ?", a: "Oui. Leedza diffuse des publicités sur Instagram et d’autres réseaux sociaux avec l’audience, les textes et le budget de votre plan. Vous les approuvez avant leur lancement. Vos dépenses publicitaires s’ajoutent au prix de Leedza." },
        { q: "Puis-je modifier ce qu’il écrit ?", a: "Oui. Dites-le avec vos mots, par exemple « rends-le plus amusant » ou « déplace-le à vendredi ». Vous voyez d’abord le changement et ne le gardez que s’il vous plaît." },
        { q: "Quelle est la différence avec ChatGPT ?", a: "Leedza part de votre site web et de vos produits. Il garde le plan avec ses dates et son budget, indique d’où viennent les chiffres externes et s’en sert pour créer les images de vos publications." },
        { q: "Combien ça coûte ?", a: "Free coûte $0 : un plan par mois pour une marque, avec deux semaines de publications et une publicité visibles. Les offres payantes commencent à $10 par mois et montrent les trois mois." },
        { q: "Que sont les crédits ?", a: "Les crédits paient le travail au-delà de la rédaction du plan, comme les images, les vidéos et les modifications. Le bouton affiche le coût avant que vous appuyiez. Si une image échoue, ses crédits vous sont rendus." },
      ],
    },
    end: {
      title: "Commencez par votre site web.",
      body: "Saisissez son adresse sur leedza.com et voyez quels produits Leedza trouve.",
      questions: "Des questions ? Écrivez à",
    },
  },
};

export function getLeedzaCopy(lang: Lang): LeedzaCopy {
  return copy[lang];
}
