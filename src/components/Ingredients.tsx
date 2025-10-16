import { useState } from 'react';
import { Leaf, Shield, Sparkles } from 'lucide-react';

const ingredients = [
  {
    name: 'Organic Yerba Mate Extract',
    description: 'Natural energy & metabolism booster',
    color: 'from-emerald-50 to-emerald-100',
    fullDescription: 'Sourced from the lush, sun-drenched forests of South America, organic yerba mate is celebrated as nature\'s clean energy source. Rich in antioxidants, polyphenols, and natural caffeine, it gently stimulates focus and endurance without the crash. Traditionally enjoyed as a daily ritual for vitality, this powerhouse botanical helps boost metabolism, enhance mood, and support sustained energy.'
  },
  {
    name: 'Wild-Harvested Yaupon Tea',
    description: 'Rich in antioxidants & clarity',
    color: 'from-teal-50 to-teal-100',
    fullDescription: 'America\'s only native caffeinated plant, yaupon tea offers a smooth, jitter-free lift with a unique antioxidant profile. Wild-harvested and naturally rich in polyphenols, yaupon helps balance energy and calm the mind, thanks to its gentle theobromine and caffeine synergy. Revered by Indigenous communities for centuries, it\'s a clean, sustainable source of focus and clarity.'
  },
  {
    name: 'Green Coffee Bean',
    description: 'Fat burning & vitality support',
    color: 'from-lime-50 to-lime-100',
    fullDescription: 'Before roasting, green coffee beans retain their naturally occurring chlorogenic acids — powerful compounds that help support healthy metabolism and energy regulation. This natural extract delivers a gentle energy boost, promotes fat metabolism, and helps stabilize blood sugar levels, making it a trusted ally for daily wellness and weight support.'
  },
  {
    name: 'Monk Fruit',
    description: 'Zero-calorie natural sweetness',
    color: 'from-amber-50 to-amber-100',
    fullDescription: 'Harvested from the luo han guo plant, monk fruit is a natural, zero-calorie sweetener that adds delicious flavor without spiking blood sugar. Packed with antioxidant mogrosides, it supports metabolic health and aligns with clean-label wellness goals. Its subtle sweetness elevates flavor naturally, without the artificial aftertaste.'
  },
  {
    name: 'L-Theanine',
    description: 'Calm focus & stress relief',
    color: 'from-purple-50 to-purple-100',
    fullDescription: 'A naturally occurring amino acid found in green tea, L-theanine is known for its calming and focus-enhancing properties. It helps smooth out caffeine\'s stimulating effects, creating a balanced, alert state without jitters. This powerful nootropic ingredient supports mental clarity, focus, and relaxation — the perfect partner to clean energy sources like yerba mate.'
  },
  {
    name: 'Prebiotic Fiber',
    description: 'Gut health & digestion',
    color: 'from-rose-50 to-rose-100',
    fullDescription: 'Prebiotic fiber nourishes the beneficial bacteria in your gut, supporting digestion, immunity, and overall metabolic health. By feeding the microbiome, it promotes better nutrient absorption and steady energy throughout the day. This foundational ingredient contributes to a healthy, balanced gut ecosystem.'
  },
  {
    name: 'Natural Vanilla',
    description: 'Smooth, creamy flavor',
    color: 'from-orange-50 to-orange-100',
    fullDescription: 'Pure natural vanilla adds more than flavor — it enhances aroma, warmth, and sensory delight. Known for its calming and mood-elevating properties, vanilla provides a comforting finish while supporting an overall elevated product experience, all without artificial additives or synthetics.'
  },
  {
    name: 'Electrolytes',
    description: 'Hydration & balance',
    color: 'from-blue-50 to-blue-100',
    fullDescription: 'A vital blend of minerals like potassium, magnesium, and sodium, electrolytes help maintain optimal hydration, muscle function, and energy balance. They support endurance and recovery, making each serving not just energizing but replenishing. Perfect for active lifestyles and daily vitality.'
  },
  {
    name: 'Vitamin B-Complex',
    description: 'Energy production support',
    color: 'from-yellow-50 to-yellow-100',
    fullDescription: 'A synergistic blend of essential B vitamins fuels natural energy production, cognitive clarity, and cellular metabolism. This complex supports mood balance, endurance, and overall well-being — turning natural ingredients into lasting energy without the crash of synthetic stimulants.'
  }
];

export default function Ingredients() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gradient-to-b from-white via-blush-peach/10 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-5"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-pink/10 to-[#8EDBD4]/10 backdrop-blur-sm rounded-full px-8 py-4 mb-6 shadow-soft-glow">
            <Leaf className="w-6 h-6 text-primary-pink" />
            <span className="text-sm font-semibold text-primary-pink uppercase tracking-wider">Pure Ingredients</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-soft-gray mb-6 leading-tight">
            What's Inside
          </h2>
          <p className="text-xl md:text-2xl text-soft-gray/70 max-w-3xl mx-auto leading-relaxed">
            Every ingredient is carefully selected for its powerful wellness benefits
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {ingredients.map((ingredient, index) => (
            <div key={index} className="relative">
              <div
                className="group bg-white p-8 rounded-3xl border-2 border-transparent hover:border-primary-pink/20 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${ingredient.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}></div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-pink to-[#8EDBD4] rounded-full flex items-center justify-center shadow-soft-glow">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-4xl font-bold text-primary-pink/10 group-hover:text-primary-pink/20 transition-colors">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-soft-gray mb-2 group-hover:text-primary-pink transition-colors">
                    {ingredient.name}
                  </h3>
                  <p className="text-sm text-soft-gray/70 leading-relaxed">
                    {ingredient.description}
                  </p>
                </div>
              </div>

              {hoveredIndex === index && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border-2 border-primary-pink/20 p-6 z-[100] animate-fade-in-up">
                  <div className="absolute -top-2 left-8 w-4 h-4 bg-white border-l-2 border-t-2 border-primary-pink/20 transform rotate-45"></div>
                  <h4 className="text-lg font-bold text-primary-pink mb-3">{ingredient.name}</h4>
                  <p className="text-sm text-soft-gray/80 leading-relaxed">
                    {ingredient.fullDescription}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="relative bg-gradient-to-br from-primary-pink via-warm-coral to-primary-pink p-12 md:p-16 rounded-3xl shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1028599/pexels-photo-1028599.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl flex-shrink-0">
              <Shield className="w-10 h-10 text-primary-pink" />
            </div>

            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Our Clean Promise
              </h3>
              <p className="text-lg md:text-xl text-white/95 leading-relaxed mb-6">
                No artificial sweeteners, seed oils, or preservatives. Just pure, powerful botanicals working in harmony with your body.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <span className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/30 shadow-lg">
                  100% Plant-Based
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/30 shadow-lg">
                  Non-GMO
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/30 shadow-lg">
                  Gluten-Free
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/30 shadow-lg">
                  Vegan
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
