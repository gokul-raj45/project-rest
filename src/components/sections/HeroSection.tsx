'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Star, Clock, MapPin } from 'lucide-react';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85',
    title: 'A Garden of',
    titleGold: 'Exquisite Flavors',
    subtitle: 'Where every dish tells a story of tradition, passion, and culinary mastery.',
  },
  {
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1600&q=85',
    title: 'The Finest',
    titleGold: 'Dum Biryani',
    subtitle: 'Slow-cooked to perfection with aged basmati rice and our secret spice blend.',
  },
  {
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=85',
    title: 'An Ambiance of',
    titleGold: 'Royal Elegance',
    subtitle: 'Dine in luxury with an atmosphere crafted for memorable occasions.',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(new Set([0]));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => {
        const next = (prev + 1) % HERO_SLIDES.length;
        setLoaded(prev => new Set([...prev, next]));
        return next;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, i) => (
        <AnimatePresence key={i}>
          {current === i && (
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={i === 0}
                sizes="100vw"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-hero-gradient" />
              <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/80 via-transparent to-transparent" />
            </motion.div>
          )}
        </AnimatePresence>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
            >
              <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
              <span className="text-sm text-cream/80 font-medium">Award-Winning Indian Cuisine</span>
            </motion.div>

            {/* Title */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="font-display font-bold leading-tight mb-4">
                  <span className="block text-4xl sm:text-5xl lg:text-6xl text-cream">
                    {HERO_SLIDES[current].title}
                  </span>
                  <span className="block text-4xl sm:text-5xl lg:text-6xl gold-text">
                    {HERO_SLIDES[current].titleGold}
                  </span>
                </h1>
                <p className="text-lg text-cream/70 mb-8 leading-relaxed max-w-lg">
                  {HERO_SLIDES[current].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/reservation" className="btn-gold text-sm">
                Reserve a Table
              </Link>
              <Link href="/menu" className="btn-outline-gold text-sm">
                Explore Our Menu
              </Link>
            </motion.div>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center gap-6 mt-10"
            >
              <div className="flex items-center gap-2 text-sm text-cream/60">
                <Clock className="w-4 h-4 text-gold-500" />
                <span>11:00 AM – 11:00 PM Daily</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-cream/60">
                <MapPin className="w-4 h-4 text-gold-500" />
                <span>Panruti, Tamil Nadu</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
                  ))}
                </div>
                <span className="text-cream/60">4.9 (2,400+ reviews)</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              current === i ? 'w-8 bg-gold-500' : 'w-2 bg-cream/30 hover:bg-cream/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/40"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
