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
        { label: "क्या मिलता है", href: "/leedza#platform" },
        { label: "कैसे काम करता है", href: "/leedza#workflow" },
        { label: "चैनल", href: "/leedza#channels" },
        { label: "कीमत", href: "/leedza#pricing" },
        { label: "सवाल", href: "/leedza#faq" },
      ],
      companyLinks: [
        { label: "हमारे बारे में", href: "/about" },
        { label: "टीम", href: "/team" },
        { label: "ब्लॉग", href: "/blog" },
        { label: "करियर", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          {
            topic: "AI ऑटोमेशन",
            items: [
              { label: "Leedza", href: "/leedza" },
            ],
          },
          {
            topic: "सेवाएँ",
            items: [
              { label: "वेबसाइट डेवलपमेंट", href: "/website-development" }, { label: "ऑनलाइन दुकानें", href: "/ecommerce-website-development" }, { label: "वेबसाइट रीडिज़ाइन", href: "/website-redesign" },
              { label: "सोशल मीडिया प्रबंधन", href: "/social-media-management" },
              { label: "B2B ऑनलाइन सेवाएँ", href: "/b2b-online-services" },
            ],
          },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "वेबसाइट, सोशल मीडिया प्रबंधन और Leedza, हमारा AI मार्केटिंग प्लानर।",
    },
  },

  es: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "Qué obtienes", href: "/leedza#platform" },
        { label: "Cómo funciona", href: "/leedza#workflow" },
        { label: "Canales", href: "/leedza#channels" },
        { label: "Precios", href: "/leedza#pricing" },
        { label: "Preguntas", href: "/leedza#faq" },
      ],
      companyLinks: [
        { label: "Nosotros", href: "/about" },
        { label: "Equipo", href: "/team" },
        { label: "Blog", href: "/blog" },
        { label: "Empleo", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "Automatización IA", items: [{ label: "Leedza", href: "/leedza" }] },
          { topic: "Servicios", items: [{ label: "Desarrollo web", href: "/website-development" }, { label: "Tiendas en línea", href: "/ecommerce-website-development" }, { label: "Rediseño web", href: "/website-redesign" }, { label: "Gestión de redes sociales", href: "/social-media-management" }, { label: "Servicios B2B en línea", href: "/b2b-online-services" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "Sitios web, gestión de redes sociales y Leedza, nuestro planificador de marketing con IA.",
    },
  },

  fr: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "Contenu", href: "/leedza#platform" },
        { label: "Fonctionnement", href: "/leedza#workflow" },
        { label: "Canaux", href: "/leedza#channels" },
        { label: "Tarifs", href: "/leedza#pricing" },
        { label: "Questions", href: "/leedza#faq" },
      ],
      companyLinks: [
        { label: "À propos", href: "/about" },
        { label: "Équipe", href: "/team" },
        { label: "Blog", href: "/blog" },
        { label: "Carrières", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "Automatisation IA", items: [{ label: "Leedza", href: "/leedza" }] },
          { topic: "Services", items: [{ label: "Développement web", href: "/website-development" }, { label: "Boutiques en ligne", href: "/ecommerce-website-development" }, { label: "Refonte de site web", href: "/website-redesign" }, { label: "Gestion des réseaux sociaux", href: "/social-media-management" }, { label: "Services B2B en ligne", href: "/b2b-online-services" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "Sites web, gestion des réseaux sociaux et Leedza, notre planificateur marketing IA.",
    },
  },

  mr: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "काय मिळते", href: "/leedza#platform" },
        { label: "कसे काम करते", href: "/leedza#workflow" },
        { label: "चॅनेल", href: "/leedza#channels" },
        { label: "किंमत", href: "/leedza#pricing" },
        { label: "प्रश्न", href: "/leedza#faq" },
      ],
      companyLinks: [
        { label: "आमच्याबद्दल", href: "/about" },
        { label: "टीम", href: "/team" },
        { label: "ब्लॉग", href: "/blog" },
        { label: "करिअर", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "AI ऑटोमेशन", items: [{ label: "Leedza", href: "/leedza" }] },
          { topic: "सेवा", items: [{ label: "वेबसाइट डेव्हलपमेंट", href: "/website-development" }, { label: "ऑनलाइन दुकाने", href: "/ecommerce-website-development" }, { label: "वेबसाइट रीडिझाइन", href: "/website-redesign" }, { label: "सोशल मीडिया व्यवस्थापन", href: "/social-media-management" }, { label: "B2B ऑनलाइन सेवा", href: "/b2b-online-services" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "वेबसाइट, सोशल मीडिया व्यवस्थापन आणि Leedza, आमचा AI मार्केटिंग प्लॅनर.",
    },
  },

  gu: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "શું મળે છે", href: "/leedza#platform" },
        { label: "કેવી રીતે કામ કરે છે", href: "/leedza#workflow" },
        { label: "ચેનલો", href: "/leedza#channels" },
        { label: "કિંમત", href: "/leedza#pricing" },
        { label: "પ્રશ્નો", href: "/leedza#faq" },
      ],
      companyLinks: [
        { label: "અમારા વિશે", href: "/about" },
        { label: "ટીમ", href: "/team" },
        { label: "બ્લોગ", href: "/blog" },
        { label: "કારકિર્દી", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "AI ઓટોમેશન", items: [{ label: "Leedza", href: "/leedza" }] },
          { topic: "સેવાઓ", items: [{ label: "વેબસાઇટ ડેવલપમેન્ટ", href: "/website-development" }, { label: "ઑનલાઇન દુકાન", href: "/ecommerce-website-development" }, { label: "વેબસાઇટ રીડિઝાઇન", href: "/website-redesign" }, { label: "સોશિયલ મીડિયા વ્યવસ્થાપન", href: "/social-media-management" }, { label: "B2B ઑનલાઇન સેવાઓ", href: "/b2b-online-services" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "વેબસાઇટ, સોશિયલ મીડિયા વ્યવસ્થાપન અને Leedza, અમારું AI માર્કેટિંગ પ્લાનર.",
    },
  },

  zh: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "您会得到", href: "/leedza#platform" },
        { label: "运作方式", href: "/leedza#workflow" },
        { label: "渠道", href: "/leedza#channels" },
        { label: "价格", href: "/leedza#pricing" },
        { label: "常见问题", href: "/leedza#faq" },
      ],
      companyLinks: [
        { label: "关于我们", href: "/about" },
        { label: "团队", href: "/team" },
        { label: "博客", href: "/blog" },
        { label: "招聘", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "AI 自动化", items: [{ label: "Leedza", href: "/leedza" }] },
          { topic: "服务", items: [{ label: "网站开发", href: "/website-development" }, { label: "网上商店", href: "/ecommerce-website-development" }, { label: "网站改版", href: "/website-redesign" }, { label: "社交媒体管理", href: "/social-media-management" }, { label: "B2B 在线服务", href: "/b2b-online-services" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "网站开发、社交媒体管理，以及我们的 AI 营销规划工具 Leedza。",
    },
  },

  ja: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "得られるもの", href: "/leedza#platform" },
        { label: "仕組み", href: "/leedza#workflow" },
        { label: "チャネル", href: "/leedza#channels" },
        { label: "料金", href: "/leedza#pricing" },
        { label: "質問", href: "/leedza#faq" },
      ],
      companyLinks: [
        { label: "私たちについて", href: "/about" },
        { label: "チーム", href: "/team" },
        { label: "ブログ", href: "/blog" },
        { label: "採用", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "AI 自動化", items: [{ label: "Leedza", href: "/leedza" }] },
          { topic: "サービス", items: [{ label: "ウェブサイト開発", href: "/website-development" }, { label: "オンラインショップ", href: "/ecommerce-website-development" }, { label: "サイトリニューアル", href: "/website-redesign" }, { label: "SNS運用", href: "/social-media-management" }, { label: "B2Bオンラインサービス", href: "/b2b-online-services" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "ウェブサイト制作、SNS運用、そして AI マーケティング計画ツール Leedza。",
    },
  },

  ar: {
    ...en,
    nav: {
      ...en.nav,
      links: [
        { label: "ما تحصل عليه", href: "/leedza#platform" },
        { label: "كيف يعمل", href: "/leedza#workflow" },
        { label: "القنوات", href: "/leedza#channels" },
        { label: "الأسعار", href: "/leedza#pricing" },
        { label: "الأسئلة", href: "/leedza#faq" },
      ],
      companyLinks: [
        { label: "من نحن", href: "/about" },
        { label: "الفريق", href: "/team" },
        { label: "المدونة", href: "/blog" },
        { label: "الوظائف", href: "/career" },
      ],
      product: {
        ...en.nav.product,
        groups: [
          { topic: "الأتمتة بالذكاء الاصطناعي", items: [{ label: "Leedza", href: "/leedza" }] },
          { topic: "الخدمات", items: [{ label: "تطوير المواقع", href: "/website-development" }, { label: "المتاجر الإلكترونية", href: "/ecommerce-website-development" }, { label: "إعادة تصميم المواقع", href: "/website-redesign" }, { label: "إدارة وسائل التواصل", href: "/social-media-management" }, { label: "خدمات B2B عبر الإنترنت", href: "/b2b-online-services" }] },
        ],
      },
    },
    footer: {
      ...en.footer,
      tagline: "مواقع إلكترونية وإدارة وسائل التواصل وLeedza، أداتنا للتخطيط التسويقي بالذكاء الاصطناعي.",
    },
  },
};

export function getContent(lang: Lang): C {
  return content[lang] ?? en;
}
