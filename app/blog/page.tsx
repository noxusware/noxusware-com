import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export default function BlogPage() {
  return (
    <>
      <Navbar showProductLinks={false} />
      <main>
        <section className="border-b border-line bg-canvas">
          <div className="container-x py-28 md:py-40">
            <span className="section-label">Blog</span>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
              Insights &{" "}
              <em className="font-serif font-normal italic text-accent">
                stories.
              </em>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              Thoughts on AI, marketing, and building modern companies. Posts
              coming soon.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
