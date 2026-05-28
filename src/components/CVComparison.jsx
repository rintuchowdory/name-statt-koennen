import { useState } from "react";
import { Check, X, GraduationCap, Briefcase, Code2, Globe, FolderGit2, ChevronLeft, ChevronRight } from "lucide-react";
import { cvPairs } from "../data/cvData";

function Avatar({ initials, variant }) {
  const styles = {
    einladung: "bg-success-bg text-success-text",
    absage: "bg-danger-bg text-danger-text",
  };
  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-medium flex-shrink-0 ${styles[variant]}`}>
      {initials}
    </div>
  );
}

function ResultBadge({ result, text }) {
  if (result === "einladung") {
    return (
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-success-border">
        <div className="w-5 h-5 rounded-full bg-success-bg flex items-center justify-center flex-shrink-0">
          <Check size={11} className="text-success-text" strokeWidth={2.5} />
        </div>
        <span className="text-xs font-medium text-success-text">{text}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-danger-border">
      <div className="w-5 h-5 rounded-full bg-danger-bg flex items-center justify-center flex-shrink-0">
        <X size={11} className="text-danger-text" strokeWidth={2.5} />
      </div>
      <span className="text-xs font-medium text-danger-text">{text}</span>
    </div>
  );
}

function CVRow({ icon: Icon, text }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-border last:border-0">
      <Icon size={14} className="text-muted mt-0.5 flex-shrink-0" strokeWidth={1.5} />
      <span className="text-sm text-ink leading-snug">{text}</span>
    </div>
  );
}

function CVCard({ person, animClass }) {
  const icons = [GraduationCap, Briefcase, Code2, Globe, FolderGit2];
  const fields = [
    person.education,
    person.experience,
    person.skills.join(", "),
    person.languages,
    person.projects,
  ];

  return (
    <div className={`bg-white border border-border rounded-2xl overflow-hidden ${animClass}`}>
      <div className="p-5 border-b border-border flex items-center gap-3">
        <Avatar initials={person.initials} variant={person.result} />
        <div>
          <p className="font-medium text-ink tracking-tight">{person.name}</p>
          <p className="text-xs text-muted mt-0.5">Bewerber·in</p>
        </div>
      </div>
      <div className="p-5">
        {fields.map((field, i) => (
          <CVRow key={i} icon={icons[i]} text={field} />
        ))}
        <ResultBadge result={person.result} text={person.resultText} />
      </div>
    </div>
  );
}

export default function CVComparison() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const pair = cvPairs[current];

  const navigate = (dir) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(prev => (prev + dir + cvPairs.length) % cvPairs.length);
      setAnimating(false);
    }, 200);
  };

  return (
    <section id="vergleich" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <p className="font-mono text-xs tracking-widest text-muted uppercase mb-4">
            01 — Der Vergleich
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light leading-tight max-w-xl">
            Derselbe Lebenslauf.<br />
            <em>Ein einziger Unterschied.</em>
          </h2>
          <p className="text-muted mt-4 max-w-md leading-relaxed">
            Alle folgenden Lebensläufe sind identisch — Abschluss, Erfahrung, Fähigkeiten, Sprachen.
            Der einzige Unterschied ist der Name.
          </p>
        </div>

        {/* Job context bar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-muted font-mono uppercase tracking-wider">Stelle</p>
            <p className="font-medium text-ink mt-1">{pair.job} · {pair.company}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => navigate(-1)}
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted hover:text-ink hover:border-ink transition-all"
              aria-label="Vorheriges Paar">
              <ChevronLeft size={14} />
            </button>
            <span className="font-mono text-xs text-muted w-12 text-center">
              {current + 1} / {cvPairs.length}
            </span>
            <button onClick={() => navigate(1)}
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted hover:text-ink hover:border-ink transition-all"
              aria-label="Naechstes Paar">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* CV grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity duration-200 ${animating ? "opacity-0" : "opacity-100"}`}>
          <CVCard person={pair.german} animClass="animate-slide-in-left" />
          <CVCard person={pair.foreign} animClass="animate-slide-in-right" />
        </div>

        {/* Identical note */}
        <div className="mt-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <p className="text-xs text-muted px-4 text-center">
            Identische Qualifikation — der einzige Unterschied ist der Name
          </p>
          <div className="flex-1 h-px bg-border" />
        </div>

      </div>
    </section>
  );
}
