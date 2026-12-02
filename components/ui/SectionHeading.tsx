import Tag from "./Tag";

export default function SectionHeading({
  tag,
  title,
  lead,
  className,
}: {
  tag?: string;
  title: string;
  lead?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {tag ? <Tag>{tag}</Tag> : null}
      <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {lead ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
