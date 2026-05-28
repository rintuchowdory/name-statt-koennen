import { stats } from "../data/cvData";

export default function StatsSection() {
  return (
    <section id="statistiken" className="py-24 px-6 bg-ink text-paper">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-xs tracking-widest text-paper/40 uppercase mb-4">
          02 — Die Zahlen
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-light mb-16 max-w-xl leading-tight">
          Das ist kein Einzelfall.<br />
          <em>Das sind Daten.</em>
        </h2>

        <div className="grid md:grid-cols-3 gap-px bg-paper/10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-ink p-8 md:p-10">
              <p className="font-display text-5xl md:text-6xl font-light text-paper leading-none">
                {stat.value}
              </p>
              <p className="text-paper/60 mt-4 leading-relaxed text-sm max-w-xs">
                {stat.label}
              </p>
              <p className="font-mono text-xs text-paper/30 mt-4">{stat.source}</p>
            </div>
          ))}
        </div>

        <p className="text-paper/40 text-sm mt-8 leading-relaxed max-w-lg">
          Quellen: IZA Institute of Labor Economics, SVR-Forschungsbereich,
          Antidiskriminierungsstelle des Bundes. Alle Studien basieren auf kontrollierten
          Feldexperimenten mit identischen Bewerbungsunterlagen.
        </p>
      </div>
    </section>
  );
}
