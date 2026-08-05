export default function Footer() {
  return (
    <footer className="border-t border-border mt-24 py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-light">#NameStattKönnen</p>
          <p className="text-sm text-muted mt-1">Open Source. Kostenlos. Für alle.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted">
          <a href="https://www.antidiskriminierungsstelle.de" target="_blank" rel="noopener"
            className="hover:text-ink transition-colors">
            Antidiskriminierungsstelle des Bundes →
          </a>
          <a href="https://github.com/rintuchowdory/name-statt-koennen" target="_blank" rel="noopener"
            className="hover:text-ink transition-colors">
            GitHub Repository →
          </a>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted">
          <a href="./impressum.html" className="hover:text-ink transition-colors">
            Impressum
          </a>
          <a href="./datenschutz.html" className="hover:text-ink transition-colors">
            Datenschutz
          </a>
        </div>
        <p className="text-xs text-muted">MIT Lizenz · 2025</p>
      </div>
    </footer>
  );
}
