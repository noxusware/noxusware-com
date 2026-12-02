import { content } from "@/lib/content";
import Marquee from "@/components/ui/Marquee";

export default function Logos() {
  return (
    <section className="border-b border-line py-10">
      <p className="container-x mb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted">
        Built for teams that run marketing in
      </p>
      <Marquee items={content.segments} />
    </section>
  );
}
