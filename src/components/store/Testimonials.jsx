import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'M. Sullivan',
    trade: 'Master Electrician',
    quote: "I used to beg clients for reviews. Now I just hand them the card. My Google rating went from 3.8 to 4.9 in four months. I'm booked solid.",
    rating: 5,
  },
  {
    name: 'D. Castillo',
    trade: 'Plumbing & HVAC',
    quote: "This little card tripled my review count. We went from page two to the top of the map pack. Best $99 I've ever spent on my business.",
    rating: 5,
  },
  {
    name: 'R. Whitfield',
    trade: 'Roofing Contractor',
    quote: "Handed these to my crew of six. Every job now ends with a tap and a five-star review. My phone hasn't stopped ringing since.",
    rating: 5,
  },
  {
    name: 'J. Okafor',
    trade: 'Landscape & Hardscape',
    quote: "Customers actually leave reviews now. The friction was always the problem — this card kills the friction. Simple, brilliant, effective.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="relative py-24 md:py-32 px-5 md:px-8 bg-gradient-to-b from-transparent via-steel/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold/10 border border-gold/30 rounded-full mb-5">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            <span className="text-xs font-medium text-gold tracking-wide uppercase">Real Trades. Real Results.</span>
          </div>
          <h2 className="font-heading font-bold text-stellar text-4xl md:text-6xl tracking-tight max-w-3xl leading-tight">
            They tapped in. <span className="text-gold">They blew up.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="relative bg-card border border-steel/30 rounded-2xl p-7 md:p-8 hover:border-gold/30 transition-colors">
              <Quote className="w-8 h-8 text-gold/30 mb-4" />
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-stellar/80 text-lg leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-steel/20">
                <div className="w-11 h-11 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center">
                  <span className="font-heading font-bold text-gold text-lg">{t.name[0]}</span>
                </div>
                <div>
                  <p className="font-heading font-bold text-stellar text-base">{t.name}</p>
                  <p className="text-gold/80 text-sm font-medium">{t.trade}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 mt-12 md:mt-16">
          {[
            { value: '12,000+', label: 'Cards activated' },
            { value: '340K+', label: 'Reviews generated' },
            { value: '4.9★', label: 'Avg. customer rating' },
            { value: '3.2x', label: 'More calls reported' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-heading font-bold text-gold text-3xl md:text-5xl mb-1 text-glow">{stat.value}</p>
              <p className="text-stellar/50 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}