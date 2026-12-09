import { content as en } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

type C = typeof en;

const content: Partial<Record<Lang, C>> = {
  en,

  hi: {
    ...en,
    announcement: {
      pill: "नया",
      text: "रणनीति इंजन v2 अब बजट और KPI की सिफारिश करता है।",
      cta: "देखें क्या बदला",
      href: "#platform",
    },
    nav: {
      ...en.nav,
      links: [
        { label: "दृष्टिकोण", href: "/marketing-tool#approach" },
        { label: "प्लेटफ़ॉर्म", href: "/marketing-tool#platform" },
        { label: "वर्कफ़्लो", href: "/marketing-tool#workflow" },
        { label: "चैनल", href: "/marketing-tool#channels" },
        { label: "एकीकरण", href: "/marketing-tool#integrations" },
      ],
      companyLinks: [
        { label: "हमारे बारे में", href: "/about" },
        { label: "ब्लॉग", href: "/blog" },
        { label: "करियर", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          {
            topic: "AI स्वचालन",
            items: [
              { label: "मार्केटिंग स्वचालन", href: "/marketing-tool" },
              { label: "रेस्तरां स्वचालन", href: "#" },
            ],
          },
          {
            topic: "ऑनलाइन उपस्थिति",
            items: [
              { label: "वेबसाइट विकास", href: "/website-development" },
              { label: "सोशल मीडिया प्रबंधन", href: "#" },
              { label: "B2B ऑनलाइन सेवाएँ", href: "#" },
            ],
          },
        ],
      },
    },
    hero: {
      ...en.hero,
      tag: "रणनीति इंजन v2 — बजट और KPI, स्वचालित",
      headline: "मार्केटिंग रणनीति और निष्पादन,",
      headlineAccent: "AI द्वारा संचालित।",
      sub: "NoxusWare आपके व्यवसाय पर शोध करता है, रणनीति बनाता है, बजट और KPI की सिफारिश करता है, फिर निष्पादन में मदद करता है — सब एक ही प्लेटफ़ॉर्म में।",
      dashboard: {
        ...en.hero.dashboard,
        title: "स्वचालन",
      },
    },
    about: {
      ...en.about,
      label: "S.01 / दृष्टिकोण",
      tag: "हमारा दृष्टिकोण",
      statement:
        "उन व्यवसायों के लिए एक AI मार्केटिंग प्लेटफ़ॉर्म जो बिना अनुमान के विकास चाहते हैं — यह व्यवसाय पर शोध करता है, रणनीति बनाता है, और निष्पादन तक साथ रहता है।",
      points: [
        { index: "01", title: "पहले शोध", body: "उत्पाद, दर्शक, बाज़ार और प्रतिस्पर्धी — हर सिफारिश का तथ्यात्मक आधार।" },
        { index: "02", title: "पठनीय रणनीति", body: "स्थिति, चैनल, बजट विभाजन और KPI, ताकि आप समीक्षा और समायोजन कर सकें।" },
        { index: "03", title: "निष्पादन शामिल", body: "अभियान योजनाएँ उनके परिणामों से जुड़ी रहती हैं, ताकि योजना बेहतर होती रहे।" },
      ],
      plan: {
        ...en.about.plan,
        label: "रणनीति अवलोकन",
        status: "सक्रिय",
        rows: [
          { label: "स्थिति", value: "रोज़मर्रा की ज़रूरतें, सरल बनाई गईं" },
          { label: "चैनल", value: "सर्च • मेटा • वीडियो" },
          { label: "बजट आवंटन", value: "", bar: { core: 70, social: 20, testing: 10 } },
          { label: "प्रमुख KPI", value: "CTR • CVR • ROAS" },
        ],
      },
    },
    platform: {
      ...en.platform,
      label: "S.02 / प्लेटफ़ॉर्म",
      tag: "हमारा प्लेटफ़ॉर्म",
      title: "आपके मार्केटिंग वर्कफ़्लो के लिए एक AI-संचालित सिस्टम।",
      lead: "आपके व्यवसाय संदर्भ और बाज़ार शोध का लाभ उठाकर, NoxusWare आपको अवसर से एक कार्रवाई योग्य योजना तक ले जाता है।",
      cells: [
        { index: "01", title: "बिज़नेस इंटेलिजेंस", body: "रणनीति से पहले व्यवसाय की तथ्यात्मक तस्वीर बनाने के लिए उत्पाद, दर्शक, बाज़ार और प्रतिस्पर्धियों का विश्लेषण करें।", size: "lg", dark: true },
        { index: "02", title: "AI मार्केटिंग रणनीति", body: "व्यावसायिक संदर्भ को स्थिति, चैनल चयन और एक क्रमबद्ध अभियान योजना में बदलें।", size: "sm" },
        { index: "03", title: "बजट सिफारिशें", body: "योजना के प्रत्येक चरण के लिए अनुशंसित विभाजन के साथ कोर, सोशल और परीक्षण चैनलों पर खर्च आवंटित करें।", size: "md" },
        { index: "04", title: "KPI योजना", body: "किसी भी अभियान के लॉन्च से पहले CTR, CVR, ROAS जैसे मेट्रिक्स परिभाषित करें।", size: "md" },
        { index: "05", title: "अभियान निष्पादन", body: "एक संरचित, दोहराए जाने योग्य वर्कफ़्लो के साथ योजना से लाइव अभियानों तक जाएँ।", size: "sm" },
        { index: "06", title: "निरंतर अनुकूलन", body: "चैनलों पर प्रदर्शन ट्रैक करें और डेटा के आधार पर योजना को बेहतर बनाते रहें।", size: "lg" },
      ],
      cta: "पूरा उत्पाद देखें",
    },
    workflow: {
      ...en.workflow,
      label: "S.03 / वर्कफ़्लो",
      tag: "यह कैसे काम करता है",
      title: "आपके व्यवसाय से एक कार्रवाई योग्य रणनीति तक, चार चरणों में।",
      steps: [
        { index: "01", title: "अपने व्यवसाय के बारे में बताएं", body: "अपनी वेबसाइट और बुनियादी जानकारी दर्ज करें। शुरू करने के लिए बस यही चाहिए।", cta: { label: "शुरू करें", href: "#contact" }, visual: { label: "इनपुट", value: "वेबसाइट + व्यवसाय संदर्भ", dark: true } },
        { index: "02", title: "AI आपके व्यवसाय पर शोध करता है", body: "NoxusWare उत्पाद, दर्शक, बाज़ार और प्रतिस्पर्धियों का विश्लेषण करता है।", cta: { label: "शोध परत देखें", href: "#platform" }, visual: { label: "शोध", value: "उत्पाद • दर्शक • बाज़ार" } },
        { index: "03", title: "अपनी रणनीति बनाएं", body: "रणनीति, चैनल, बजट और KPI प्राप्त करें — समीक्षा और साझा करने योग्य।", cta: { label: "चैनल देखें", href: "#channels" }, visual: { label: "रणनीति", value: "चैनल • बजट • KPI" } },
        { index: "04", title: "निष्पादित करें और सुधारें", body: "अभियान लॉन्च करें, प्रदर्शन ट्रैक करें और अनुकूलित करें।", cta: { label: "परिणाम देखें", href: "#customers" }, visual: { label: "निष्पादन", value: "लॉन्च • ट्रैक • अनुकूलन", dark: true } },
      ],
    },
    channels: {
      ...en.channels,
      label: "S.05 / चैनल",
      tag: "चैनल",
      title: "जिन चैनलों की हम योजना, बजट और अनुकूलन करते हैं।",
      lead: "हर सिफारिश एक चैनल, बजट हिस्सेदारी और मापने योग्य परिणाम से जुड़ी होती है।",
      items: [
        { index: "01", title: "सर्च", body: "इरादे के आसपास नियोजित कोर मांग अधिग्रहण।" },
        { index: "02", title: "सोशल", body: "मेटा और LinkedIn दर्शक निर्माण, रीटार्गेटिंग और रचनात्मक परीक्षण के लिए।" },
        { index: "03", title: "वीडियो", body: "अभियान योजना के अनुसार जागरूकता और विचार प्रारूप।" },
        { index: "04", title: "ईमेल", body: "पेड चैनलों के समान KPI से जुड़ा प्रतिधारण और लाइफसाइकिल संदेश।" },
        { index: "05", title: "डिस्प्ले", body: "नए प्रारूपों और दर्शकों के परीक्षण के लिए छोटे, नियंत्रित बजट।" },
      ],
    },
    customers: {
      ...en.customers,
      label: "S.06 / ग्राहक",
      tag: "ग्राहक",
      title: "टीमें अनुमान लगाना बंद करके अभियान शुरू करती हैं।",
      quotes: [
        { text: "हम एक बैठक में खाली पृष्ठ से पूर्ण चैनल योजना और बजट तक पहुँच गए।", initials: "RM", name: "रोहन मेहता", role: "संस्थापक, D2C ब्रांड" },
        { text: "खर्च से पहले KPI परिभाषित होते हैं, इसलिए हमें पता होता है कि अच्छा क्या है।", initials: "PN", name: "प्रिया नायर", role: "मार्केटिंग लीड" },
        { text: "यह हमारे व्यवसाय को ऐसे पढ़ता है जैसे कोई यहाँ पहले से काम करता हो।", initials: "AS", name: "आदित्य शर्मा", role: "स्टार्टअप संस्थापक" },
      ],
    },
    integrations: {
      ...en.integrations,
      label: "S.07 / एकीकरण",
      tag: "एकीकरण",
      title: "आपके पहले से उपयोग किए जा रहे टूल से जुड़ता है।",
      lead: "NoxusWare आपके मौजूदा मार्केटिंग स्टैक के अंदर बैठने के लिए डिज़ाइन किया गया है।",
    },
    faq: {
      ...en.faq,
      label: "FAQ",
      title: "प्रश्नों के उत्तर।",
      items: [
        { q: "NoxusWare मेरे व्यवसाय के लिए क्या कर सकता है?", a: "NoxusWare शोध करता है, रणनीति बनाता है, बजट और KPI की सिफारिश करता है, और निष्पादन में मदद करता है — सब एक जगह।" },
        { q: "AI मेरी रणनीति कैसे बनाता है?", a: "यह आपके व्यवसाय संदर्भ का विश्लेषण कर संरचित सिफारिशें बनाता है।" },
        { q: "शुरू करने के लिए मुझे क्या चाहिए?", a: "बस आपकी वेबसाइट और बुनियादी जानकारी।" },
        { q: "क्या यह मेरे उद्योग के लिए काम करता है?", a: "हाँ। रणनीतियाँ प्रत्येक व्यवसाय संदर्भ के अनुसार अनुकूलित होती हैं।" },
        { q: "क्या मैं अपना बजट और KPI उपयोग कर सकता हूँ?", a: "हाँ। सिफारिशें आपके बजट और लक्ष्यों के अनुसार समायोज्य हैं।" },
      ],
    },
    contact: {
      ...en.contact,
      label: "S.08 / आगे",
      title: "मार्केटिंग को सरल बनाने के लिए तैयार?",
      cta: "शुरू करें",
    },
    footer: {
      ...en.footer,
      tagline: "आधुनिक व्यवसायों के लिए AI-संचालित रणनीति और मार्केटिंग स्वचालन।",
      columns: [
        { title: "प्लेटफ़ॉर्म", links: [{ label: "विशेषताएँ", href: "/marketing-tool#platform" }, { label: "चैनल", href: "/marketing-tool#channels" }, { label: "वर्कफ़्लो", href: "/marketing-tool#workflow" }] },
        { title: "समाधान", links: [{ label: "स्टार्टअप", href: "/marketing-tool#customers" }, { label: "ई-कॉमर्स और D2C", href: "/marketing-tool#customers" }, { label: "एजेंसियाँ", href: "/marketing-tool#customers" }, { label: "बढ़ते ब्रांड", href: "/marketing-tool#customers" }] },
        { title: "कंपनी", links: [{ label: "संपर्क", href: "/inquiry" }, { label: "हमारे बारे में", href: "/about" }, { label: "नियम और शर्तें", href: "/terms" }, { label: "गोपनीयता नीति", href: "/privacy" }] },
      ],
    },
  },

  es: {
    ...en,
    announcement: { pill: "Nuevo", text: "El motor de estrategia v2 ahora recomienda presupuestos y KPIs.", cta: "Ver qué cambió", href: "#platform" },
    nav: {
      ...en.nav,
      links: [
        { label: "Enfoque", href: "/marketing-tool#approach" },
        { label: "Plataforma", href: "/marketing-tool#platform" },
        { label: "Flujo de trabajo", href: "/marketing-tool#workflow" },
        { label: "Canales", href: "/marketing-tool#channels" },
        { label: "Integraciones", href: "/marketing-tool#integrations" },
      ],
      companyLinks: [
        { label: "Nosotros", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Carrera", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "Automatización IA", items: [{ label: "Automatización de marketing", href: "/marketing-tool" }, { label: "Automatización de restaurantes", href: "#" }] },
          { topic: "Presencia en línea", items: [{ label: "Desarrollo web", href: "/website-development" }, { label: "Gestión de redes sociales", href: "#" }, { label: "Servicios B2B en línea", href: "#" }] },
        ],
      },
    },
    hero: {
      ...en.hero,
      tag: "Motor de estrategia v2 — presupuestos y KPIs, automatizados",
      headline: "Estrategia y ejecución de marketing,",
      headlineAccent: "impulsadas por IA.",
      sub: "NoxusWare investiga tu negocio, construye la estrategia, recomienda presupuestos y KPIs, y luego te ayuda a ejecutar — todo en una plataforma.",
      dashboard: { ...en.hero.dashboard, title: "Automatización" },
    },
    about: {
      ...en.about,
      label: "S.01 / Enfoque",
      tag: "Nuestro enfoque",
      statement: "Una plataforma de marketing con IA para negocios que quieren crecer sin adivinanzas.",
      points: [
        { index: "01", title: "Investigar primero", body: "Productos, audiencia, mercado y competidores — la base de cada recomendación." },
        { index: "02", title: "Estrategia legible", body: "Posicionamiento, canales, presupuesto y KPIs, estructurados para revisar y ajustar." },
        { index: "03", title: "Ejecución incluida", body: "Los planes se mantienen conectados a los resultados que producen." },
      ],
      plan: {
        ...en.about.plan,
        label: "Resumen de estrategia",
        status: "Activo",
        rows: [
          { label: "Posicionamiento", value: "Esenciales diarios, simplificados" },
          { label: "Canales", value: "Búsqueda • Meta • Video" },
          { label: "Asignación de presupuesto", value: "", bar: { core: 70, social: 20, testing: 10 } },
          { label: "KPIs clave", value: "CTR • CVR • ROAS" },
        ],
      },
    },
    platform: {
      ...en.platform,
      label: "S.02 / Plataforma",
      tag: "Nuestra plataforma",
      title: "Un sistema impulsado por IA para tu flujo de marketing.",
      lead: "Aprovechando el contexto de tu negocio, NoxusWare te lleva de la oportunidad a un plan accionable.",
      cells: [
        { index: "01", title: "Inteligencia de negocio", body: "Analiza productos, audiencia, mercado y competidores.", size: "lg", dark: true },
        { index: "02", title: "Estrategia de marketing IA", body: "Convierte el contexto en posicionamiento, canales y plan.", size: "sm" },
        { index: "03", title: "Recomendaciones de presupuesto", body: "Asigna gasto entre canales principales, sociales y de prueba.", size: "md" },
        { index: "04", title: "Planificación de KPIs", body: "Define las métricas que importan antes del lanzamiento.", size: "md" },
        { index: "05", title: "Ejecución de campañas", body: "Del plan a campañas en vivo con un flujo repetible.", size: "sm" },
        { index: "06", title: "Optimización continua", body: "Rastrea el rendimiento y mejora según los datos.", size: "lg" },
      ],
      cta: "Ver el producto completo",
    },
    workflow: {
      ...en.workflow,
      label: "S.03 / Flujo de trabajo",
      tag: "Cómo funciona",
      title: "De tu negocio a una estrategia accionable, en cuatro pasos.",
      steps: [
        { index: "01", title: "Cuéntanos sobre tu negocio", body: "Ingresa tu sitio web e información básica.", cta: { label: "Empezar", href: "#contact" }, visual: { label: "Entrada", value: "Sitio web + contexto", dark: true } },
        { index: "02", title: "La IA investiga tu negocio", body: "NoxusWare analiza productos, audiencia, mercado y competidores.", cta: { label: "Ver investigación", href: "#platform" }, visual: { label: "Investigación", value: "Productos • audiencia • mercado" } },
        { index: "03", title: "Genera tu estrategia", body: "Obtén estrategia, canales, presupuesto y KPIs.", cta: { label: "Ver canales", href: "#channels" }, visual: { label: "Estrategia", value: "Canales • presupuesto • KPIs" } },
        { index: "04", title: "Ejecuta y mejora", body: "Lanza campañas, rastrea y optimiza.", cta: { label: "Ver resultados", href: "#customers" }, visual: { label: "Ejecución", value: "Lanzar • rastrear • optimizar", dark: true } },
      ],
    },
    channels: {
      ...en.channels,
      label: "S.05 / Canales",
      tag: "Canales",
      title: "Canales que planificamos, presupuestamos y optimizamos.",
      lead: "Cada recomendación está ligada a un canal, un presupuesto y un resultado medible.",
      items: [
        { index: "01", title: "Búsqueda", body: "Captura de demanda principal, planificada por intención." },
        { index: "02", title: "Social", body: "Meta y LinkedIn para audiencia y pruebas creativas." },
        { index: "03", title: "Video", body: "Formatos de conciencia y consideración." },
        { index: "04", title: "Email", body: "Retención y ciclo de vida ligados a los mismos KPIs." },
        { index: "05", title: "Display", body: "Presupuestos pequeños para probar formatos y audiencias." },
      ],
    },
    customers: {
      ...en.customers,
      label: "S.06 / Clientes",
      tag: "Clientes",
      title: "Los equipos dejan de adivinar y comienzan a lanzar campañas.",
      quotes: [
        { text: "Pasamos de una página en blanco a un plan completo en una sesión.", initials: "RM", name: "Rohan Mehta", role: "Fundador, marca D2C" },
        { text: "Los KPIs se definen antes de gastar, así sabemos qué es bueno.", initials: "PN", name: "Priya Nair", role: "Líder de marketing" },
        { text: "Lee nuestro negocio como alguien que ya trabaja aquí.", initials: "AS", name: "Aditya Sharma", role: "Fundador de startup" },
      ],
    },
    integrations: {
      ...en.integrations,
      label: "S.07 / Integraciones",
      tag: "Integraciones",
      title: "Se conecta con las herramientas que ya usas.",
      lead: "NoxusWare está diseñado para integrarse a tu stack actual.",
    },
    faq: {
      ...en.faq,
      label: "FAQ",
      title: "Preguntas respondidas.",
      items: [
        { q: "¿Qué puede hacer NoxusWare por mi negocio?", a: "NoxusWare investiga, construye estrategia, recomienda presupuestos y KPIs, y ayuda a ejecutar." },
        { q: "¿Cómo construye la IA mi estrategia?", a: "Analiza tu contexto y lo convierte en recomendaciones estructuradas." },
        { q: "¿Qué necesito para empezar?", a: "Solo tu sitio web e información básica." },
        { q: "¿Funciona para mi industria?", a: "Sí. Las estrategias se adaptan a cada contexto." },
        { q: "¿Puedo usar mi propio presupuesto y KPIs?", a: "Sí. Las recomendaciones son ajustables." },
      ],
    },
    contact: { ...en.contact, label: "S.08 / Siguiente", title: "¿Listo para simplificar el marketing?", cta: "Empezar" },
    footer: {
      ...en.footer,
      tagline: "Estrategia y automatización de marketing con IA para negocios modernos.",
      columns: [
        { title: "Plataforma", links: [{ label: "Características", href: "/marketing-tool#platform" }, { label: "Canales", href: "/marketing-tool#channels" }, { label: "Flujo", href: "/marketing-tool#workflow" }] },
        { title: "Soluciones", links: [{ label: "Startups", href: "/marketing-tool#customers" }, { label: "E-commerce y D2C", href: "/marketing-tool#customers" }, { label: "Agencias", href: "/marketing-tool#customers" }, { label: "Marcas en crecimiento", href: "/marketing-tool#customers" }] },
        { title: "Compañía", links: [{ label: "Contacto", href: "/inquiry" }, { label: "Nosotros", href: "/about" }, { label: "Términos y condiciones", href: "/terms" }, { label: "Política de privacidad", href: "/privacy" }] },
      ],
    },
  },

  fr: {
    ...en,
    announcement: { pill: "Nouveau", text: "Le moteur de stratégie v2 recommande budgets et KPIs.", cta: "Voir les changements", href: "#platform" },
    nav: {
      ...en.nav,
      links: [
        { label: "Approche", href: "/marketing-tool#approach" },
        { label: "Plateforme", href: "/marketing-tool#platform" },
        { label: "Flux de travail", href: "/marketing-tool#workflow" },
        { label: "Canaux", href: "/marketing-tool#channels" },
        { label: "Intégrations", href: "/marketing-tool#integrations" },
      ],
      companyLinks: [
        { label: "À propos", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Carrière", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "Automatisation IA", items: [{ label: "Automatisation marketing", href: "/marketing-tool" }, { label: "Automatisation de restaurant", href: "#" }] },
          { topic: "Présence en ligne", items: [{ label: "Développement web", href: "/website-development" }, { label: "Gestion des réseaux sociaux", href: "#" }, { label: "Services B2B en ligne", href: "#" }] },
        ],
      },
    },
    hero: {
      ...en.hero,
      tag: "Moteur de stratégie v2 — budgets et KPIs automatisés",
      headline: "Stratégie et exécution marketing,",
      headlineAccent: "propulsées par l'IA.",
      sub: "NoxusWare étudie votre activité, construit la stratégie, recommande budgets et KPIs, puis vous aide à exécuter — tout sur une plateforme.",
      dashboard: { ...en.hero.dashboard, title: "Automatisation" },
    },
    about: {
      ...en.about,
      label: "S.01 / Approche",
      tag: "Notre approche",
      statement: "Une plateforme marketing IA pour les entreprises qui veulent croître sans incertitude.",
      points: [
        { index: "01", title: "Recherche d'abord", body: "Produits, audience, marché et concurrents — la base factuelle." },
        { index: "02", title: "Stratégie lisible", body: "Positionnement, canaux, budget et KPIs, structurés pour révision." },
        { index: "03", title: "Exécution incluse", body: "Les plans restent connectés aux résultats qu'ils produisent." },
      ],
      plan: {
        ...en.about.plan,
        label: "Aperçu de la stratégie",
        status: "Actif",
        rows: [
          { label: "Positionnement", value: "Essentiels du quotidien, simplifiés" },
          { label: "Canaux", value: "Recherche • Meta • Vidéo" },
          { label: "Allocation budgétaire", value: "", bar: { core: 70, social: 20, testing: 10 } },
          { label: "KPIs clés", value: "CTR • CVR • ROAS" },
        ],
      },
    },
    platform: {
      ...en.platform,
      label: "S.02 / Plateforme",
      tag: "Notre plateforme",
      title: "Un système IA pour votre flux marketing.",
      lead: "NoxusWare vous mène de l'opportunité à un plan actionnable.",
      cells: [
        { index: "01", title: "Intelligence d'affaires", body: "Analyse produits, audience, marché et concurrents.", size: "lg", dark: true },
        { index: "02", title: "Stratégie marketing IA", body: "Transforme le contexte en positionnement et canaux.", size: "sm" },
        { index: "03", title: "Recommandations budgétaires", body: "Répartissez les dépenses entre les canaux.", size: "md" },
        { index: "04", title: "Planification des KPIs", body: "Définissez les métriques qui comptent avant le lancement.", size: "md" },
        { index: "05", title: "Exécution des campagnes", body: "Du plan aux campagnes en direct.", size: "sm" },
        { index: "06", title: "Optimisation continue", body: "Suivez les performances et améliorez selon les données.", size: "lg" },
      ],
      cta: "Voir le produit complet",
    },
    workflow: {
      ...en.workflow,
      label: "S.03 / Flux de travail",
      tag: "Comment ça marche",
      title: "De votre activité à une stratégie actionnable, en quatre étapes.",
      steps: [
        { index: "01", title: "Parlez-nous de votre activité", body: "Saisissez votre site web et vos informations de base.", cta: { label: "Commencer", href: "#contact" }, visual: { label: "Entrée", value: "Site web + contexte", dark: true } },
        { index: "02", title: "L'IA étudie votre activité", body: "NoxusWare analyse produits, audience, marché et concurrents.", cta: { label: "Voir la recherche", href: "#platform" }, visual: { label: "Recherche", value: "Produits • audience • marché" } },
        { index: "03", title: "Générez votre stratégie", body: "Obtenez stratégie, canaux, budget et KPIs.", cta: { label: "Voir les canaux", href: "#channels" }, visual: { label: "Stratégie", value: "Canaux • budget • KPIs" } },
        { index: "04", title: "Exécutez et améliorez", body: "Lancez des campagnes, suivez et optimisez.", cta: { label: "Voir les résultats", href: "#customers" }, visual: { label: "Exécution", value: "Lancer • suivre • optimiser", dark: true } },
      ],
    },
    channels: {
      ...en.channels,
      label: "S.05 / Canaux",
      tag: "Canaux",
      title: "Des canaux planifiés, budgétés et optimisés.",
      lead: "Chaque recommandation est liée à un canal, un budget et un résultat mesurable.",
      items: [
        { index: "01", title: "Recherche", body: "Capture de la demande principale, planifiée par intention." },
        { index: "02", title: "Social", body: "Meta et LinkedIn pour l'audience et les tests créatifs." },
        { index: "03", title: "Vidéo", body: "Formats de notoriété et de considération." },
        { index: "04", title: "Email", body: "Rétention et cycle de vie liés aux mêmes KPIs." },
        { index: "05", title: "Display", body: "Petits budgets pour tester formats et audiences." },
      ],
    },
    customers: {
      ...en.customers,
      label: "S.06 / Clients",
      tag: "Clients",
      title: "Les équipes arrêtent de deviner et lancent des campagnes.",
      quotes: [
        { text: "D'une page blanche à un plan complet en une session.", initials: "RM", name: "Rohan Mehta", role: "Fondateur, marque D2C" },
        { text: "Les KPIs sont définis avant toute dépense.", initials: "PN", name: "Priya Nair", role: "Responsable marketing" },
        { text: "Il lit notre activité comme quelqu'un d'interne.", initials: "AS", name: "Aditya Sharma", role: "Fondateur de startup" },
      ],
    },
    integrations: {
      ...en.integrations,
      label: "S.07 / Intégrations",
      tag: "Intégrations",
      title: "Se connecte aux outils que vous utilisez déjà.",
      lead: "NoxusWare s'intègre à votre stack marketing existant.",
    },
    faq: {
      ...en.faq,
      label: "FAQ",
      title: "Questions et réponses.",
      items: [
        { q: "Que peut faire NoxusWare pour mon activité ?", a: "NoxusWare étudie, construit une stratégie, recommande budgets et KPIs, et aide à exécuter." },
        { q: "Comment l'IA construit-elle ma stratégie ?", a: "Elle analyse votre contexte et produit des recommandations structurées." },
        { q: "De quoi ai-je besoin pour commencer ?", a: "Juste votre site web et vos informations de base." },
        { q: "Fonctionne-t-il pour mon secteur ?", a: "Oui. Les stratégies s'adaptent à chaque contexte." },
        { q: "Puis-je utiliser mon propre budget et mes KPIs ?", a: "Oui. Les recommandations sont ajustables." },
      ],
    },
    contact: { ...en.contact, label: "S.08 / Suite", title: "Prêt à simplifier le marketing ?", cta: "Commencer" },
    footer: {
      ...en.footer,
      tagline: "Stratégie et automatisation marketing IA pour les entreprises modernes.",
      columns: [
        { title: "Plateforme", links: [{ label: "Fonctionnalités", href: "/marketing-tool#platform" }, { label: "Canaux", href: "/marketing-tool#channels" }, { label: "Flux", href: "/marketing-tool#workflow" }] },
        { title: "Solutions", links: [{ label: "Startups", href: "/marketing-tool#customers" }, { label: "E-commerce et D2C", href: "/marketing-tool#customers" }, { label: "Agences", href: "/marketing-tool#customers" }, { label: "Marques en croissance", href: "/marketing-tool#customers" }] },
        { title: "Entreprise", links: [{ label: "Contact", href: "/inquiry" }, { label: "À propos", href: "/about" }, { label: "Conditions générales", href: "/terms" }, { label: "Politique de confidentialité", href: "/privacy" }] },
      ],
    },
  },
};

export function getContent(lang: Lang): C {
  return content[lang] ?? en;
}
