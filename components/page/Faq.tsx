import { PageSection } from "@/components/page/kit";

/** Questions that open one by one. The answers are in the page from the start, so search engines read them too. */
export default function Faq({ title, items }: { title: string; items: [question: string, answer: string][] }) {
  return (
    <PageSection title={title}>
      <div className="max-w-4xl border-b border-line lg:ms-auto">
        {items.map(([question, answer]) => (
          <details key={question} className="group border-t border-line">
            <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-5 text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
              {question}
              <span
                aria-hidden="true"
                className="text-3xl font-normal leading-none text-muted transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </PageSection>
  );
}
