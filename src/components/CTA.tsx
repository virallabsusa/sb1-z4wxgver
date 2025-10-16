import { ArrowRight, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { createCheckoutSession } from '../lib/stripe';
import { stripeProducts } from '../stripe-config';

export default function CTA() {
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const product = stripeProducts[0];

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
    <section className="py-20 bg-gradient-to-br from-primary-pink via-warm-coral to-primary-pink relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3935702/pexels-photo-3935702.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 animate-fade-in-up">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Your Best Self is Waiting
        </h2>
        <p className="text-xl text-white/90 mb-12 leading-relaxed">
          Start your wellness journey today and feel the difference in just 7 days. Join thousands of women who've transformed their energy and vitality.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleCheckout}
            disabled={loading}
            className="bg-white text-primary-pink px-12 py-5 rounded-full font-semibold text-lg shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                Get the Glow
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
          <span className="text-white/90 text-sm">Free shipping on orders over $50</span>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <span>60-Day Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <span>Free Returns</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <span>Secure Checkout</span>
          </div>
        </div>
      </div>
    </section>
  );
}
