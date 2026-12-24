import type { Item } from "@/lib/pages/services";
import { cn } from "@/lib/utils";

/** How the work starts. Numbered because the order matters. */
export function StartSteps({ steps, row = false }: { steps: Item[]; row?: boolean }) {
  return (
    <ol className={cn("grid gap-10", row && "md:grid-cols-3 md:gap-8")}>
      {steps.map((step, i) => (
        <li key={step.title} className={cn("flex gap-5", row && "md:flex-col md:gap-6")}>
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line font-semibold tabular-nums"
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 max-w-md leading-relaxed text-muted">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Short lines with a rule between them. */
export function PlainList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item) => (
        <li key={item} className="py-4 text-lg leading-snug">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** What the customer has to bring. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-4 text-xl font-medium leading-snug md:text-2xl">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-1 size-6 shrink-0 text-muted"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}
