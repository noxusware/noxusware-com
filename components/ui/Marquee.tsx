import { cn } from "@/lib/utils";

export default function Marquee({
  items,
  className,
  slow = false,
}: {
  items: string[];
  className?: string;
  slow?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("overflow-hidden", className)}>
      <div className={cn("marquee-track", slow && "[animation-duration:40s]")}>
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap text-2xl font-medium tracking-tight text-ink/40 md:text-3xl"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
