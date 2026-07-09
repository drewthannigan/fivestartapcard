import { useState, useEffect } from 'react';
import { Star, Zap } from 'lucide-react';

export default function StickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-50 bg-obsidian/95 backdrop-blur-md border-t border-gold/30 transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3 gap-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 text-gold fill-gold" />
            ))}
          </div>
          <div className="flex flex-col">
            <span className="text-stellar text-sm font-heading font-bold">From $29</span>
            <span className="text-gold text-[10px] font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" /> 48 cards left this batch
            </span>
          </div>
        </div>
        <a
          href="#checkout"
          className="flex items-center gap-1.5 px-5 py-2.5 bg-gold text-obsidian font-heading font-bold rounded-lg text-sm gold-glow"
        >
          <Zap className="w-4 h-4" /> Order Now
        </a>
      </div>
    </div>
  );
}