import { useState } from 'react';
import { StripeProduct } from '../stripe-config';
import { createCheckoutSession } from '../lib/stripe';
import { useAuth } from '../hooks/useAuth';
import { Loader2, ShoppingCart, Sparkles, Droplet, Heart } from 'lucide-react';

interface ProductCardProps {
  product: StripeProduct;
}

const productImages: Record<string, string> = {
  'prod_TEMai7z3q6ECk4': '/1 Scoop (2) copy copy.png',
  'prod_glow_gummies': 'https://images.pexels.com/photos/6544376/pexels-photo-6544376.jpeg?auto=compress&cs=tinysrgb&w=800'
};

const productFeatures: Record<string, Array<{ icon: any; text: string }>> = {
  'prod_TEMai7z3q6ECk4': [
    { icon: Sparkles, text: 'Energy Boost' },
    { icon: Heart, text: 'Metabolic Support' },
    { icon: Sparkles, text: 'Mental Clarity' }
  ],
  'prod_glow_gummies': [
    { icon: Droplet, text: 'Hydration Support' },
    { icon: Heart, text: 'Skin & Vitality' },
    { icon: Sparkles, text: 'Antioxidant Rich' }
  ]
};

export function ProductCard({ product }: ProductCardProps) {
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const features = productFeatures[product.id] || [];

  const handleCheckout = async () => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    setLoading(true);
    try {
      const { url } = await createCheckoutSession({
        priceId: product.priceId,
        mode: product.mode,
        successUrl: `${window.location.origin}/success`,
        cancelUrl: window.location.href,
      });

      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Error creating checkout session:', error);
      alert('Failed to start checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-soft shadow-soft-glow overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="relative h-72 overflow-hidden">
        <img
          src={productImages[product.id]}
          alt={product.name}
          className="w-full h-full object-contain"
        />
        <div className="absolute top-4 right-4 bg-primary-pink text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
          ${product.price}/mo
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-soft-gray mb-3">{product.name}</h3>
        <p className="text-soft-gray/70 mb-6 leading-relaxed line-clamp-3">{product.description}</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-primary-pink/10 rounded-full flex items-center justify-center mb-2">
                  <Icon className="w-5 h-5 text-primary-pink" />
                </div>
                <span className="text-xs text-soft-gray/70 font-medium">{feature.text}</span>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleCheckout}
          disabled={loading}
          className="w-full bg-primary-pink text-white py-4 px-6 rounded-full font-semibold text-lg shadow-soft-glow hover:scale-105 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              Start Your Ritual
            </>
          )}
        </button>
      </div>
    </div>
  );
}
