import type { BlogBlock } from "@/lib/blog/types";

function Block({ block, tableLabel }: { block: BlogBlock; tableLabel: string }) {
  switch (block.type) {
    case "p":
      return <p className="mt-6">{block.text}</p>;
    case "h2":
      return (
        <h2 className="mt-14 text-[1.75rem] font-semibold leading-tight tracking-tight text-balance md:text-[2.1rem]">
          {block.text}
        </h2>
      );
    case "list": {
      const items = block.items.map((item, i) => (
        <li key={i} className="ps-1.5">
          {item}
        </li>
      ));
      const classes = "mt-6 space-y-3 ps-6 marker:text-muted";
      return block.ordered ? (
        <ol className={`list-decimal ${classes}`}>{items}</ol>
      ) : (
        <ul className={`list-disc ${classes}`}>{items}</ul>
      );
    }
    case "table":
      return (
        <div
          role="region"
          aria-label={tableLabel}
          tabIndex={0}
          className="mt-8 overflow-x-auto overscroll-x-contain pb-2"
        >
          <table
            className={`w-full border-collapse text-start text-base leading-snug ${block.head.length > 2 ? "min-w-[34rem]" : ""}`}
          >
            <thead>
              <tr className="border-b border-ink">
                {block.head.map((cell, i) => (
                  <th key={i} scope="col" className="py-3 pe-6 text-start align-bottom font-semibold last:pe-0">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-line">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="py-3.5 pe-6 text-start align-top font-medium">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="py-3.5 pe-6 align-top tabular-nums text-muted last:pe-0">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note":
      return (
        <p role="note" className="my-10 border-y border-line py-7 text-xl font-medium leading-normal">
          {block.text}
        </p>
      );
  }
}

/** The text of an article in a column of about 65 characters. */
export default function ArticleBody({ blocks, tableLabel }: { blocks: BlogBlock[]; tableLabel: string }) {
  return (
    <div className="mx-auto max-w-[36rem] text-lg leading-[1.7] [overflow-wrap:break-word] [&>:first-child]:mt-0">
      {blocks.map((block, i) => (
        <Block key={i} block={block} tableLabel={tableLabel} />
      ))}
    </div>
  );
}
