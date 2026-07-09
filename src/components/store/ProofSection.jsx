import { useRef, useState } from 'react';
import { Star, TrendingUp, TrendingDown, Wifi } from 'lucide-react';

export default function ProofSection() {
  const [pos, setPos] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(5, Math.min(95, x)));
  };

  return (
    <section id="proof" className="relative py-24 md:py-32 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-steel/20 border border-steel/40 rounded-full mb-5">
            <TrendingUp className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs font-medium text-gold tracking-wide uppercase">The Proof</span>
          </div>
          <h2 className="font-heading font-bold text-stellar text-4xl md:text-6xl tracking-tight max-w-3xl leading-tight">
            Watch your ranking <span className="text-gold">skyrocket</span>.
          </h2>
          <p className="text-stellar/60 text-lg mt-5 max-w-2xl">
            Drag the slider. See what happens when reviews start pouring in.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full h-[420px] md:h-[500px] rounded-2xl overflow-hidden border border-steel/30 cursor-ew-resize select-none card-shadow"
          onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        >
          {/* After (5-star) — full background */}
          <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-card to-steel/10 flex flex-col items-center justify-center p-6 md:p-10">
            <div className="text-center max-w-md">
              <div className="flex items-center justify-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-gold fill-gold" />
                ))}
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full mb-4">
                <TrendingUp className="w-4 h-4 text-gold" />
                <span className="text-gold font-heading font-bold text-lg">5.0</span>
                <span className="text-stellar/50 text-sm">· 127 reviews</span>
              </div>
              <p className="font-heading font-bold text-stellar text-2xl md:text-3xl mb-2">Your Business</p>
              <p className="text-gold font-semibold text-lg mb-1">Ranking: #1 in your area</p>
              <p className="text-stellar/60 text-sm">Calls booking out 3 weeks ahead</p>
            </div>
          </div>

          {/* Before (2-star) — clipped */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-steel/20 via-obsidian to-obsidian flex flex-col items-center justify-center p-6 md:p-10"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <div className="text-center max-w-md">
              <div className="flex items-center justify-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-8 h-8 ${i < 2 ? 'text-stellar/30 fill-stellar/20' : 'text-steel/30'}`} />
                ))}
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-steel/20 border border-steel/40 rounded-full mb-4">
                <TrendingDown className="w-4 h-4 text-stellar/40" />
                <span className="text-stellar/40 font-heading font-bold text-lg">2.1</span>
                <span className="text-stellar/30 text-sm">· 3 reviews</span>
              </div>
              <p className="font-heading font-bold text-stellar/40 text-2xl md:text-3xl mb-2">Your Business</p>
              <p className="text-stellar/40 font-semibold text-lg mb-1">Ranking: Page 3</p>
              <p className="text-stellar/30 text-sm">Crickets on the phone</p>
            </div>
          </div>

          {/* Slider handle */}
          <div className="absolute top-0 bottom-0 w-1 bg-gold z-10" style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gold rounded-full flex items-center justify-center gold-glow">
              <Wifi className="w-6 h-6 text-obsidian" />
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 px-3 py-1 bg-steel/30 backdrop-blur-sm rounded-full text-xs text-stellar/50 font-medium">Before</div>
          <div className="absolute top-4 right-4 px-3 py-1 bg-gold/20 backdrop-blur-sm rounded-full text-xs text-gold font-medium">After</div>
        </div>

        <p className="text-center text-stellar/40 text-sm mt-4">← Drag to see the difference →</p>
      </div>
    </section>
  );
}