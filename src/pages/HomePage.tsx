import Hero from '../components/Hero';
import Product from '../components/Product';
import Benefits from '../components/Benefits';
import Ingredients from '../components/Ingredients';
import HowToUse from '../components/HowToUse';
import Testimonials from '../components/Testimonials';
import About from '../components/About';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import Header from '../components/Header';
import StickyMobileCTA from '../components/StickyMobileCTA';
import SocialBanner from '../components/SocialBanner';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream-white">
      <Header />
      <Hero />
      <About />
      <Product />
      <Benefits />
      <Ingredients />
      <HowToUse />
      <Testimonials />
      <SocialBanner />
      <CTA />
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
