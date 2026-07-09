import { useState, useEffect } from 'react';
import { Wifi, Star, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Bundles', href: '#bundles' },
  { label: 'Proof', href: '#proof' },
  { label: 'Reviews', href: '#reviews' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-obsidian/90 backdrop-blur-md border-b border-steel/30' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-lg bg-gold flex items-center justify-center gold-glow">
            <Wifi className="w-5 h-5 text-obsidian" strokeWidth={2.5} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-heading font-bold text-lg md:text-xl text-stellar tracking-tight">FiveStar</span>
            <span className="font-heading font-semibold text-lg md:text-xl text-gold tracking-tight">Tap</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stellar/70 hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 text-gold fill-gold" />
            ))}
          </div>
          <a
            href="#checkout"
            className="px-5 py-2.5 bg-gold text-obsidian font-heading font-semibold text-sm rounded-lg hover:brightness-110 transition-all gold-glow"
          >
            Get Your Card
          </a>
        </div>

        <button className="md:hidden text-stellar" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-obsidian/95 backdrop-blur-md border-t border-steel/30 px-5 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-stellar/80 hover:text-gold transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#checkout"
            onClick={() => setOpen(false)}
            className="px-5 py-3 bg-gold text-obsidian font-heading font-semibold text-center rounded-lg"
          >
            Get Your Card
          </a>
        </div>
      )}
    </header>
  );
}