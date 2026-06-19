'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Star } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { MENU_ITEMS } from '@/data/restaurant';
import { formatPrice } from '@/lib/utils';

const FEATURED_IDS = ['b1', 'm1', 's1', 'm4', 'd1', 'b2'];
const featured = MENU_ITEMS.filter(item => FEATURED_IDS.includes(item.id));

export default function FeaturedDishes() {
  return (
    <section className="section-padding bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Signature Dishes"
            title="Chef's"
            titleHighlight="Recommendations"
            subtitle="Handpicked by our culinary team — these are the dishes that define gokul Garden."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="group relative rounded-2xl overflow-hidden glass-card hover:border-gold-500/40 transition-all duration-300 hover:shadow-card-hover"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {item.isPopular && (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500 text-dark-bg text-xs font-bold">
                        <Star className="w-3 h-3 fill-dark-bg" /> Popular
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/90 text-white text-xs font-bold">
                        <Flame className="w-3 h-3" /> Spicy
                      </span>
                    )}
                  </div>

                  {/* Diet indicator */}
                  <div className="absolute top-3 right-3">
                    <div className={item.dietType === 'veg' ? 'veg-dot' : 'non-veg-dot'} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display font-semibold text-cream text-lg leading-tight group-hover:text-gold-400 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-gold-500 font-bold text-lg flex-shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="text-cream/50 text-sm leading-relaxed line-clamp-2 mb-4">
                    {item.description}
                  </p>
                  {item.tags && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-500/80 text-xs border border-gold-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Hover overlay CTA */}
                <div className="absolute inset-0 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
                  <Link
                    href="/menu"
                    className="btn-gold text-xs py-2.5 px-6 shadow-gold"
                    onClick={e => e.stopPropagation()}
                  >
                    Order Now
                  </Link>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-12">
          <Link href="/menu" className="btn-outline-gold">
            View Full Menu
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
