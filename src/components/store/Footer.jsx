import { Wifi, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-obsidian border-t border-steel/30 px-5 md:px-8 py-12 md:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
                <Wifi className="w-5 h-5 text-obsidian" strokeWidth={2.5} />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-heading font-bold text-lg text-stellar tracking-tight">FiveStar</span>
                <span className="font-heading font-semibold text-lg text-gold tracking-tight">Tap</span>
              </div>
            </div>
            <p className="text-stellar/50 text-sm leading-relaxed max-w-xs">
              The five-star Google review tap card for home service businesses. Rank higher. Tap louder.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold text-stellar text-sm uppercase tracking-wide mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              <li><a href="#how-it-works" className="text-stellar/60 hover:text-gold transition-colors text-sm">How It Works</a></li>
              <li><a href="#bundles" className="text-stellar/60 hover:text-gold transition-colors text-sm">Bundles</a></li>
              <li><a href="#proof" className="text-stellar/60 hover:text-gold transition-colors text-sm">Proof</a></li>
              <li><a href="#reviews" className="text-stellar/60 hover:text-gold transition-colors text-sm">Customer Reviews</a></li>
              <li><a href="#checkout" className="text-stellar/60 hover:text-gold transition-colors text-sm">Get Your Card</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-stellar text-sm uppercase tracking-wide mb-4">Get In Touch</h4>
            <ul className="space-y-2.5">
              <li><a href="mailto:hello@fivestartap.com" className="text-stellar/60 hover:text-gold transition-colors text-sm">hello@fivestartap.com</a></li>
              <li><a href="tel:+18005550100" className="text-stellar/60 hover:text-gold transition-colors text-sm">(800) 555-0100</a></li>
              <li className="flex items-center gap-1 pt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                ))}
                <span className="text-stellar/50 text-sm ml-1">4.9 from 2,400+ pros</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-steel/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stellar/40 text-sm">© 2026 FiveStar Tap. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-stellar/40 hover:text-gold transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-stellar/40 hover:text-gold transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}