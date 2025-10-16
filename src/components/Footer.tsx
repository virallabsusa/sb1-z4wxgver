import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-soft-gray text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/Untitled (2048 x 2048 px) (11) copy copy.png"
                alt="Holy Mate Logo"
                className="w-12 h-12 object-contain"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
              <span className="text-2xl font-display font-bold">Holy Mate</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Empowering women to feel their best, inside and out.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#" className="hover:text-primary-pink transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-primary-pink transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-primary-pink transition-colors">Bundles</a></li>
              <li><a href="#" className="hover:text-primary-pink transition-colors">Start Your Ritual</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#" className="hover:text-primary-pink transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-primary-pink transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-primary-pink transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-primary-pink transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-pink transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-pink transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-pink transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>&copy; 2025 Holy Mate. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-pink transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-pink transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
