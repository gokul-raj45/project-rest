import { ChefHat, Leaf, Award, Clock, Heart, Truck } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';

const FEATURES = [
  {
    Icon: ChefHat,
    title: 'Master Chefs',
    desc: 'Our culinary team brings decades of expertise from across India, ensuring authentic flavors in every dish.',
  },
  {
    Icon: Leaf,
    title: 'Fresh Ingredients',
    desc: 'We source premium quality, farm-fresh ingredients daily to guarantee the best taste and nutrition.',
  },
  {
    Icon: Award,
    title: 'Award-Winning',
    desc: 'Recognized as one of Tamil Nadu\'s finest restaurants with multiple culinary excellence awards.',
  },
  {
    Icon: Clock,
    title: 'Timely Service',
    desc: 'We respect your time. Fast, warm service without ever compromising on food quality.',
  },
  {
    Icon: Heart,
    title: 'Made with Love',
    desc: 'Every dish is crafted with passion, care, and the warmth that turns a meal into a memory.',
  },
  {
    Icon: Truck,
    title: 'Home Delivery',
    desc: 'Enjoy the gokul Garden experience at home. We deliver our signature dishes to your doorstep.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-brown-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Our Promise"
            title="Why Choose"
            titleHighlight="Gokul Garden"
            subtitle="More than just a restaurant — we are a promise of quality, tradition, and an unforgettable dining experience."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="group p-7 rounded-2xl glass-card hover:border-gold-500/40 transition-all duration-300 hover:shadow-card-hover">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-gold-500" />
                </div>
                <h3 className="font-display text-xl font-semibold text-cream mb-3 group-hover:text-gold-400 transition-colors">
                  {title}
                </h3>
                <p className="text-cream/55 text-sm leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
