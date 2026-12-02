import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost" | "invert";
  size?: "md" | "lg";
  className?: string;
};

const variants: Record<string, string> = {
  primary:
    "bg-accent text-canvas hover:bg-[#ff6a2e] shadow-[0_10px_30px_rgba(255,92,26,0.25)]",
  outline: "border border-line text-ink hover:border-ink/40 hover:bg-white/5",
  ghost: "border border-line text-ink hover:bg-white/5",
  invert:
    "border border-white/20 text-ink hover:bg-white hover:text-canvas transition-colors",
};

const sizes: Record<string, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
        →
      </span>
    </a>
  );
}
