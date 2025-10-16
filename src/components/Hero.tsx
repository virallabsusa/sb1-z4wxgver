import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FDEBE9] via-[#FFF5F3] to-[#FDEBE9]">
      <div
        className="absolute inset-0 bg-[url('https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-40"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#F54784]/20 via-[#F54784]/10 to-[#F54784]/15"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 mb-8 shadow-soft-glow animate-fade-in">
          <Sparkles className="w-5 h-5 text-primary-pink" />
          <span className="text-sm font-medium text-soft-gray">Trusted by 50,000+ Women</span>
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-soft-gray mb-6 leading-tight animate-fade-in-delay-1">
          Feel Vibrant.<br />
          <span className="text-primary-pink">Live Energized.</span>
        </h1>

        <p className="text-xl md:text-2xl text-white mb-12 max-w-2xl mx-auto font-light animate-fade-in-delay-2">
          Discover the wellness ritual that transforms your energy, mood, and glow from within
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-delay-3">
          <button
            onClick={() => window.scrollTo({ top: document.getElementById('product')?.offsetTop || 0, behavior: 'smooth' })}
            className="bg-primary-pink text-white px-8 py-4 rounded-full font-semibold text-lg shadow-soft-glow hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            Start My Ritual
          </button>
          <button
            onClick={() => window.scrollTo({ top: document.getElementById('benefits')?.offsetTop || 0, behavior: 'smooth' })}
            className="border-2 border-primary-pink text-primary-pink px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-pink hover:text-white transition-all duration-300"
          >
            Learn More
          </button>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopify_logo_2018.svg/512px-Shopify_logo_2018.svg.png" alt="Shopify" className="h-6 grayscale" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/320px-Amazon_logo.svg.png" alt="Amazon" className="h-6 grayscale" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Ionicons_logo-tiktok.svg/512px-Ionicons_logo-tiktok.svg.png" alt="TikTok" className="h-6 grayscale" />
          <span className="text-soft-gray text-sm font-medium">Viral Product</span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FDEBE9] to-transparent"></div>
    </section>
  );
}
