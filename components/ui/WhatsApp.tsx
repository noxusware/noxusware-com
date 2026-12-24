"use client";

import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { useLanguage } from "@/hooks/useLanguage";
import { getWhatsappText } from "@/lib/pages/whatsapp";
import { whatsappUrl } from "@/lib/social";

/** Opens a WhatsApp chat with Noxusware. Sits below the "back to top" button on every page. */
export default function WhatsApp() {
  const { lang } = useLanguage();
  const text = getWhatsappText(lang);

  return (
    <a
      href={whatsappUrl(text.message)}
      target="_blank"
      rel="noopener"
      aria-label={text.label}
      className="fixed bottom-5 right-5 z-50 grid size-13 place-items-center rounded-full bg-[#1f7a55] text-white shadow-lg ring-1 ring-white/20 transition-transform duration-300 hover:scale-108 motion-reduce:transition-none"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
