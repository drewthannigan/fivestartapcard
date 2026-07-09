import Navbar from '@/components/store/Navbar';
import Hero from '@/components/store/Hero';
import HowItWorks from '@/components/store/HowItWorks';
import Bundles from '@/components/store/Bundles';
import ProofSection from '@/components/store/ProofSection';
import Testimonials from '@/components/store/Testimonials';
import Checkout from '@/components/store/Checkout';
import Footer from '@/components/store/Footer';
import StickyBar from '@/components/store/StickyBar';

export default function Home() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Bundles />
      <ProofSection />
      <Testimonials />
      <Checkout />
      <Footer />
      <StickyBar />
    </div>
  );
}