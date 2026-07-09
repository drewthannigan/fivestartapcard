import { useState } from 'react';
import { Check, Loader2, Star, Wifi, Package } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { bundles } from './Bundles';

export default function Checkout() {
  const [selectedBundle, setSelectedBundle] = useState('team');
  const [form, setForm] = useState({
    customer_name: '',
    email: '',
    phone: '',
    business_name: '',
    google_review_link: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const bundle = bundles.find((b) => b.id === selectedBundle);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await base44.entities.Order.create({
        ...form,
        bundle: selectedBundle,
        quantity: bundle.quantity,
        total_price: bundle.price,
        status: 'pending',
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="checkout" className="relative py-24 md:py-32 px-5 md:px-8 bg-stellar text-obsidian">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-gold mx-auto flex items-center justify-center mb-6 gold-glow">
            <Check className="w-10 h-10 text-obsidian" strokeWidth={3} />
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 tracking-tight">Order received!</h2>
          <p className="text-obsidian/70 text-lg mb-2">
            Thanks, {form.customer_name.split(' ')[0]}. We're programming your {bundle.quantity} card{bundle.quantity > 1 ? 's' : ''} now.
          </p>
          <p className="text-obsidian/60 mb-8">
            You'll get a confirmation email at <span className="font-semibold text-obsidian">{form.email}</span> with next steps and a payment link shortly.
          </p>
          <div className="bg-white border border-obsidian/10 rounded-xl p-5 inline-block">
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-gold" />
              <span className="font-heading font-semibold">Order: {bundle.name} Bundle — ${bundle.price}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="checkout" className="relative py-24 md:py-32 px-5 md:px-8 bg-stellar text-obsidian">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold/15 border border-gold/40 rounded-full mb-5">
            <Wifi className="w-3.5 h-3.5 text-gold" />
            <span className="text-xs font-medium text-obsidian tracking-wide uppercase">Command Center</span>
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight">
            Order your cards.
          </h2>
          <p className="text-obsidian/60 text-lg mt-4">
            Tell us your Google review link. We program the cards before they ship.
          </p>
        </div>

        {/* Bundle selector */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {bundles.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBundle(b.id)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                selectedBundle === b.id
                  ? 'border-gold bg-gold/10'
                  : 'border-obsidian/10 bg-white hover:border-obsidian/30'
              }`}
            >
              <p className="font-heading font-bold text-base">{b.name}</p>
              <p className="text-sm text-obsidian/60">{b.quantity} card{b.quantity > 1 ? 's' : ''}</p>
              <p className="font-heading font-bold text-lg mt-1 text-obsidian">${b.price}</p>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-obsidian/10 rounded-2xl p-6 md:p-8 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold mb-2 text-obsidian">Full Name *</label>
              <input
                name="customer_name"
                required
                value={form.customer_name}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border border-obsidian/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent text-base"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-obsidian">Business Name</label>
              <input
                name="business_name"
                value={form.business_name}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border border-obsidian/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent text-base"
                placeholder="Smith & Sons Plumbing"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold mb-2 text-obsidian">Email *</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border border-obsidian/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent text-base"
                placeholder="john@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-obsidian">Phone</label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border border-obsidian/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent text-base"
                placeholder="(555) 123-4567"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-obsidian">Google Review Link *</label>
            <input
              name="google_review_link"
              required
              value={form.google_review_link}
              onChange={handleChange}
              className="w-full px-4 py-3.5 border border-obsidian/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent text-base"
              placeholder="https://g.page/your-business/review"
            />
            <p className="text-sm text-obsidian/50 mt-2">
              We'll program this link directly into your card's NFC chip. Find it in your Google Business Profile → "Ask for reviews".
            </p>
          </div>

          {/* Live preview */}
          <div className="bg-obsidian rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center flex-shrink-0">
              <Wifi className="w-5 h-5 text-obsidian" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-stellar/50 text-xs uppercase tracking-wide">Card will link to</p>
              <p className="text-stellar text-sm font-mono truncate">
                {form.google_review_link || 'your-google-review-link...'}
              </p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-gold fill-gold" />
              ))}
            </div>
          </div>

          {error && <p className="text-red-600 text-sm font-medium">{error}</p>}

          {/* Summary */}
          <div className="flex items-center justify-between pt-4 border-t border-obsidian/10">
            <div>
              <p className="font-heading font-bold text-xl">{bundle.name} Bundle</p>
              <p className="text-sm text-obsidian/60">{bundle.quantity} card{bundle.quantity > 1 ? 's' : ''} · ${bundle.perCard.toFixed(2)}/card</p>
            </div>
            <p className="font-heading font-bold text-3xl text-obsidian">${bundle.price}</p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-obsidian text-stellar font-heading font-semibold rounded-xl hover:bg-obsidian/90 transition-all flex items-center justify-center gap-2 text-lg disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Processing...
              </>
            ) : (
              <>
                Place Order — ${bundle.price}
              </>
            )}
          </button>
          <p className="text-center text-sm text-obsidian/50">
            Payment link sent after order confirmation. Free shipping on Team & Enterprise bundles.
          </p>
        </form>
      </div>
    </section>
  );
}