import { createFileRoute } from "@tanstack/react-router";
import { GrainHeadphones } from "@/components/GrainHeadphones";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MONO — Sound in Grayscale" },
      { name: "description", content: "MONO over-ear headphones. Pure sound, stripped of color." },
      { property: "og:title", content: "MONO — Sound in Grayscale" },
      { property: "og:description", content: "MONO over-ear headphones. Pure sound, stripped of color." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const specs = [
  ["40h", "Battery life"],
  ["−38dB", "Adaptive silence"],
  ["240g", "Weightless feel"],
  ["50mm", "Beryllium drivers"],
];

const models = [
  { name: "MONO I", tone: "Onyx", price: "$349", cls: "bg-foreground/90" },
  { name: "MONO II", tone: "Ash", price: "$429", cls: "bg-muted-foreground" },
  { name: "MONO 0", tone: "Bone", price: "$499", cls: "bg-secondary border border-border" },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="grain-overlay" aria-hidden />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <span className="font-serif text-2xl tracking-tight">MONO</span>
        <nav className="hidden gap-10 text-xs uppercase tracking-[0.25em] text-muted-foreground md:flex">
          <a href="#models" className="transition-colors hover:text-foreground">Models</a>
          <a href="#sound" className="transition-colors hover:text-foreground">Sound</a>
          <a href="#journal" className="transition-colors hover:text-foreground">Journal</a>
        </nav>
        <a href="#models" className="border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background">Shop</a>
      </header>

      <section className="relative mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-[1fr_1.3fr] md:px-10">
        <div className="z-10 flex flex-col justify-center pt-10 md:pt-0">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">Over-ear · Series 01</p>
          <h1 className="font-serif text-6xl leading-[0.9] md:text-8xl">
            Sound,<br /><em className="text-muted-foreground">in grayscale.</em>
          </h1>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Every color removed. Every distraction filtered. What remains is a million grains of pure,
            unbroken sound.
          </p>
          <div className="mt-10 flex items-center gap-6">
            <a href="#models" className="bg-primary px-7 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-80">Explore models</a>
            <span className="text-xs text-muted-foreground">from $349</span>
          </div>
        </div>
        <div className="relative h-[60vh] md:h-[80vh]">
          <GrainHeadphones />
          <p className="pointer-events-none absolute bottom-4 right-0 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Move to disturb · Click to scatter</p>
        </div>
      </section>

      <section id="sound" className="relative mx-auto grid max-w-7xl grid-cols-2 border-y border-border md:grid-cols-4">
        {specs.map(([v, l]) => (
          <div key={l} className="border-border px-6 py-12 not-last:border-r md:px-10">
            <div className="font-serif text-5xl">{v}</div>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{l}</div>
          </div>
        ))}
      </section>

      <section id="models" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10">
        <div className="mb-14 flex items-end justify-between">
          <h2 className="font-serif text-5xl md:text-6xl">Three shades<br /><em className="text-muted-foreground">of quiet.</em></h2>
          <p className="hidden max-w-xs text-sm text-muted-foreground md:block">Anodized aluminium, memory foam and hand-stitched leather. Finished in black, gray or white.</p>
        </div>
        <div className="grid gap-px bg-border md:grid-cols-3">
          {models.map((m) => (
            <article key={m.name} className="group bg-background p-8 transition-colors hover:bg-card">
              <div className="flex aspect-square items-center justify-center">
                <div className={`h-40 w-40 rounded-full transition-transform duration-700 group-hover:scale-110 ${m.cls}`} />
              </div>
              <div className="mt-8 flex items-baseline justify-between">
                <div>
                  <h3 className="font-serif text-3xl">{m.name}</h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{m.tone}</p>
                </div>
                <span className="text-sm">{m.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="journal" className="relative border-t border-border px-6 py-32 text-center">
        <p className="mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          “Silence isn’t empty. <em className="text-muted-foreground">It’s full of answers.”</em>
        </p>
      </section>

      <footer className="relative mx-auto flex max-w-7xl justify-between border-t border-border px-6 py-8 text-xs uppercase tracking-[0.2em] text-muted-foreground md:px-10">
        <span>© 2026 MONO Audio</span>
        <span>Designed in silence</span>
      </footer>
    </div>
  );
}
