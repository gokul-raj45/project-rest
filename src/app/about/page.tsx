import type { Metadata } from 'next';
import Image from 'next/image';
import { Award, Heart, Leaf, Users } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { CHEFS } from '@/data/restaurant';

export const metadata: Metadata = {
  title: 'About Us | Gokul Garden Restaurant',
  description: 'Discover the story behind Gokul Garden Restaurant — our heritage, our chefs, and our commitment to authentic Indian cuisine.',
};

const VALUES = [
  { Icon: Heart, title: 'Passion', desc: 'Every dish is an expression of our love for food and hospitality.' },
  { Icon: Leaf, title: 'Freshness', desc: 'Farm-to-table ingredients sourced daily for optimal taste and nutrition.' },
  { Icon: Award, title: 'Excellence', desc: 'Uncompromising standards in every plate, every visit, every experience.' },
  { Icon: Users, title: 'Community', desc: 'Building bonds through shared meals and creating lifelong memories.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-dark-bg pt-24">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80"
          alt="Restaurant interior"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-dark-bg/70" />
        <div className="relative z-10 h-full flex items-center justify-center text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-gold-500" />
              <span className="text-gold-500 text-sm tracking-[0.2em] uppercase">Our Story</span>
              <span className="h-px w-8 bg-gold-500" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-cream">
              About <span className="gold-text">Gokul Garden</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="right">
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <Image
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
                    alt="Restaurant story"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-5 shadow-gold">
                  <div className="font-display text-4xl font-bold gold-text">15+</div>
                  <div className="text-cream/60 text-sm">Years of Excellence</div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left">
              <div>
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-gold-500" />
                  <span className="text-gold-500 text-sm tracking-[0.2em] uppercase">Our Heritage</span>
                </div>
                <h2 className="section-title text-cream mb-6">
                  A Legacy of <span className="gold-text">Flavors</span>
                </h2>
                <div className="space-y-4 text-cream/65 leading-relaxed">
                  <p>
                    Founded in 2026 by Gokul with a singular vision — to bring the authentic, soulful flavors of Indian cuisine to Tamil Nadu — Gokul Garden Restaurant has grown from a modest family eatery into one of the most celebrated dining destinations in the region.
                  </p>
                  <p>
                    Our kitchen is a confluence of culinary traditions: the rich, aromatic Mughlai heritage of the north, the bold and fiery Chettinad flavors of the south, and the timeless Indo-Chinese dishes that have become part of every Indian dining culture.
                  </p>
                  <p>
                    With over 50,000 happy guests served and counting, our success is built not on shortcuts, but on the integrity of every ingredient, the skill of every chef, and the warmth of every interaction.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-brown-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader eyebrow="What We Stand For" title="Our" titleHighlight="Values" />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="text-center p-8 rounded-2xl glass-card hover:border-gold-500/40 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-8 h-8 text-gold-500" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-cream mb-3">{title}</h3>
                  <p className="text-cream/55 text-sm leading-relaxed">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Team */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Meet the Team"
              title="The Culinary"
              titleHighlight="Artists"
              subtitle="The talented chefs behind every signature dish at Gokul Garden."
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CHEFS.map((chef, i) => (
              <Reveal key={chef.id} delay={i * 0.15}>
                <div className="group rounded-2xl overflow-hidden glass-card hover:border-gold-500/40 transition-all duration-300 hover:shadow-card-hover">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={chef.image}
                      alt={chef.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-500 text-xs font-medium border border-gold-500/30">
                        {chef.experience} Years Experience
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-cream mb-1">{chef.name}</h3>
                    <div className="text-gold-500 text-sm font-medium mb-3">{chef.role}</div>
                    <p className="text-cream/55 text-sm leading-relaxed mb-3">{chef.bio}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-cream/40">Speciality:</span>
                      <span className="text-gold-400 font-medium">{chef.speciality}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Strip */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-center mb-10">
              Our <span className="gold-text">Ambiance</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80',
              'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
              'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&q=80',
              'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=600&q=80',
            ].map((src, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="relative aspect-square rounded-xl overflow-hidden group">
                  <Image src={src} alt={`Ambiance ${i + 1}`} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="25vw" />
                  <div className="absolute inset-0 bg-dark-bg/20 group-hover:bg-dark-bg/10 transition-colors" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
