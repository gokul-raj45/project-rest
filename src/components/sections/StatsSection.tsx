'use client';

import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import Reveal from '@/components/ui/Reveal';
import { STATS } from '@/data/restaurant';

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={ref} className="py-16 bg-brown-950 border-y border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="font-display text-3xl sm:text-4xl font-bold gold-text">
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    delay={i * 0.1}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                    suffix={stat.suffix}
                  />
                ) : (
                  `0${stat.suffix}`
                )}
              </div>
              <div className="text-cream/50 text-sm mt-1 tracking-wide">{stat.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
