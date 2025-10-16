import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    text: 'My energy levels are through the roof! I finally feel like myself again.',
    rating: 5
  },
  {
    name: 'Jessica L.',
    image: 'https://images.pexels.com/photos/3765114/pexels-photo-3765114.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    text: 'The glow is REAL. Everyone asks what I\'m doing differently!',
    rating: 5
  },
  {
    name: 'Emily R.',
    image: 'https://images.pexels.com/photos/3671083/pexels-photo-3671083.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    text: 'Best wellness decision I\'ve ever made. Worth every penny.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 bg-cream-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold text-primary-pink mb-6">
            Join <span className="text-primary-pink">Thousands</span> of Happy Women
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-primary-pink text-primary-pink" />
            ))}
            <span className="text-soft-gray font-semibold ml-2">4.9/5.0 from 12,847 reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-soft shadow-soft-glow hover:shadow-xl transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-soft-gray">{testimonial.name}</h4>
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary-pink text-primary-pink" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-soft-gray/80 leading-relaxed italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
