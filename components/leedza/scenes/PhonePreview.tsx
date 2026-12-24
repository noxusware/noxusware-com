import Image from "next/image";
import { samplePlan } from "@/lib/leedza";
import { cn } from "@/lib/utils";

/** Four pictures of the same bag, so the steps read as one product's journey. Pale ones take dark text. */
const pictures = [
  { src: "/leedza/photos/bag-shop.webp", pale: true },
  { src: "/leedza/photos/bag-post.webp", pale: false },
  { src: "/leedza/photos/bag-ad.webp", pale: true },
  { src: "/leedza/photos/bag-close.webp", pale: false },
];

// Sizes are shares of the phone's width (cqw), so a small phone shows the same picture as a large one.
const tag = "w-fit rounded-full px-[3.8cqw] py-[1.3cqw] text-[3.9cqw] leading-snug font-semibold";
const title = "mt-[3.8cqw] text-[9.5cqw] font-semibold leading-[1.05] tracking-tight";

const screens = [
  <>
    <p className={cn(tag, "bg-black text-white")}>Product found</p>
    <p className={title}>{samplePlan.product}</p>
    <p className="mt-[2.5cqw] text-[4.4cqw] leading-snug">northfieldgoods.com</p>
  </>,
  <>
    <p className={cn(tag, "bg-white text-black")}>Post, 29 December</p>
    <p className={title}>{samplePlan.post.title}</p>
    <p className="mt-[2.5cqw] text-[4.4cqw] leading-snug">You approve, Leedza posts it.</p>
  </>,
  <>
    <p className={cn(tag, "bg-black text-white")}>Ad</p>
    <p className={title}>{samplePlan.product}</p>
    <p className="mt-[2.5cqw] text-[4.4cqw] leading-snug">You approve, Leedza runs it.</p>
    <p className="mt-[5cqw] rounded-full bg-black py-[3.2cqw] text-center text-[4.4cqw] leading-snug font-semibold text-white">Shop now</p>
  </>,
  <>
    <p className="ms-auto w-fit max-w-[88%] rounded-[5cqw] rounded-br-[1.5cqw] bg-white px-[5cqw] py-[3.2cqw] text-[4.4cqw] font-medium leading-snug text-black">
      What’s next for the backpack?
    </p>
    <p className="mt-[2.5cqw] w-fit max-w-[92%] rounded-[5cqw] rounded-bl-[1.5cqw] bg-[#1e6b52] px-[5cqw] py-[3.2cqw] text-[4.4cqw] font-medium leading-snug text-white">
      A post on 29 December: “{samplePlan.post.title}”
    </p>
    <p className="mt-[3.8cqw] text-[4.4cqw] leading-snug">Answered from your plan</p>
  </>,
];

/** A phone showing what each thing Leedza works with does for one product. */
export default function PhonePreview({ step }: { step: number }) {
  return (
    <div
      lang="en"
      dir="ltr"
      className="@container relative mx-auto aspect-[9/18.5] h-full max-h-[min(74svh,44rem)] overflow-hidden rounded-[2.6rem] border-[7px] border-[#1d1d1f] bg-black text-white shadow-[0_40px_90px_-40px_rgba(0,0,0,0.5)] lg:h-[74svh]"
    >
      {pictures.map(({ src, pale }, i) => (
        <div
          key={src}
          className={cn(
            "absolute inset-0 transition-[opacity,visibility] duration-500 motion-reduce:transition-none",
            pale ? "text-[#1d1d1f]" : "text-white",
            i !== step && "invisible opacity-0",
          )}
        >
          <Image src={src} alt="" width={840} height={1728} className="absolute inset-0 h-full w-full object-cover" />
          {pale ? null : (
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent via-45% to-black/85" />
          )}
          <p className="absolute inset-x-[6.3cqw] top-[12.6cqw] flex justify-between text-[3.9cqw] font-semibold">
            {samplePlan.shop} <span className="font-normal">{samplePlan.label}</span>
          </p>
          <div className="absolute inset-x-[6.3cqw] bottom-[10cqw]">{screens[i]}</div>
        </div>
      ))}
      <span className="absolute left-1/2 top-[3.2cqw] h-[6.3cqw] w-[25cqw] -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}
