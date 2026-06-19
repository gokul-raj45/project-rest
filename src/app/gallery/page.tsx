'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { GALLERY_IMAGES } from '@/data/restaurant';
import type { GalleryCategory } from '@/types';

const CATEGORIES: { id: 'all' | GalleryCategory; label: string; emoji: string }[] = [
  { id: 'all', label: 'All', emoji: '🖼️' },
  { id: 'food', label: 'Food', emoji: '🍽️' },
  { id: 'interior', label: 'Interior', emoji: '🏛️' },
  { id: 'events', label: 'Events', emoji: '🎉' },
  { id: 'ambiance', label: 'Ambiance', emoji: '✨' },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all');
  const [lightbox, setLightbox] = useState<typeof GALLERY_IMAGES[0] | null>(null);

  const filtered = filter === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <div className="min-h-screen bg-dark-bg pt-24">
      <div className="bg-gradient-to-b from-brown-950 to-dark-bg py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Our Gallery"
              title="Moments of"
              titleHighlight="Excellence"
              subtitle="A visual journey through our culinary creations, elegant spaces, and memorable celebrations."
            />
          </Reveal>

          {/* Filter Tabs */}
          <Reveal delay={0.2} className="flex justify-center flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  filter === cat.id
                    ? 'bg-gold-500 border-gold-500 text-dark-bg'
                    : 'border-gold-500/20 text-cream/60 hover:border-gold-500/50 hover:text-cream'
                }`}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div layout className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          <AnimatePresence>
            {filtered.map((img, i) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: Math.min(i * 0.05, 0.3) }}
                className="break-inside-avoid mb-4"
              >
                <button
                  onClick={() => setLightbox(img)}
                  className="group relative w-full rounded-xl overflow-hidden block hover:shadow-gold transition-all duration-300"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-dark-bg/0 group-hover:bg-dark-bg/40 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <span className="px-2 py-0.5 rounded-md bg-dark-bg/70 text-cream/70 text-xs capitalize">
                      {img.category}
                    </span>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">📷</div>
            <p className="text-cream/50">No images in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-dark-bg/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] w-full"
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={lightbox.width}
                height={lightbox.height}
                className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
                priority
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center text-dark-bg hover:bg-gold-400 transition-colors shadow-gold"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <p className="text-center text-cream/60 text-sm mt-4 capitalize">{lightbox.alt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
