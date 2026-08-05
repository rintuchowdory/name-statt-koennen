export default function CTASection() {
  return (
    <section id="mitmachen" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-xs tracking-widest text-muted uppercase mb-4">
          03 — Mitmachen
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Share story */}
          <div className="border border-border rounded-2xl p-8">
            <h3 className="font-display text-2xl font-light mb-3">
              Deine Erfahrung teilen
            </h3>
            <p className="text-sm text-muted leading-relaxed mb-6">
              Anonym, sicher, ohne Beweisnot. Jede Geschichte macht
              das Bild vollstaendiger. Kein Klarname, keine Pflichtfelder.
            </p>
            <a href="mailto:rintuchowdory@yahoo.com?subject=Erfahrungsbericht%20%E2%80%93%20Name%20statt%20K%C3%B6nnen"
              className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 transition-colors">
              Erfahrung einreichen
            </a>
          </div>

          {/* Dev contribute */}
          <div className="border border-border rounded-2xl p-8">
            <h3 className="font-display text-2xl font-light mb-3">
              Als Entwickler·in beitragen
            </h3>
            <p className="text-sm text-muted leading-relaxed mb-4">
              React, TypeScript, Supabase, Cloudflare Workers. Open Source, MIT-Lizenz.
              Issues und Pull Requests sind willkommen.
            </p>
            <div className="bg-ink rounded-xl p-4 font-mono text-xs text-paper/80 mb-5">
              <p className="text-paper/40 mb-1"># Projekt lokal starten</p>
              <p>git clone github.com/rintuchowdory/</p>
              <p className="ml-4">name-statt-koennen</p>
              <p>npm install && npm run dev</p>
            </div>
            <a href="https://github.com/rintuchowdory/name-statt-koennen"
              target="_blank" rel="noopener"
              className="inline-flex items-center gap-2 text-sm border border-border rounded-full px-5 py-2.5 text-muted hover:text-ink hover:border-ink transition-colors">
              GitHub öffnen →
            </a>
          </div>
        </div>

        {/* Final statement */}
        <div className="mt-16 pt-16 border-t border-border text-center">
          <p className="font-display text-3xl md:text-4xl font-light text-ink max-w-2xl mx-auto leading-tight">
            <em>Können sollte zählen.</em><br />
            Nicht der Name.
          </p>
          <p className="font-mono text-sm text-muted mt-6 tracking-widest">#NAMESTATTKÖNNEN</p>
        </div>
      </div>
    </section>
  );
}
