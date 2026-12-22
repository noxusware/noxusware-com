import { content as en } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

type C = typeof en;

const content: Partial<Record<Lang, C>> = {
  en,

  hi: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "कैसे काम करता है", href: "/marketing-tool#workflow" },
        { label: "क्या मिलता है", href: "/marketing-tool#platform" },
        { label: "चैनल", href: "/marketing-tool#channels" },
        { label: "कीमत", href: "/marketing-tool#pricing" },
        { label: "सवाल", href: "/marketing-tool#faq" },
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
              { label: "Leedza", href: "/marketing-tool" },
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
    footer: {
      ...en.footer,
      tagline: "आधुनिक व्यवसायों के लिए AI-संचालित रणनीति और मार्केटिंग स्वचालन।",
      columns: [
        { title: "Leedza", links: [{ label: "विशेषताएँ", href: "/marketing-tool#platform" }, { label: "चैनल", href: "/marketing-tool#channels" }, { label: "वर्कफ़्लो", href: "/marketing-tool#workflow" }] },
        { title: "समाधान", links: [{ label: "स्टार्टअप", href: "/marketing-tool#customers" }, { label: "ई-कॉमर्स और D2C", href: "/marketing-tool#customers" }, { label: "एजेंसियाँ", href: "/marketing-tool#customers" }, { label: "बढ़ते ब्रांड", href: "/marketing-tool#customers" }] },
        { title: "कंपनी", links: [{ label: "संपर्क", href: "/inquiry" }, { label: "हमारे बारे में", href: "/about" }, { label: "नियम और शर्तें", href: "/terms" }, { label: "गोपनीयता नीति", href: "/privacy" }] },
      ],
    },
  },

  es: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "Cómo funciona", href: "/marketing-tool#workflow" },
        { label: "Qué obtienes", href: "/marketing-tool#platform" },
        { label: "Canales", href: "/marketing-tool#channels" },
        { label: "Precios", href: "/marketing-tool#pricing" },
        { label: "Preguntas", href: "/marketing-tool#faq" },
      ],
      companyLinks: [
        { label: "Nosotros", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Carrera", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "Automatización IA", items: [{ label: "Leedza", href: "/marketing-tool" }, { label: "Automatización de restaurantes", href: "#" }] },
          { topic: "Presencia en línea", items: [{ label: "Desarrollo web", href: "/website-development" }, { label: "Gestión de redes sociales", href: "#" }, { label: "Servicios B2B en línea", href: "#" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "Estrategia y automatización de marketing con IA para negocios modernos.",
      columns: [
        { title: "Leedza", links: [{ label: "Características", href: "/marketing-tool#platform" }, { label: "Canales", href: "/marketing-tool#channels" }, { label: "Flujo", href: "/marketing-tool#workflow" }] },
        { title: "Soluciones", links: [{ label: "Startups", href: "/marketing-tool#customers" }, { label: "E-commerce y D2C", href: "/marketing-tool#customers" }, { label: "Agencias", href: "/marketing-tool#customers" }, { label: "Marcas en crecimiento", href: "/marketing-tool#customers" }] },
        { title: "Compañía", links: [{ label: "Contacto", href: "/inquiry" }, { label: "Nosotros", href: "/about" }, { label: "Términos y condiciones", href: "/terms" }, { label: "Política de privacidad", href: "/privacy" }] },
      ],
    },
  },

  fr: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "Fonctionnement", href: "/marketing-tool#workflow" },
        { label: "Contenu", href: "/marketing-tool#platform" },
        { label: "Canaux", href: "/marketing-tool#channels" },
        { label: "Tarifs", href: "/marketing-tool#pricing" },
        { label: "Questions", href: "/marketing-tool#faq" },
      ],
      companyLinks: [
        { label: "À propos", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Carrière", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "Automatisation IA", items: [{ label: "Leedza", href: "/marketing-tool" }, { label: "Automatisation de restaurant", href: "#" }] },
          { topic: "Présence en ligne", items: [{ label: "Développement web", href: "/website-development" }, { label: "Gestion des réseaux sociaux", href: "#" }, { label: "Services B2B en ligne", href: "#" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "Stratégie et automatisation marketing IA pour les entreprises modernes.",
      columns: [
        { title: "Leedza", links: [{ label: "Fonctionnalités", href: "/marketing-tool#platform" }, { label: "Canaux", href: "/marketing-tool#channels" }, { label: "Flux", href: "/marketing-tool#workflow" }] },
        { title: "Solutions", links: [{ label: "Startups", href: "/marketing-tool#customers" }, { label: "E-commerce et D2C", href: "/marketing-tool#customers" }, { label: "Agences", href: "/marketing-tool#customers" }, { label: "Marques en croissance", href: "/marketing-tool#customers" }] },
        { title: "Entreprise", links: [{ label: "Contact", href: "/inquiry" }, { label: "À propos", href: "/about" }, { label: "Conditions générales", href: "/terms" }, { label: "Politique de confidentialité", href: "/privacy" }] },
      ],
    },
  },

  mr: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "कसे काम करते", href: "/marketing-tool#workflow" },
        { label: "काय मिळते", href: "/marketing-tool#platform" },
        { label: "चॅनेल", href: "/marketing-tool#channels" },
        { label: "किंमत", href: "/marketing-tool#pricing" },
        { label: "प्रश्न", href: "/marketing-tool#faq" },
      ],
      companyLinks: [
        { label: "आमच्याबद्दल", href: "/about" },
        { label: "ब्लॉग", href: "/blog" },
        { label: "करिअर", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "AI ऑटोमेशन", items: [{ label: "Leedza", href: "/marketing-tool" }, { label: "रेस्टॉरंट ऑटोमेशन", href: "#" }] },
          { topic: "ऑनलाइन उपस्थिती", items: [{ label: "वेबसाइट विकास", href: "/website-development" }, { label: "सोशल मीडिया व्यवस्थापन", href: "#" }, { label: "B2B ऑनलाइन सेवा", href: "#" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "आधुनिक व्यवसायांसाठी AI-चालित रणनीती आणि मार्केटिंग ऑटोमेशन.",
      columns: [
        { title: "Leedza", links: [{ label: "वैशिष्ट्ये", href: "/marketing-tool#platform" }, { label: "चॅनेल", href: "/marketing-tool#channels" }, { label: "वर्कफ्लो", href: "/marketing-tool#workflow" }] },
        { title: "उपाय", links: [{ label: "स्टार्टअप", href: "/marketing-tool#customers" }, { label: "ई-कॉमर्स आणि D2C", href: "/marketing-tool#customers" }, { label: "एजन्सी", href: "/marketing-tool#customers" }, { label: "वाढणारे ब्रँड", href: "/marketing-tool#customers" }] },
        { title: "कंपनी", links: [{ label: "संपर्क", href: "/inquiry" }, { label: "आमच्याबद्दल", href: "/about" }, { label: "अटी व शर्ती", href: "/terms" }, { label: "गोपनीयता धोरण", href: "/privacy" }] },
      ],
    },
  },

  gu: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "કેવી રીતે કામ કરે છે", href: "/marketing-tool#workflow" },
        { label: "શું મળે છે", href: "/marketing-tool#platform" },
        { label: "ચેનલો", href: "/marketing-tool#channels" },
        { label: "કિંમત", href: "/marketing-tool#pricing" },
        { label: "પ્રશ્નો", href: "/marketing-tool#faq" },
      ],
      companyLinks: [
        { label: "અમારા વિશે", href: "/about" },
        { label: "બ્લોગ", href: "/blog" },
        { label: "કારકિર્દી", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "AI ઓટોમેશન", items: [{ label: "Leedza", href: "/marketing-tool" }, { label: "રેસ્ટોરન્ટ ઓટોમેશન", href: "#" }] },
          { topic: "ઓનલાઈન હાજરી", items: [{ label: "વેબસાઇટ વિકાસ", href: "/website-development" }, { label: "સોશિયલ મીડિયા વ્યવસ્થાપન", href: "#" }, { label: "B2B ઓનલાઈન સેવાઓ", href: "#" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "આધુનિક વ્યવસાયો માટે AI-સંચાલિત વ્યૂહરચના અને માર્કેટિંગ ઓટોમેશન.",
      columns: [
        { title: "Leedza", links: [{ label: "વિશેષતાઓ", href: "/marketing-tool#platform" }, { label: "ચેનલો", href: "/marketing-tool#channels" }, { label: "વર્કફ્લો", href: "/marketing-tool#workflow" }] },
        { title: "ઉકેલો", links: [{ label: "સ્ટાર્ટઅપ", href: "/marketing-tool#customers" }, { label: "ઈ-કોમર્સ અને D2C", href: "/marketing-tool#customers" }, { label: "એજન્સીઓ", href: "/marketing-tool#customers" }, { label: "વધતી બ્રાન્ડ્સ", href: "/marketing-tool#customers" }] },
        { title: "કંપની", links: [{ label: "સંપર્ક", href: "/inquiry" }, { label: "અમારા વિશે", href: "/about" }, { label: "નિયમો અને શરતો", href: "/terms" }, { label: "ગોપનીયતા નીતિ", href: "/privacy" }] },
      ],
    },
  },

  zh: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "运作方式", href: "/marketing-tool#workflow" },
        { label: "您会得到", href: "/marketing-tool#platform" },
        { label: "渠道", href: "/marketing-tool#channels" },
        { label: "价格", href: "/marketing-tool#pricing" },
        { label: "常见问题", href: "/marketing-tool#faq" },
      ],
      companyLinks: [
        { label: "关于我们", href: "/about" },
        { label: "博客", href: "/blog" },
        { label: "招聘", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "AI 自动化", items: [{ label: "Leedza", href: "/marketing-tool" }, { label: "餐饮自动化", href: "#" }] },
          { topic: "在线业务", items: [{ label: "网站开发", href: "/website-development" }, { label: "社交媒体管理", href: "#" }, { label: "B2B 在线服务", href: "#" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "面向现代企业的 AI 驱动策略和营销自动化。",
      columns: [
        { title: "Leedza", links: [{ label: "功能", href: "/marketing-tool#platform" }, { label: "渠道", href: "/marketing-tool#channels" }, { label: "工作流", href: "/marketing-tool#workflow" }] },
        { title: "解决方案", links: [{ label: "初创公司", href: "/marketing-tool#customers" }, { label: "电商和 D2C", href: "/marketing-tool#customers" }, { label: "代理商", href: "/marketing-tool#customers" }, { label: "成长品牌", href: "/marketing-tool#customers" }] },
        { title: "公司", links: [{ label: "联系", href: "/inquiry" }, { label: "关于我们", href: "/about" }, { label: "条款与条件", href: "/terms" }, { label: "隐私政策", href: "/privacy" }] },
      ],
    },
  },

  ja: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "仕組み", href: "/marketing-tool#workflow" },
        { label: "得られるもの", href: "/marketing-tool#platform" },
        { label: "チャネル", href: "/marketing-tool#channels" },
        { label: "料金", href: "/marketing-tool#pricing" },
        { label: "質問", href: "/marketing-tool#faq" },
      ],
      companyLinks: [
        { label: "私たちについて", href: "/about" },
        { label: "ブログ", href: "/blog" },
        { label: "採用", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "AI 自動化", items: [{ label: "Leedza", href: "/marketing-tool" }, { label: "飲食店自動化", href: "#" }] },
          { topic: "オンライン展開", items: [{ label: "ウェブサイト開発", href: "/website-development" }, { label: "SNS 管理", href: "#" }, { label: "B2B オンラインサービス", href: "#" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "現代のビジネス向けの AI 駆動の戦略とマーケティング自動化。",
      columns: [
        { title: "Leedza", links: [{ label: "機能", href: "/marketing-tool#platform" }, { label: "チャネル", href: "/marketing-tool#channels" }, { label: "ワークフロー", href: "/marketing-tool#workflow" }] },
        { title: "ソリューション", links: [{ label: "スタートアップ", href: "/marketing-tool#customers" }, { label: "EC と D2C", href: "/marketing-tool#customers" }, { label: "代理店", href: "/marketing-tool#customers" }, { label: "成長ブランド", href: "/marketing-tool#customers" }] },
        { title: "会社", links: [{ label: "お問い合わせ", href: "/inquiry" }, { label: "私たちについて", href: "/about" }, { label: "利用規約", href: "/terms" }, { label: "プライバシーポリシー", href: "/privacy" }] },
      ],
    },
  },

  ar: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "كيف يعمل", href: "/marketing-tool#workflow" },
        { label: "ما تحصل عليه", href: "/marketing-tool#platform" },
        { label: "القنوات", href: "/marketing-tool#channels" },
        { label: "الأسعار", href: "/marketing-tool#pricing" },
        { label: "الأسئلة", href: "/marketing-tool#faq" },
      ],
      companyLinks: [
        { label: "من نحن", href: "/about" },
        { label: "المدونة", href: "/blog" },
        { label: "الوظائف", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "أتمتة الذكاء الاصطناعي", items: [{ label: "Leedza", href: "/marketing-tool" }, { label: "أتمتة المطاعم", href: "#" }] },
          { topic: "الحضور الرقمي", items: [{ label: "تطوير المواقع", href: "/website-development" }, { label: "إدارة وسائل التواصل", href: "#" }, { label: "خدمات B2B عبر الإنترنت", href: "#" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "استراتيجية وأتمتة تسويق مدعومة بالذكاء الاصطناعي للشركات الحديثة.",
      columns: [
        { title: "Leedza", links: [{ label: "الميزات", href: "/marketing-tool#platform" }, { label: "القنوات", href: "/marketing-tool#channels" }, { label: "سير العمل", href: "/marketing-tool#workflow" }] },
        { title: "الحلول", links: [{ label: "الشركات الناشئة", href: "/marketing-tool#customers" }, { label: "التجارة الإلكترونية و D2C", href: "/marketing-tool#customers" }, { label: "الوكالات", href: "/marketing-tool#customers" }, { label: "العلامات النامية", href: "/marketing-tool#customers" }] },
        { title: "الشركة", links: [{ label: "اتصل بنا", href: "/inquiry" }, { label: "من نحن", href: "/about" }, { label: "الشروط والأحكام", href: "/terms" }, { label: "سياسة الخصوصية", href: "/privacy" }] },
      ],
    },
  },
};

export function getContent(lang: Lang): C {
  return content[lang] ?? en;
}
