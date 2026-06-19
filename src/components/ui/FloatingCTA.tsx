'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, MessageCircle, ChevronUp } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/utils';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => { clearTimeout(timer); window.removeEventListener('scroll', handleScroll); };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3"
        >
          {/* Scroll to top */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gold-500 hover:bg-gold-500/20 transition-colors shadow-card"
                aria-label="Scroll to top"
              >
                <ChevronUp className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* WhatsApp */}
          <motion.a
            href={getWhatsAppUrl("Hello! I'd like to place an order or make a reservation.")}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:bg-[#20ba5a] transition-all duration-200 group"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-semibold hidden sm:block">Order on WhatsApp</span>
          </motion.a>

          {/* Book Table */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="animate-pulse-gold rounded-full"
          >
            <Link
              href="/reservation"
              className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gold-gradient text-dark-bg font-bold shadow-gold hover:shadow-gold-lg transition-all duration-200"
              aria-label="Book a table"
            >
              <CalendarDays className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-bold hidden sm:block">Book a Table</span>
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
