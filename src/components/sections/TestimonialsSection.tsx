'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { TESTIMONIALS } from '@/data/restaurant';

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(p => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent(p => (p + 1) % TESTIMONIALS.length);

  return (
    <section className="section-padding bg-gradient-to-b from-dark-bg to-brown-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Guest Stories"
            title="What Our"
            titleHighlight="Guests Say"
            subtitle="Real experiences from our cherished guests who made gokul Garden their favorite dining destination."
          />
        </Reveal>

        <div className="relative">
          {/* Large quote icon */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-gold-500/10">
            <Quote className="w-32 h-32" />
          </div>

          {/* Card */}
          <div className="relative glass-card rounded-3xl p-8 md:p-12 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-500 fill-gold-500" />
                  ))}
                </div>

                <p className="text-xl md:text-2xl text-cream/80 font-display italic leading-relaxed mb-8">
                  &ldquo;{TESTIMONIALS[current].comment}&rdquo;
                </p>

                <div>
                  <div className="font-semibold text-cream text-lg">{TESTIMONIALS[current].name}</div>
                  {TESTIMONIALS[current].location && (
                    <div className="text-gold-500/70 text-sm mt-1">{TESTIMONIALS[current].location}</div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500/10 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      current === i ? 'w-6 bg-gold-500' : 'bg-cream/20 hover:bg-cream/40'
                    }`}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-500 hover:bg-gold-500/10 transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
