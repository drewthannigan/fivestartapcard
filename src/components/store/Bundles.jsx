import { useState } from 'react';
import { Check, Star, Zap, Users, Building2 } from 'lucide-react';

const bundles = [
  {
    id: 'starter',
    name: 'Starter',
    icon: Zap,
    tagline: 'Solo pros & independent contractors',
    price: 29,
    perCard: 29,
    quantity: 1,
    features: [
      '1 NFC review tap card',
      'Programmed with your Google link',
      'Works on all phones',
      'Setup in 60 seconds',
      'Matte white premium finish',
    ],
    highlight: false,
  },
  {
    id: 'team',
    name: 'Team',
    icon: Users,
    tagline: 'Crews of 3–10 technicians',
    price: 99,
    perCard: 19.8,
    quantity: 5,
    features: [
      '5 NFC review tap cards',
      'All programmed with your link',
      'Works on all phones',
      'Priority programming',
      'Matte white premium finish',
      'Free shipping',
    ],
    highlight: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building2,
    tagline: 'Fleets of 20+',
    price: 349,
    perCard: 17.45,
    quantity: 20,
    features: [
      '20 NFC review tap cards',
      'All programmed with your link',
      'Bulk link management',
      'Dedicated support specialist',
      'Custom branding available',
      'Free expedited shipping',
    ],
    highlight: false,
  },
];

export default function Bundles() {
  const [selected, setSelected] = useState('team');

  return (
    <section id="bundles" className="relative py-24 md:py-32 px-5 md:px-8 bg-gradient-to-b from-transparent via-steel/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold/10 border border-gold/30 rounded-full mb-5">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            <span className="text-xs font-medium text-gold tracking-wide uppercase">Choose Your Bundle</span>
          </div>
          <h2 className="font-heading font-bold text-stellar text-4xl md:text-6xl tracking-tight max-w-3xl leading-tight">
            Pick your <span className="text-gold">firepower</span>.
          </h2>
          <p className="text-stellar/60 text-lg mt-5 max-w-2xl">
            Whether you're a solo operator or running a fleet, there's a bundle built for your scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {bundles.map((bundle) => {
            const isSelected = selected === bundle.id;
            return (
              <button
                key={bundle.id}
                onClick={() => setSelected(bundle.id)}
                className={`group relative text-left rounded-2xl p-7 md:p-8 border transition-all duration-300 ${
                  isSelected
                    ? 'border-gold bg-card gold-glow -translate-y-2'
                    : 'border-steel/30 bg-card/60 hover:border-steel/60 hover:-translate-y-1'
                } ${bundle.highlight && !isSelected ? 'border-gold/30' : ''}`}
              >
                {bundle.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gold text-obsidian text-xs font-heading font-bold rounded-full whitespace-nowrap">
                    MOST POPULAR
                  </div>
                )}

                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-gold text-obsidian' : 'bg-gold/10 text-gold'
                  }`}>
                    <bundle.icon className="w-6 h-6" />
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'border-gold bg-gold' : 'border-steel'
                  }`}>
                    {isSelected && <Check className="w-3 h-3 text-obsidian" strokeWidth={3} />}
                  </div>
                </div>

                <h3 className="font-heading font-bold text-stellar text-2xl mb-1">{bundle.name}</h3>
                <p className="text-stellar/50 text-sm mb-5">{bundle.tagline}</p>

                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-heading font-bold text-stellar text-4xl">${bundle.price}</span>
                </div>
                <p className="text-stellar/50 text-sm mb-6">
                  {bundle.quantity} card{bundle.quantity > 1 ? 's' : ''} · ${bundle.perCard.toFixed(2)}/card
                </p>

                <ul className="space-y-3">
                  {bundle.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-stellar/70">
                      <Check className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="#checkout"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-obsidian font-heading font-semibold rounded-xl hover:brightness-110 transition-all gold-glow"
          >
            Get the {bundles.find((b) => b.id === selected).name} Bundle
            <Star className="w-5 h-5 fill-obsidian" />
          </a>
        </div>
      </div>
    </section>
  );
}

export { bundles };