import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper/90 backdrop-blur-sm border-b border-border">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted">#</span>
          <span className="font-display text-lg font-light tracking-tight">NameStattKönnen</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["Vergleich", "Erfahrungen", "Statistiken", "Mitmachen"].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="text-sm text-muted hover:text-ink transition-colors duration-200 tracking-wide">
              {link}
            </a>
          ))}
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-muted hover:text-ink"
          aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-paper border-b border-border px-6 py-4 flex flex-col gap-4">
          {["Vergleich", "Erfahrungen", "Statistiken", "Mitmachen"].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-sm text-muted hover:text-ink">
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
