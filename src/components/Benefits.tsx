import { Heart, Zap, Sun, Smile, Flame, Target, Brain, Sparkles, Leaf, Coffee, Droplets, Pill } from 'lucide-react';

const benefits = [
  {
    icon: Leaf,
    title: 'Boundless Energy',
    description: 'Wake up refreshed and power through your day without the afternoon crash'
  },
  {
    icon: Coffee,
    title: 'Inner Balance',
    description: 'Support your hormones and feel centered, calm, and in control'
  },
  {
    icon: Brain,
    title: 'Radiant Glow',
    description: 'Nourish your skin from within for that natural, lit-from-within radiance'
  },
  {
    icon: Droplets,
    title: 'Mood Elevation',
    description: 'Feel lighter, happier, and more like yourself every single day'
  }
];

const sciencePoints = [
  {
    icon: Flame,
    title: 'Thermogenic Energy Metabolism',
    description: 'Yerba Mate and Yaupon Tea contain natural caffeine, theobromine, and chlorogenic acids that increase metabolic rate and help the body convert stored fat into usable energy.',
    note: 'This mild thermogenic effect supports calorie burning without raising heart rate or blood pressure.'
  },
  {
    icon: Target,
    title: 'Appetite Regulation & Craving Control',
    description: 'Compounds in Yerba Mate trigger the hormone GLP-1 (glucagon-like peptide 1) — the same metabolic pathway targeted by modern weight-control medications.',
    note: 'GLP-1 slows digestion and enhances the "fullness" signal in the brain, helping you feel satisfied sooner and snack less.'
  },
  {
    icon: Heart,
    title: 'Mood & Hormonal Balance',
    description: 'Holy Mate\'s L-theanine + polyphenol blend supports dopamine and serotonin balance, easing stress-related cravings and improving focus and motivation.',
    note: 'Think calm clarity, not caffeine jitters.'
  },
  {
    icon: Brain,
    title: 'Cognitive Focus & Mental Clarity',
    description: 'Natural nootropics like L-theanine, caffeine synergy, and antioxidant flavonoids improve blood flow to the brain, enhancing alertness, memory, and sustained attention.',
    note: ''
  },
  {
    icon: Leaf,
    title: 'Digestive & Gut Harmony',
    description: 'Prebiotic fiber and plant antioxidants support a healthy gut microbiome — an essential driver of metabolism, nutrient absorption, and hormonal balance.',
    note: ''
  }
];

const simpleTerms = [
  'Burn calories efficiently',
  'Curb cravings naturally',
  'Stay energized and focused all day',
  'Feel lighter, calmer, and more balanced'
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-cream-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold text-primary-pink mb-6">
            Your Daily Dose of <span className="text-primary-pink">Wellness</span>
          </h2>
          <p className="text-xl text-soft-gray/70 max-w-2xl mx-auto">
            Science-backed ingredients that work in harmony with your body
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-soft shadow-soft-glow hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-pink to-warm-coral rounded-full flex items-center justify-center mb-6">
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-soft-gray mb-4">{benefit.title}</h3>
              <p className="text-soft-gray/70 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-white to-[#FFF5F3] rounded-soft shadow-soft-glow p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-pink mb-4">
              Why Holy Mate™ Works — <span className="text-primary-pink">Nature's Ozempic Effect</span>
            </h2>
            <p className="text-lg text-soft-gray/80 max-w-3xl mx-auto">
              Holy Mate™ isn't a synthetic shot — it's Nature's Ozempic, powered by botanicals that gently guide your body toward balanced energy, appetite control, and focus.
            </p>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {sciencePoints.map((point, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-soft shadow-soft hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-pink to-warm-coral rounded-full flex items-center justify-center flex-shrink-0">
                    <point.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-soft-gray mb-3">
                      {index + 1}. {point.title}
                    </h3>
                    <p className="text-soft-gray/80 mb-2 leading-relaxed">{point.description}</p>
                    {point.note && (
                      <p className="text-primary-pink font-medium">→ {point.note}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-br from-primary-pink/10 to-warm-coral/10 rounded-soft p-8">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-8 h-8 text-primary-pink" />
              <h3 className="text-3xl font-bold text-soft-gray">In Simple Terms</h3>
            </div>
            <p className="text-lg text-soft-gray/80 mb-6">
              Holy Mate™ activates your body's own fat-burning and appetite-control systems through plant chemistry — not pharmaceuticals. It's a daily metabolic companion that helps you:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {simpleTerms.map((term, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary-pink rounded-full"></div>
                  <span className="text-soft-gray font-medium">{term}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
