import { Smartphone, Link2, Star, TrendingUp, Wifi } from 'lucide-react';

const MACRO_IMG = 'https://media.base44.com/images/public/6a4d88797258c92eb6684957/b9372a2f8_generated_695a09bf.png';
const TAP_IMG = 'https://media.base44.com/images/public/6a4d88797258c92eb6684957/a2028b9a2_generated_ed7189d9.png';

const steps = [
  {
    icon: Link2,
    title: 'Program Your Link',
    desc: 'Enter your Google review link. We program it directly into the NFC chip of your card. No apps, no QR codes, no friction.',
  },
  {
    icon: Smartphone,
    title: 'Hand It Over',
    desc: 'After a job well done, hand the card to your customer. They tap it against their phone — the review page opens instantly.',
  },
  {
    icon: Star,
    title: 'Collect Reviews',
    desc: 'Customers leave a five-star review in seconds. No searching, no typing URLs, no awkward asks. Just a tap and a star.',
  },
  {
    icon: TrendingUp,
    title: 'Skyrocket Rankings',
    desc: 'More reviews mean higher Google rankings, more calls, and more jobs. Your reputation compounds with every tap.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-steel/20 border border-steel/40 rounded-full mb-5">
            <Wifi className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs font-medium text-gold tracking-wide uppercase">The Mechanism</span>
          </div>
          <h2 className="font-heading font-bold text-stellar text-4xl md:text-6xl tracking-tight max-w-3xl leading-tight">
            From handshake to <span className="text-gold">five stars</span> in four steps.
          </h2>
          <p className="text-stellar/60 text-lg mt-5 max-w-2xl">
            No tech skills needed. No app to download. Just a card that does the heavy lifting for your reputation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="group relative bg-card border border-steel/30 rounded-2xl p-6 md:p-7 hover:border-gold/40 transition-all hover:-translate-y-1.5"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <span className="font-heading font-bold text-5xl text-steel/30 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-heading font-semibold text-stellar text-lg mb-2">{step.title}</h3>
              <p className="text-stellar/60 text-sm leading-relaxed">{step.desc}</p>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-steel/40 z-10" />
              )}
            </div>
          ))}
        </div>

        {/* Visual strip */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-6 mt-6">
          <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 border border-steel/30 group">
            <img src={MACRO_IMG} alt="Macro detail of NFC tap card texture" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
            <p className="absolute bottom-5 left-5 font-heading font-semibold text-stellar text-lg">Precision-crafted matte finish</p>
          </div>
          <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 border border-steel/30 group">
            <img src={TAP_IMG} alt="Hand tapping card against phone" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
            <p className="absolute bottom-5 left-5 font-heading font-semibold text-stellar text-lg">One tap. That's it.</p>
          </div>
        </div>
      </div>
    </section>
  );
}