import { ProductCard } from '../components/ProductCard';
import { STRIPE_PRODUCTS } from '../stripe-config';
import Header from '../components/Header';
import Footer from '../components/Footer';

export function Products() {
  return (
    <div className="min-h-screen bg-cream-white">
      <Header />

      <section className="py-20 bg-gradient-to-br from-blush-peach/20 via-cream-white to-blush-peach/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary-pink font-semibold text-sm uppercase tracking-wide">Our Wellness Collection</span>
            <h1 className="text-5xl md:text-6xl font-bold text-soft-gray mt-4 mb-6">
              Premium Products
            </h1>
            <p className="text-xl text-soft-gray/70 max-w-3xl mx-auto leading-relaxed">
              Discover our carefully crafted products designed to enhance your wellness journey with natural, plant-based ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {STRIPE_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-8 bg-white/80 backdrop-blur-sm rounded-soft px-8 py-6 shadow-soft-glow">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-pink">50K+</div>
                <div className="text-sm text-soft-gray/70">Happy Customers</div>
              </div>
              <div className="w-px h-12 bg-soft-gray/20"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-pink">4.9</div>
                <div className="text-sm text-soft-gray/70">Average Rating</div>
              </div>
              <div className="w-px h-12 bg-soft-gray/20"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-pink">60 Days</div>
                <div className="text-sm text-soft-gray/70">Money Back</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
