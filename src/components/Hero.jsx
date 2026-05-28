export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20 pb-12">
      <div className="max-w-5xl mx-auto w-full">

        <div className="grid md:grid-cols-[1fr_auto] gap-12 items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted uppercase mb-8 animate-fade-up">
              Deutschland · Bewerbungsdiskriminierung · 2025
            </p>
            <h1 className="font-display text-6xl md:text-8xl font-light leading-none tracking-tight animate-fade-up animation-delay-100">
              Name statt<br />
              <em className="italic">Können.</em>
            </h1>
            <p className="text-lg text-muted mt-8 max-w-lg leading-relaxed animate-fade-up animation-delay-200">
              Gleiche Qualifikation. Gleicher Abschluss. Gleiche Erfahrung.
              Anderer Name — andere Chancen.
              Wir machen sichtbar, was viele lieber nicht sehen wollen.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-10 animate-fade-up animation-delay-300">
              <a href="#vergleich"
                className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3 rounded-full text-sm font-medium hover:bg-ink/90 transition-colors">
                Den Vergleich sehen
              </a>
              <a href="#mitmachen"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors border border-border rounded-full px-6 py-3">
                Erfahrung teilen
              </a>
            </div>
          </div>

          {/* Stat aside */}
          <div className="hidden md:block border border-border rounded-2xl p-6 min-w-[200px] animate-fade-up animation-delay-400">
            <p className="font-mono text-5xl font-light text-ink">43%</p>
            <p className="text-xs text-muted mt-3 leading-relaxed">
              weniger Rückrufe bei ausländisch klingenden Namen
            </p>
            <p className="font-mono text-xs text-muted/60 mt-3">IZA Institut, 2019</p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex items-center gap-4 animate-fade-up animation-delay-500">
          <div className="w-6 h-10 border border-border rounded-full flex items-start justify-center p-1.5">
            <div className="w-1 h-2 bg-muted rounded-full animate-bounce" />
          </div>
          <span className="text-xs text-muted font-mono tracking-wider">SCROLLEN</span>
        </div>

      </div>
    </section>
  );
}
