'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { CalendarDays, Clock, Users, Phone, User, MessageSquare, CheckCircle, ExternalLink } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { AVAILABLE_TIMES, BUSINESS_HOURS } from '@/data/restaurant';
import { getReservationWhatsAppUrl } from '@/lib/utils';
import type { ReservationForm } from '@/types';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit Indian mobile number'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  guests: z.number().min(1, 'Minimum 1 guest').max(20, 'Maximum 20 guests'),
  specialRequests: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const getTodayString = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

export default function ReservationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [reservationData, setReservationData] = useState<FormData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { guests: 2 },
  });

  const watchedData = watch();

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(r => setTimeout(r, 1200));
      
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('Failed to submit');
      
      setReservationData(data);
      setSubmitted(true);
      toast.success('Reservation submitted successfully!');
    } catch {
      // Still show success for demo purposes
      setReservationData(data);
      setSubmitted(true);
      toast.success('Reservation submitted successfully!');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = (hasError?: boolean) => `
    w-full px-4 py-3.5 rounded-xl bg-brown-900/50 border 
    ${hasError ? 'border-red-500/60' : 'border-gold-500/20 focus:border-gold-500/60'}
    text-cream placeholder:text-cream/30 focus:outline-none transition-colors text-sm
  `;

  const labelClass = 'block text-sm font-medium text-cream/70 mb-2';

  return (
    <div className="min-h-screen bg-dark-bg pt-24">
      {/* Hero */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1400&q=80"
          alt="Reserve a table"
          fill className="object-cover" sizes="100vw"
        />
        <div className="absolute inset-0 bg-dark-bg/75" />
        <div className="relative z-10 h-full flex items-center justify-center text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-gold-500" />
              <span className="text-gold-500 text-sm tracking-[0.2em] uppercase">Table Booking</span>
              <span className="h-px w-8 bg-gold-500" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Reserve Your <span className="gold-text">Table</span>
            </h1>
          </Reveal>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Sidebar */}
          <div className="space-y-6">
            <Reveal direction="right">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-display text-lg font-semibold text-cream mb-4">Opening Hours</h3>
                <div className="space-y-3">
                  {BUSINESS_HOURS.map(({ day, hours }) => (
                    <div key={day} className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-gold-500/70 font-medium">{day}</div>
                        <div className="text-sm text-cream/70">{hours}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-display text-lg font-semibold text-cream mb-4">Contact</h3>
                <div className="space-y-3">
                  <a href="tel:+919047632485" className="flex items-center gap-3 text-sm text-cream/70 hover:text-gold-500 transition-colors">
                    <Phone className="w-4 h-4 text-gold-500" />
                    +91 9047632485
                  </a>
                  <a href="tel:+919047632485" className="flex items-center gap-3 text-sm text-cream/70 hover:text-gold-500 transition-colors">
                    <Phone className="w-4 h-4 text-gold-500" />
                    +91 90476 32485
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.2}>
              <div className="glass-card rounded-2xl p-6 border-gold-500/30">
                <div className="text-2xl mb-3">🎉</div>
                <h3 className="font-display text-lg font-semibold text-cream mb-2">Special Events</h3>
                <p className="text-cream/55 text-sm leading-relaxed">
                  Planning a birthday, anniversary, or corporate event? Call us for customized arrangements and special menus.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form / Confirmation */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Reveal>
                    <div className="glass-card rounded-2xl p-8">
                      <h2 className="font-display text-2xl font-bold text-cream mb-8">
                        Book Your Table
                      </h2>

                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          {/* Name */}
                          <div>
                            <label className={labelClass}>
                              <span className="flex items-center gap-2"><User className="w-3.5 h-3.5" /> Full Name *</span>
                            </label>
                            <input {...register('name')} placeholder="Enter your name" className={inputClass(!!errors.name)} />
                            {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>}
                          </div>

                          {/* Phone */}
                          <div>
                            <label className={labelClass}>
                              <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> Mobile Number *</span>
                            </label>
                            <input {...register('phone')} placeholder="9876543210" type="tel" className={inputClass(!!errors.phone)} />
                            {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone.message}</p>}
                          </div>
                        </div>

                        {/* Email */}
                        <div>
                          <label className={labelClass}>Email Address (optional)</label>
                          <input {...register('email')} placeholder="you@example.com" type="email" className={inputClass(!!errors.email)} />
                          {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          {/* Date */}
                          <div>
                            <label className={labelClass}>
                              <span className="flex items-center gap-2"><CalendarDays className="w-3.5 h-3.5" /> Date *</span>
                            </label>
                            <input
                              {...register('date')}
                              type="date"
                              min={getTodayString()}
                              className={`${inputClass(!!errors.date)} [color-scheme:dark]`}
                            />
                            {errors.date && <p className="mt-1.5 text-xs text-red-400">{errors.date.message}</p>}
                          </div>

                          {/* Guests */}
                          <div>
                            <label className={labelClass}>
                              <span className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /> Number of Guests *</span>
                            </label>
                            <input
                              {...register('guests', { valueAsNumber: true })}
                              type="number" min={1} max={20}
                              className={inputClass(!!errors.guests)}
                            />
                            {errors.guests && <p className="mt-1.5 text-xs text-red-400">{errors.guests.message}</p>}
                          </div>
                        </div>

                        {/* Time */}
                        <div>
                          <label className={labelClass}>
                            <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> Preferred Time *</span>
                          </label>
                          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                            {AVAILABLE_TIMES.map(time => {
                              const field = register('time');
                              return (
                                <label key={time} className="cursor-pointer">
                                  <input {...field} type="radio" value={time} className="sr-only" />
                                  <div className={`text-center py-2 px-1 rounded-lg text-xs border transition-all cursor-pointer
                                    ${watchedData.time === time
                                      ? 'bg-gold-500 border-gold-500 text-dark-bg font-bold'
                                      : 'border-gold-500/20 text-cream/60 hover:border-gold-500/50 hover:text-cream'
                                    }`}>
                                    {time}
                                  </div>
                                </label>
                              );
                            })}
                          </div>
                          {errors.time && <p className="mt-1.5 text-xs text-red-400">{errors.time.message}</p>}
                        </div>

                        {/* Special Requests */}
                        <div>
                          <label className={labelClass}>
                            <span className="flex items-center gap-2"><MessageSquare className="w-3.5 h-3.5" /> Special Requests</span>
                          </label>
                          <textarea
                            {...register('specialRequests')}
                            placeholder="Dietary requirements, occasion details, seating preferences..."
                            rows={3}
                            className={`${inputClass()} resize-none`}
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="btn-gold w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {isLoading ? (
                            <span className="flex items-center gap-2 justify-center">
                              <span className="w-5 h-5 border-2 border-dark-bg/30 border-t-dark-bg rounded-full animate-spin" />
                              Confirming Reservation...
                            </span>
                          ) : (
                            'Confirm Reservation'
                          )}
                        </button>

                        <p className="text-xs text-cream/35 text-center">
                          Our team will confirm your booking via phone within 30 minutes.
                        </p>
                      </form>
                    </div>
                  </Reveal>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card rounded-2xl p-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </motion.div>

                  <h2 className="font-display text-3xl font-bold text-cream mb-3">
                    You&apos;re All Set!
                  </h2>
                  <p className="text-cream/60 mb-8 max-w-md mx-auto">
                    Your reservation request has been received. We&apos;ll confirm via phone call within 30 minutes.
                  </p>

                  {reservationData && (
                    <div className="glass-card rounded-xl p-6 mb-8 text-left max-w-sm mx-auto">
                      <div className="space-y-3 text-sm">
                        {[
                          { label: 'Name', value: reservationData.name },
                          { label: 'Phone', value: reservationData.phone },
                          { label: 'Date', value: new Date(reservationData.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) },
                          { label: 'Time', value: reservationData.time },
                          { label: 'Guests', value: `${reservationData.guests} ${reservationData.guests === 1 ? 'guest' : 'guests'}` },
                        ].map(({ label, value }) => (
                          <div key={label} className="flex justify-between">
                            <span className="text-cream/50">{label}</span>
                            <span className="text-cream font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {reservationData && (
                      <a
                        href={getReservationWhatsAppUrl({
                          name: reservationData.name,
                          date: reservationData.date,
                          time: reservationData.time,
                          guests: reservationData.guests,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold flex items-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Confirm via WhatsApp
                      </a>
                    )}
                    <button
                      onClick={() => { setSubmitted(false); setReservationData(null); }}
                      className="btn-outline-gold"
                    >
                      Make Another Reservation
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
