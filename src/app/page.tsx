import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import StatsSection from '@/components/sections/StatsSection';
import FeaturedDishes from '@/components/sections/FeaturedDishes';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ReservationCTA from '@/components/sections/ReservationCTA';

export const metadata: Metadata = {
  title: 'Gokul Garden Restaurant | Premium Indian Dining',
  description: 'Experience authentic Indian cuisine at Gokul Garden. Award-winning biryani, Chettinad specialties, and fine dining in Chennai, Tamil Nadu.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedDishes />
      <WhyChooseUs />
      <TestimonialsSection />
      <ReservationCTA />
    </>
  );
}
