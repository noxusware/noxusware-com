import type { Metadata } from "next";
import MovedToLeedza from "@/components/leedza/MovedToLeedza";

export const metadata: Metadata = {
  title: "Leedza by Noxusware",
  alternates: { canonical: "/leedza/" },
  robots: { index: false, follow: true },
};

/** The old address of the Leedza page, kept so links already shared still work. */
export default function OldLeedzaAddress() {
  return <MovedToLeedza />;
}
