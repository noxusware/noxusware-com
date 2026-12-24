/** Noxusware's own pages elsewhere: shown in the footer and told to search engines. */
export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/noxusware_official/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/noxusware/" },
];

/** The number on the Google Business Profile. Keep both the same. */
export const PHONE = "+919112273234";
export const PHONE_SHOWN = "+91 91122 73234";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(message)}`;
