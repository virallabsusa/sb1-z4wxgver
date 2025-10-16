import { Check, Shield, Zap, Flame, Brain, Heart, Loader2, Droplet, Sparkles, X, Info } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { createCheckoutSession } from '../lib/stripe';
import { stripeProducts } from '../stripe-config';

const features = [
  'No artificial sweeteners',
  'No seed oils or preservatives',
  'Vegan & gluten-free',
  { text: 'Organic Yerba Mate Extract', hasInfo: true },
  'Wild-Harvested Yaupon Tea',
  'Natural caffeine source'
];

const gummyFeatures = [
  'Vegan & gluten-free',
  'No artificial colors or flavors',
  'Naturally sweetened',
  'Made in the USA',
  'Serving Size: 2 gummies',
  '60 gummies (30-day supply)'
];

const benefits = [
  { icon: Zap, title: 'Energy Boost', description: 'Sustained clean energy from natural caffeine and polyphenols' },
  { icon: Flame, title: 'Metabolic Support', description: 'Helps burn fat, manage appetite, and balance hormones' },
  { icon: Brain, title: 'Mood & Focus', description: 'L-theanine and antioxidants support clarity, calm, and focus' },
  { icon: Heart, title: 'Digestive Harmony', description: 'Gentle botanicals support gut health and daily balance' }
];

const gummyBenefits = [
  { icon: Droplet, title: 'Hydration', description: 'Supports moisture balance and skin suppleness' },
  { icon: Heart, title: 'Skin & Vitality', description: 'Promotes collagen production and youthful skin' },
  { icon: Sparkles, title: 'Antioxidants', description: 'Helps fight free radicals for a healthy, luminous complexion' }
];

export default function Product() {
  const [loadingMatte, setLoadingMatte] = useState(false);
  const [loadingGummies, setLoadingGummies] = useState(false);
  const [showYerbaMateModal, setShowYerbaMateModal] = useState(false);
  const [mainImage, setMainImage] = useState('/1 Scoop (2) copy copy.png');
  const { user } = useAuth();
  const matteProduct = stripeProducts[0];
  const gummiesProduct = stripeProducts[1];

  const productImages = [
    { src: '/1 Scoop (2) copy copy.png', alt: 'Holy Mate Yerba Mate Matte Latte' },
    { src: '/Copy of Weight Control (1).png', alt: 'Nutrition Facts' },
    { src: '/Untitled (2048 x 2048 px) (14).png', alt: 'Back of Bag' }
  ];

  const handleCheckout = async (priceId: string, mode: 'payment' | 'subscription', setLoading: (loading: boolean) => void) => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    setLoading(true);
    try {
      const { url } = await createCheckoutSession({
        priceId,
        mode,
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
    <>
      {/* Yerba Mate Modal */}
      {showYerbaMateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowYerbaMateModal(false)}>
          <div className="bg-white rounded-soft max-w-2xl w-full p-8 relative animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowYerbaMateModal(false)}
              className="absolute top-4 right-4 text-soft-gray/50 hover:text-soft-gray transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-pink to-warm-coral rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-primary-pink mb-2">Organic Yerba Mate Extract</h3>
                <p className="text-sm text-soft-gray/60 uppercase tracking-wide">Nature's Energy Powerhouse</p>
              </div>
            </div>

            <div className="space-y-4 text-soft-gray/80 leading-relaxed">
              <p>
                Yerba Mate is a traditional South American botanical treasure, revered for centuries for its powerful health benefits. Our organic extract is carefully sourced from sustainably grown plants in their native habitat.
              </p>

              <div className="bg-primary-pink/5 p-6 rounded-soft">
                <h4 className="font-semibold text-soft-gray mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary-pink" />
                  Key Benefits
                </h4>
                <ul className="space-y-2 ml-7">
                  <li className="list-disc">Rich in natural caffeine and theobromine for clean, sustained energy</li>
                  <li className="list-disc">Contains 15 amino acids and abundant antioxidants (more than green tea)</li>
                  <li className="list-disc">Supports metabolism and thermogenic fat burning</li>
                  <li className="list-disc">Enhances mental clarity and focus without jitters</li>
                  <li className="list-disc">Promotes GLP-1 hormone activation for natural appetite control</li>
                </ul>
              </div>

              <p>
                Unlike synthetic caffeine or harsh stimulants, Yerba Mate works in harmony with your body's natural rhythms. It provides smooth, balanced energy while supporting your metabolic health, mood, and cognitive function.
              </p>

              <div className="bg-warm-coral/10 p-4 rounded-soft border-l-4 border-warm-coral">
                <p className="text-sm">
                  <strong className="text-soft-gray">Fun Fact:</strong> Yerba Mate has been called "the drink of the gods" by indigenous peoples and contains virtually all the micronutrients needed to sustain life.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowYerbaMateModal(false)}
              className="mt-6 w-full bg-primary-pink text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all duration-300"
            >
              Got it!
            </button>
          </div>
        </div>
      )}

      <section id="product" className="py-20 bg-gradient-to-br from-blush-peach/20 via-cream-white to-blush-peach/20">
        <div className="max-w-7xl mx-auto px-6 space-y-32">
        {/* First Product - Matte Latte */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <div className="flex gap-4">
              {/* Thumbnail Images */}
              <div className="flex flex-col gap-3">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onMouseEnter={() => setMainImage(image.src)}
                    onClick={() => setMainImage(image.src)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 hover:scale-110 hover:shadow-lg ${
                      mainImage === image.src
                        ? 'border-primary-pink shadow-soft-glow'
                        : 'border-soft-gray/20 hover:border-primary-pink/50'
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="relative flex-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-pink/20 to-[#8EDBD4]/20 rounded-soft blur-3xl"></div>
                <img
                  src={mainImage}
                  alt="Holy Mate Yerba Mate Matte Latte"
                  className="relative w-full object-contain h-[500px] transition-all duration-300"
                />
              </div>
            </div>
          </div>

          <div className="animate-fade-in-up lg:animate-delay-200">
            <span className="text-primary-pink font-semibold text-sm uppercase tracking-wide">Super Powder Drink</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-pink mt-4 mb-4">
              Holy Mate™ Yerba Mate Matte Latte
            </h2>
            <p className="text-lg text-soft-gray/60 mb-6">
              Mood · Energy · Appetite Control<br />
              <span className="text-sm">Net Wt. 11.8 oz (335 g)</span>
            </p>
            <p className="text-lg text-soft-gray/80 mb-6 leading-relaxed">
              Meet Holy Mate™, the world's first super powder latte designed to help you burn fat, boost energy, and sharpen your mind — naturally.
            </p>
            <p className="text-base text-soft-gray/70 mb-8 leading-relaxed">
              Powered by Yerba Mate and Yaupon Tea, this clean plant-based formula works with your body to enhance metabolism, focus, and inner balance — without sugar crashes or synthetic caffeine.
            </p>

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-primary-pink mb-4">Key Benefits</h3>
              <div className="grid gap-4 mb-6">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary-pink/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary-pink" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-soft-gray mb-1">{benefit.title}</h4>
                        <p className="text-sm text-soft-gray/70">{benefit.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {features.map((feature, index) => {
                  const isObject = typeof feature === 'object';
                  const featureText = isObject ? feature.text : feature;
                  const hasInfo = isObject && feature.hasInfo;

                  return (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-5 h-5 bg-primary-pink/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-primary-pink" />
                      </div>
                      <span className="text-sm text-soft-gray">{featureText}</span>
                      {hasInfo && (
                        <button
                          onClick={() => setShowYerbaMateModal(true)}
                          className="ml-1 text-primary-pink hover:text-primary-pink/70 transition-colors"
                          aria-label="Learn more about Yerba Mate Extract"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white p-6 rounded-soft shadow-soft-glow mb-8 flex items-start gap-4">
              <Shield className="w-8 h-8 text-primary-pink flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-soft-gray mb-2">60-Day Risk Free Guarantee</h4>
                <p className="text-soft-gray/70 text-sm">Love it or get your money back. No questions asked.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleCheckout(matteProduct.priceId, matteProduct.mode, setLoadingMatte)}
                disabled={loadingMatte}
                className="bg-primary-pink text-white px-12 py-5 rounded-full font-semibold text-lg shadow-soft-glow hover:scale-105 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loadingMatte ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Start Your Ritual — $${matteProduct.price}/mo`
                )}
              </button>
              <button
                onClick={() => window.scrollTo({ top: document.getElementById('benefits')?.offsetTop || 0, behavior: 'smooth' })}
                className="border-2 border-primary-pink text-primary-pink px-8 py-5 rounded-full font-semibold text-lg hover:bg-primary-pink hover:text-white transition-all duration-300"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Second Product - Glow Gummies */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up lg:order-2">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-pink/30 via-warm-coral/20 to-[#8EDBD4]/30 rounded-soft blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-primary-pink/10 to-warm-coral/10 rounded-full blur-2xl animate-pulse"></div>
              <img
                src="/Untitled design - 2025-10-13T190338.412 copy.png"
                alt="Holy Mate Glow Gummies - Strawberry Hibiscus"
                className="relative w-full object-contain h-[500px] transform group-hover:scale-105 group-hover:rotate-2 transition-all duration-500"
                style={{ mixBlendMode: 'multiply' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-pink/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-soft"></div>
            </div>
          </div>

          <div className="animate-fade-in-up lg:animate-delay-200 lg:order-1">
            <span className="text-primary-pink font-semibold text-sm uppercase tracking-wide">Beauty Gummies</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-pink mt-4 mb-4">
              Holy Mate Glow Gummies – Strawberry Hibiscus
            </h2>
            <p className="text-lg text-soft-gray/60 mb-6">
              Radiance in Every Bite 🌸
            </p>
            <p className="text-lg text-soft-gray/80 mb-6 leading-relaxed">
              Glow Gummies are your daily beauty ritual wrapped in a delicious, naturally sweet Strawberry Hibiscus flavor. Formulated with hydration-boosting ingredients, skin-loving nutrients, and antioxidant support, each gummy helps promote a healthy, radiant glow from the inside out.
            </p>

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-primary-pink mb-4">Benefits</h3>
              <div className="grid gap-4 mb-6">
                {gummyBenefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary-pink/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary-pink" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-soft-gray mb-1">{benefit.title}</h4>
                        <p className="text-sm text-soft-gray/70">{benefit.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {gummyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-primary-pink/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary-pink" />
                    </div>
                    <span className="text-sm text-soft-gray">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-soft shadow-soft-glow mb-8 flex items-start gap-4">
              <Shield className="w-8 h-8 text-primary-pink flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-soft-gray mb-2">60-Day Risk Free Guarantee</h4>
                <p className="text-soft-gray/70 text-sm">Love it or get your money back. No questions asked.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleCheckout(gummiesProduct.priceId, gummiesProduct.mode, setLoadingGummies)}
                disabled={loadingGummies}
                className="bg-primary-pink text-white px-12 py-5 rounded-full font-semibold text-lg shadow-soft-glow hover:scale-105 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loadingGummies ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Start Your Glow — $${gummiesProduct.price}/mo`
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
