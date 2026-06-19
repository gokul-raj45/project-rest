import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Phone } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

export default function ReservationCTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1600&q=80"
        alt="Restaurant ambiance"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-dark-bg/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/90 via-dark-bg/60 to-dark-bg/90" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold-500" />
            <span className="text-gold-500 text-sm font-medium tracking-[0.2em] uppercase">Reserve Your Moment</span>
            <span className="h-px w-8 bg-gold-500" />
          </div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6 leading-tight">
            Make Every Meal a<br />
            <span className="gold-text">Special Occasion</span>
          </h2>

          <p className="text-cream/60 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Book a table at Gokul Garden for an evening of exceptional food, warm ambiance, and memories that last a lifetime. Special arrangements available for birthdays, anniversaries, and corporate events.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/reservation" className="btn-gold">
              <CalendarDays className="w-5 h-5" />
              Reserve a Table
            </Link>
            <a href="tel:+919047632485" className="btn-outline-gold">
              <Phone className="w-5 h-5" />
              Call Us Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
