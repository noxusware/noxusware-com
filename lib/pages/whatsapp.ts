import type { Lang } from "@/lib/i18n";

type Text = {
  /** The floating button, for screen readers. */
  label: string;
  /** Heading on the contact page. */
  title: string;
  /** Already typed when WhatsApp opens. The visitor can change it before sending. */
  message: string;
};

const text: Record<Lang, Text> = {
  en: { label: "Chat with us on WhatsApp", title: "WhatsApp or call", message: "Hello Noxusware, I would like to know more about your services." },
  hi: { label: "WhatsApp पर हमसे बात करें", title: "WhatsApp या कॉल करें", message: "नमस्ते Noxusware, मुझे आपकी सेवाओं के बारे में जानकारी चाहिए।" },
  mr: { label: "WhatsApp वर आमच्याशी बोला", title: "WhatsApp किंवा कॉल करा", message: "नमस्कार Noxusware, मला तुमच्या सेवांबद्दल माहिती हवी आहे." },
  gu: { label: "WhatsApp પર અમારી સાથે વાત કરો", title: "WhatsApp અથવા કૉલ કરો", message: "નમસ્તે Noxusware, મને તમારી સેવાઓ વિશે માહિતી જોઈએ છે." },
  zh: { label: "通过 WhatsApp 联系我们", title: "WhatsApp 或电话", message: "您好 Noxusware，我想了解你们的服务。" },
  ja: { label: "WhatsAppで問い合わせる", title: "WhatsAppまたは電話", message: "Noxusware様、サービスについて詳しく知りたいです。" },
  ar: { label: "تواصل معنا عبر WhatsApp", title: "WhatsApp أو اتصال", message: "مرحبًا Noxusware، أودّ معرفة المزيد عن خدماتكم." },
  es: { label: "Escríbenos por WhatsApp", title: "WhatsApp o llamada", message: "Hola, Noxusware. Me gustaría saber más sobre vuestros servicios." },
  fr: { label: "Écrivez-nous sur WhatsApp", title: "WhatsApp ou appel", message: "Bonjour Noxusware, je souhaite en savoir plus sur vos services." },
};

export const getWhatsappText = (lang: Lang) => text[lang];
