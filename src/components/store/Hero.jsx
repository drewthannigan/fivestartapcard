import { Wifi, Star, ArrowRight, Check } from 'lucide-react';

const CARD_IMG = 'https://media.base44.com/images/public/user_6a2623b6f20be16fccc3b195/1ae53c390_IMG_3525.jpeg';
const HERO_BG = 'https://media.base44.com/images/public/6a4d88797258c92eb6684957/80a013444_generated_f76a781a.png';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 md:pt-0 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src={HERO_BG} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />
      </div>

      {/* Signal path decorative lines */}
      <div className="absolute top-1/2 left-0 right-0 h-px signal-line opacity-20 z-0" />
      <div className="absolute top-1/3 left-1/2 w-72 h-72 bg-gold/10 rounded-full blur-[120px] z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center py-12">
        {/* Left: headline */}
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold/10 border border-gold/30 rounded-full self-start">
            <Wifi className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs font-medium text-gold tracking-wide uppercase">NFC-Powered Review Cards</span>
          </div>

          <h1 className="font-heading font-bold text-stellar leading-[0.95] tracking-tight text-5xl md:text-7xl lg:text-8xl">
            RANK HIGHER.
            <br />
            <span className="text-gold text-glow">TAP</span> LOUDER.
          </h1>

          <p className="text-stellar/70 text-lg md:text-xl leading-relaxed max-w-lg">
            The five-star Google review tap card for home service businesses. Hand it to a customer, they tap their phone, and your Google rankings skyrocket — no app, no hassle.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="#checkout"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-gold text-obsidian font-heading font-semibold rounded-xl hover:brightness-110 transition-all gold-glow text-base"
            >
              Get Your Card
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-steel text-stellar font-heading font-semibold rounded-xl hover:border-gold hover:text-gold transition-all text-base"
            >
              See How It Works
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm text-stellar/60">
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-gold" /> Works on any phone</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-gold" /> No app required</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-gold" /> Setup in 60 seconds</span>
          </div>
        </div>

        {/* Right: product card */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-md animate-float">
            {/* Glow behind card */}
            <div className="absolute inset-0 bg-gold/15 rounded-3xl blur-3xl scale-110" />
            {/* Card */}
            <div className="relative card-shadow rounded-2xl overflow-hidden border border-steel/40">
              <img src={CARD_IMG} alt="FiveStar Tap Card — Google Review NFC Card" className="w-full h-auto" />
            </div>
            {/* Floating star badge */}
            <div className="absolute -top-4 -right-2 md:-right-6 bg-obsidian border border-gold/40 rounded-2xl px-4 py-3 card-shadow animate-pulse-glow">
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-xs text-stellar/70 font-medium">5.0 Rating Boost</p>
            </div>
            {/* Tap indicator */}
            <div className="absolute -bottom-3 -left-2 md:-left-6 bg-gold text-obsidian rounded-xl px-4 py-2.5 card-shadow">
              <p className="font-heading font-bold text-sm flex items-center gap-1.5">
                <Wifi className="w-4 h-4" /> Just Tap
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-obsidian to-transparent z-0" />
    </section>
  );
}