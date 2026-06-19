'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Flame, Star, Filter, X } from 'lucide-react';
import { MENU_ITEMS, CATEGORY_INFO } from '@/data/restaurant';
import { formatPrice, getOrderWhatsAppUrl } from '@/lib/utils';
import type { MenuCategory, DietType } from '@/types';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

type FilterDiet = 'all' | DietType;

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all');
  const [search, setSearch] = useState('');
  const [dietFilter, setDietFilter] = useState<FilterDiet>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchDiet = dietFilter === 'all' || item.dietType === dietFilter;
      const matchSearch = !search || 
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()));
      return matchCat && matchDiet && matchSearch && item.available;
    });
  }, [activeCategory, search, dietFilter]);

  const categories = ['all', ...Object.keys(CATEGORY_INFO)] as ('all' | MenuCategory)[];

  return (
    <div className="min-h-screen bg-dark-bg pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-brown-950 to-dark-bg py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Our Menu"
              title="Curated with"
              titleHighlight="Passion"
              subtitle="Explore our carefully crafted menu — from smoky kebabs to aromatic biryanis and sweet endings."
            />
          </Reveal>

          {/* Search & Filter Bar */}
          <Reveal delay={0.2} className="max-w-2xl mx-auto">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/40" />
                <input
                  type="text"
                  placeholder="Search dishes..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-brown-900/50 border border-gold-500/20 text-cream placeholder:text-cream/30 focus:outline-none focus:border-gold-500/60 transition-colors text-sm"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/40 hover:text-cream">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-3.5 rounded-xl border transition-colors text-sm font-medium ${
                  showFilters || dietFilter !== 'all'
                    ? 'bg-gold-500/20 border-gold-500 text-gold-500'
                    : 'border-gold-500/20 text-cream/60 hover:border-gold-500/40'
                }`}
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:block">Filter</span>
                {dietFilter !== 'all' && <span className="w-2 h-2 rounded-full bg-gold-500" />}
              </button>
            </div>

            {/* Diet Filter */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 flex gap-2 overflow-hidden"
                >
                  {(['all', 'veg', 'non-veg'] as FilterDiet[]).map(d => (
                    <button
                      key={d}
                      onClick={() => setDietFilter(d)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                        dietFilter === d
                          ? 'bg-gold-500 text-dark-bg border-gold-500'
                          : 'border-gold-500/20 text-cream/60 hover:text-cream hover:border-gold-500/40'
                      }`}
                    >
                      {d === 'all' ? 'All Items' : d === 'veg' ? '🟢 Veg Only' : '🔴 Non-Veg'}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="sticky top-16 z-30 bg-dark-bg/95 backdrop-blur-xl border-b border-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
            {categories.map(cat => {
              const info = cat === 'all' ? null : CATEGORY_INFO[cat];
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-gold-500 text-dark-bg'
                      : 'text-cream/60 hover:text-cream hover:bg-cream/5'
                  }`}
                >
                  {info && <span>{info.emoji}</span>}
                  <span>{cat === 'all' ? 'All Dishes' : info?.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results count */}
        <div className="mb-6 text-cream/40 text-sm">
          {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'} found
          {search && ` for "${search}"`}
        </div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="font-display text-2xl text-cream mb-2">No dishes found</h3>
              <p className="text-cream/50 mb-6">Try adjusting your search or filters.</p>
              <button onClick={() => { setSearch(''); setDietFilter('all'); setActiveCategory('all'); }} className="btn-gold">
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              <AnimatePresence>
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: Math.min(i * 0.04, 0.4) }}
                    whileHover={{ y: -6 }}
                    className="group rounded-2xl overflow-hidden glass-card hover:border-gold-500/40 hover:shadow-card-hover transition-all duration-300"
                  >
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-card/80 via-transparent to-transparent" />
                      
                      {/* Badges */}
                      <div className="absolute top-2 left-2 flex gap-1.5">
                        {item.isPopular && (
                          <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gold-500 text-dark-bg text-[10px] font-bold">
                            <Star className="w-2.5 h-2.5 fill-dark-bg" /> Popular
                          </span>
                        )}
                        {item.isSpicy && (
                          <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-red-500/90 text-white text-[10px] font-bold">
                            <Flame className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                      
                      <div className="absolute top-2 right-2">
                        <div className={item.dietType === 'veg' ? 'veg-dot' : 'non-veg-dot'} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="font-display font-semibold text-cream text-base leading-tight group-hover:text-gold-400 transition-colors">
                          {item.name}
                        </h3>
                        <span className="text-gold-500 font-bold text-base flex-shrink-0">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      <p className="text-cream/45 text-xs leading-relaxed line-clamp-2 mb-3">
                        {item.description}
                      </p>
                      
                      {/* Order Button */}
                      <a
                        href={getOrderWhatsAppUrl(item.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gold-500/10 hover:bg-gold-500 border border-gold-500/30 hover:border-gold-500 text-gold-500 hover:text-dark-bg text-xs font-bold transition-all duration-200"
                      >
                        Order via WhatsApp
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
