import { useEffect, useState } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-rose-gold/10 shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <img
              src="/Untitled (2048 x 2048 px) (11) copy copy.png"
              alt="Holy Mate Logo"
              className="w-12 h-12 object-contain"
            />
            <span className={`text-2xl font-display font-bold transition-colors duration-300 ${isScrolled ? 'text-soft-gray' : 'text-soft-gray'}`}>Holy Mate</span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => window.scrollTo({ top: document.getElementById('about')?.offsetTop || 0, behavior: 'smooth' })} className="text-soft-gray hover:text-primary-pink transition-colors">About Us</button>
            <button onClick={() => window.scrollTo({ top: document.getElementById('benefits')?.offsetTop || 0, behavior: 'smooth' })} className="text-soft-gray hover:text-primary-pink transition-colors">Benefits</button>
            <button onClick={() => window.scrollTo({ top: document.getElementById('product')?.offsetTop || 0, behavior: 'smooth' })} className="text-soft-gray hover:text-primary-pink transition-colors">Product</button>
            <button onClick={() => window.scrollTo({ top: document.getElementById('reviews')?.offsetTop || 0, behavior: 'smooth' })} className="text-soft-gray hover:text-primary-pink transition-colors">Reviews</button>
          </nav>

          <button
            onClick={() => window.scrollTo({ top: document.getElementById('product')?.offsetTop || 0, behavior: 'smooth' })}
            className="bg-primary-pink text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-soft-glow"
          >
            Shop Now
          </button>
        </div>
      </div>
    </header>
  );
}
