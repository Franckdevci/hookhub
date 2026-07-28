import { ArrowRight, GitBranch, Sparkle } from "lucide-react";

interface HeroProps {
  totalHooks: number;
}

export default function Hero({ totalHooks }: HeroProps) {
  return (
    <div className="-mx-4 sm:-mx-6 lg:-mx-8 mb-8">
      <section className="relative overflow-hidden border-b border-cream-dark bg-cream px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        {/* Soft warm glow, top right */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-clay/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-clay/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div
            className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-clay/30 bg-white/60 px-3.5 py-1 text-xs font-medium tracking-wide text-clay-dark"
            style={{ animationDelay: "0ms" }}
          >
            <Sparkle size={12} className="shrink-0" />
            Community-powered
          </div>

          <h1
            className="animate-fade-in-up mt-7 font-serif text-5xl leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Hooks for the way
            <br />
            <span className="italic text-clay-dark">you</span>{" "}
            use Claude&nbsp;Code
          </h1>

          <p
            className="animate-fade-in-up mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-ink/60"
            style={{ animationDelay: "150ms" }}
          >
            A curated directory of community-built hooks for every lifecycle
            event — copy one straight into your{" "}
            <code className="rounded-md bg-ink/5 px-1.5 py-0.5 font-mono text-[0.9em] text-ink/80">
              settings.json
            </code>
            .
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-in-up mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "210ms" }}
          >
            <a
              href="#hooks"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/10 active:translate-y-0"
            >
              Browse hooks
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="https://github.com/anthropics/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-transparent px-6 py-3 text-sm font-semibold text-ink/70 transition-all hover:-translate-y-0.5 hover:border-ink/30 hover:text-ink active:translate-y-0"
            >
              <GitBranch size={15} />
              Submit a hook
            </a>
          </div>

          {/* Stats */}
          <div
            className="animate-fade-in-up mx-auto mt-14 flex max-w-md items-center justify-center gap-6 border-t border-ink/10 pt-8 sm:gap-10"
            style={{ animationDelay: "270ms" }}
          >
            <div>
              <p className="font-serif text-3xl text-ink">{totalHooks}</p>
              <p className="mt-1 text-xs text-ink/50">Hooks indexed</p>
            </div>
            <div className="h-8 w-px bg-ink/10" />
            <div>
              <p className="font-serif text-3xl text-ink">30+</p>
              <p className="mt-1 text-xs text-ink/50">Event types</p>
            </div>
            <div className="h-8 w-px bg-ink/10" />
            <div>
              <p className="font-serif text-3xl text-ink">5</p>
              <p className="mt-1 text-xs text-ink/50">Languages</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
