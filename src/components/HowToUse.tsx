import { Coffee, Sparkles } from 'lucide-react';

const steps = [
  {
    number: '1',
    title: 'Add 1 scoop',
    description: 'About 1 tbsp to 8–10 oz of hot or cold water or milk'
  },
  {
    number: '2',
    title: 'Mix well',
    description: 'Stir, shake, or blend until smooth and creamy'
  },
  {
    number: '3',
    title: 'Enjoy',
    description: 'Sip, smile, and feel the clean lift of Holy Mate™'
  }
];

export default function HowToUse() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#FDEBE9] via-white to-[#FDEBE9]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-pink/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
            <Coffee className="w-5 h-5 text-primary-pink" />
            <span className="text-sm font-medium text-primary-pink uppercase tracking-wide">How to Use</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-soft-gray mb-6">
            Simple. Quick. Delicious.
          </h2>
          <p className="text-xl text-soft-gray/70 max-w-2xl mx-auto">
            Transform your daily routine in three easy steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white p-8 rounded-soft shadow-soft-glow hover:scale-105 transition-all duration-300"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary-pink to-warm-coral rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">{step.number}</span>
              </div>
              <h3 className="text-2xl font-bold text-soft-gray mb-3 mt-4">{step.title}</h3>
              <p className="text-soft-gray/70">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-primary-pink/5 to-[#8EDBD4]/5 p-12 rounded-soft text-center">
          <Sparkles className="w-12 h-12 text-primary-pink mx-auto mb-4" />
          <h3 className="text-3xl font-bold text-soft-gray mb-4">
            ☕ Flavor & Experience
          </h3>
          <p className="text-lg text-soft-gray/80 max-w-3xl mx-auto leading-relaxed">
            Smooth, creamy Matte Latte with a lightly roasted Yerba Mate body, subtle vanilla, and a refreshing herbal finish. Perfect hot, iced, or blended with milk or smoothies.
          </p>
        </div>
      </div>
    </section>
  );
}
