import { Heart, Mountain, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-blush-peach/20 via-cream-white to-blush-peach/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1559117/pexels-photo-1559117.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-5"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-pink/10 to-[#8EDBD4]/10 backdrop-blur-sm rounded-full px-8 py-4 mb-6 shadow-soft-glow">
            <Heart className="w-6 h-6 text-primary-pink" />
            <span className="text-sm font-semibold text-primary-pink uppercase tracking-wider">Our Story</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-pink mb-6 leading-tight">
            About <span className="text-primary-pink">Holy Mate™</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="relative animate-fade-in-up">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-pink/20 to-[#8EDBD4]/20 rounded-3xl blur-3xl"></div>
            <img
              src="/Gemini_Generated_Image_7cy1x97cy1x97cy1.png"
              alt="Woman making Holy Mate latte"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>

          <div className="space-y-6 animate-fade-in-up lg:animate-delay-200">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-primary-pink/10">
              <div className="flex items-start gap-4 mb-4">
                <Mountain className="w-8 h-8 text-primary-pink flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-soft-gray mb-3">From Patagonia with Love</h3>
                  <p className="text-lg text-soft-gray/80 leading-relaxed">
                    Holy Mate™ was founded by twin sisters María and Jessica, originally from Argentina, where they grew up surrounded by the breathtaking landscapes of Patagonia. Every day was filled with beauty, simplicity, and a deep connection to nature.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-primary-pink/10">
              <p className="text-lg text-soft-gray/80 leading-relaxed mb-4">
                From a young age, they shared countless mornings sipping Yerba Mate, a cherished tradition that represented energy, balance, and community. It was more than a drink—it was a ritual of wellness and togetherness that shaped their lives.
              </p>
              <p className="text-lg text-soft-gray/80 leading-relaxed">
                At eighteen, María and Jessica moved to the United States to pursue their studies and build their careers. After years of success in the corporate world, they felt called to return to their roots and bring the natural wisdom of their homeland to others.
              </p>
            </div>

            <div className="bg-gradient-to-br from-primary-pink via-warm-coral to-primary-pink p-8 rounded-2xl shadow-2xl">
              <div className="flex items-start gap-4">
                <Sparkles className="w-8 h-8 text-white flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Our Vision</h3>
                  <p className="text-lg text-white/95 leading-relaxed mb-4">
                    That vision became Holy Mate™, a women-led wellness brand that blends Argentina's natural traditions with modern nutritional science. Each formula is crafted with care to deliver clean, sustained energy, mental clarity, and metabolic support—powered by nature and perfected by passion.
                  </p>
                  <p className="text-lg text-white/95 leading-relaxed font-semibold">
                    Made in the USA and inspired by the spirit of Patagonia, Holy Mate™ reflects a life of balance, beauty, and purpose.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-pink to-warm-coral rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft-glow">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-soft-gray mb-2">Women-Led</h4>
            <p className="text-soft-gray/70">Founded and operated by passionate twin sisters</p>
          </div>

          <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-pink to-warm-coral rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft-glow">
              <Mountain className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-soft-gray mb-2">Patagonian Roots</h4>
            <p className="text-soft-gray/70">Inspired by Argentina's natural traditions</p>
          </div>

          <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-pink to-warm-coral rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft-glow">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-soft-gray mb-2">Modern Science</h4>
            <p className="text-soft-gray/70">Ancient wisdom meets cutting-edge nutrition</p>
          </div>
        </div>
      </div>
    </section>
  );
}
