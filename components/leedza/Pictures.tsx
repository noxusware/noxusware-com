import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { samplePlan as s } from "@/lib/leedza";

/** Drawn copies of Leedza's screens. The app is in English, so the pictures are too. */
function Picture({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure
      aria-label={label}
      lang="en"
      dir="ltr"
      className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface text-ink"
    >
      {children}
    </figure>
  );
}

function Top({ title, sub, photo }: { title: string; sub: string; photo?: string }) {
  return (
    <div className="flex items-center gap-4 border-b border-line p-5">
      {photo ? (
        <span className="h-16 w-16 shrink-0 overflow-hidden rounded-lg">
          <Image src={photo} alt="" width={540} height={540} className="h-full w-full scale-150 object-cover" />
        </span>
      ) : null}
      <div className="min-w-0">
        <p className="text-lg font-semibold tracking-tight">{title}</p>
        <p className="text-sm text-muted">{sub}</p>
      </div>
      <span className="ml-auto self-start whitespace-nowrap text-xs text-muted">{s.label}</span>
    </div>
  );
}

export function PlanPicture() {
  return (
    <Picture label="Example plan for a product from a sample shop">
      <Top title={s.product} sub={s.shop} photo="/leedza/example-backpack.webp" />
      <p className="p-5 text-xl font-semibold leading-snug tracking-tight">{s.summary}</p>
      <ul className="grid grid-cols-3 border-t border-line">
        {s.months.map((m, i) => (
          <li
            key={m.name}
            className={cn(
              "p-3 sm:p-5",
              i === 0 ? "bg-accent/10" : "border-l border-line",
            )}
          >
            <span className="block text-sm text-muted">Month {i + 1}</span>
            <span className="block font-semibold">{m.name}</span>
            <span className="mt-3 block text-lg font-semibold sm:mt-6">{m.budget}</span>
            <span className="block text-sm text-muted">{m.share}% of budget</span>
          </li>
        ))}
      </ul>
    </Picture>
  );
}

export function ProductsPicture() {
  return (
    <Picture label="Products found on the sample shop's website">
      <Top title="Products" sub={s.found} />
      <ul className="divide-y divide-line">
        {s.products.map((p) => (
          <li key={p.name} className="flex items-center gap-4 px-5 py-4">
            <span className="min-w-0">
              <span className="block font-semibold">{p.name}</span>
              <span className="block text-sm text-muted">{p.variants}</span>
            </span>
            <span
              className={cn(
                "ml-auto whitespace-nowrap text-sm",
                p.ready ? "font-semibold text-accent" : "text-muted",
              )}
            >
              {p.status}
            </span>
          </li>
        ))}
      </ul>
    </Picture>
  );
}

export function WeekPicture({ done = 2 }: { done?: number }) {
  return (
    <Picture label="One week of the sample plan">
      <Top title="This week" sub={s.week} />
      <ul className="divide-y divide-line">
        {s.tasks.map((task, i) => ({ ...task, done: i < done })).map((t) => (
          <li key={t.title} className="flex items-center gap-4 px-5 py-4">
            <span
              className={cn(
                "grid h-5 w-5 shrink-0 place-items-center rounded border text-xs font-bold transition-colors duration-300",
                t.done ? "border-accent bg-accent text-canvas" : "border-muted",
              )}
            >
              {t.done ? <span aria-hidden="true">✓</span> : null}
              <span className="sr-only">{t.done ? "Done" : "Not done yet"}</span>
            </span>
            <span className="w-12 shrink-0 text-sm text-muted">{t.day}</span>
            <span className="min-w-0">
              <span className="block font-semibold">{t.title}</span>
              <span className="block text-sm text-muted">{t.kind}</span>
            </span>
          </li>
        ))}
      </ul>
    </Picture>
  );
}

export function PostPicture({ approved = false }: { approved?: boolean }) {
  return (
    <Picture label="A sample post waiting for approval">
      <div className="grid sm:grid-cols-2">
        <Image
          src="/leedza/example-post.webp"
          alt="Sample image: a brown canvas backpack on a street"
          width={540}
          height={675}
          className="h-44 w-full object-cover object-bottom max-sm:[@media(max-height:780px)]:h-20 sm:h-full"
        />
        <div className="flex flex-col p-6 max-sm:[@media(max-height:780px)]:p-4">
          <p className="text-xl font-semibold leading-snug tracking-tight">{s.post.title}</p>
          <p className="mt-1 text-sm text-muted">{s.post.kind}</p>
          <p className="text-sm text-muted">{s.label}</p>
          <p className="mt-6 max-sm:[@media(max-height:780px)]:mt-3">{s.post.caption}</p>
          <div className="mt-auto grid gap-2 pt-8 text-center max-sm:[@media(max-height:780px)]:pt-4 text-sm font-semibold">
            <span className={cn("rounded-full bg-accent px-4 py-3 text-canvas transition-transform duration-300", approved && "scale-95")}>
              {approved ? "✓ Approved" : "Approve"}
            </span>
            <span className="rounded-full border border-line px-4 py-3">Make again · 20 credits</span>
          </div>
        </div>
      </div>
    </Picture>
  );
}
