'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeader from '@/components/ui/SectionHeader';
import { BUSINESS_HOURS } from '@/data/restaurant';
import { getWhatsAppUrl } from '@/lib/utils';
import type { Metadata } from 'next';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof schema>;

const inputClass = (hasError?: boolean) => `
  w-full px-4 py-3.5 rounded-xl bg-brown-900/50 border 
  ${hasError ? 'border-red-500/60' : 'border-gold-500/20 focus:border-gold-500/60'}
  text-cream placeholder:text-cream/30 focus:outline-none transition-colors text-sm
`;

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
    toast.success('Message sent! We\'ll get back to you soon.');
    reset();
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-brown-950 to-dark-bg py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Get in Touch"
              title="We'd Love to"
              titleHighlight="Hear from You"
              subtitle="Have a question, feedback, or want to plan a special event? Reach out — we're always happy to help."
            />
          </Reveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Left: Info Cards */}
          <div className="lg:col-span-2 space-y-5">
            {/* Location */}
            <Reveal direction="right">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-cream mb-1.5">Visit Us</h3>
                    <p className="text-cream/60 text-sm leading-relaxed">
                      123 Garden Street,<br />
                      Anna Nagar, panruti,<br />
                      Tamil Nadu – 607106
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Phone */}
            <Reveal direction="right" delay={0.1}>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-cream mb-1.5">Call Us</h3>
                    <a href="tel:+919047632485" className="block text-cream/60 hover:text-gold-500 transition-colors text-sm">+91 90476 32485</a>
                    <a href="tel:+919047632485" className="block text-cream/60 hover:text-gold-500 transition-colors text-sm">+91 90476 32486</a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Email */}
            <Reveal direction="right" delay={0.15}>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-cream mb-1.5">Email Us</h3>
                    <a href="mailto:info@gokulgarden.com" className="block text-cream/60 hover:text-gold-500 transition-colors text-sm">info@gokulgarden.com</a>
                    <a href="mailto:reservations@gokulgarden.com" className="block text-cream/60 hover:text-gold-500 transition-colors text-sm">reservations@gokulgarden.com</a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Hours */}
            <Reveal direction="right" delay={0.2}>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-cream mb-3">Opening Hours</h3>
                    <div className="space-y-2">
                      {BUSINESS_HOURS.map(({ day, hours }) => (
                        <div key={day} className="flex justify-between text-sm">
                          <span className="text-cream/50">{day}</span>
                          <span className="text-cream/80 font-medium">{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* WhatsApp CTA */}
            <Reveal direction="right" delay={0.25}>
              <a
                href={getWhatsAppUrl("Hello! I have a question about Gokul Garden Restaurant.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-all duration-200 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366]/30 transition-colors">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <div className="font-semibold text-cream text-sm">Chat on WhatsApp</div>
                  <div className="text-cream/50 text-xs mt-0.5">Quick replies, instant support</div>
                </div>
              </a>
            </Reveal>
          </div>

          {/* Right: Map + Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Google Maps Embed */}
            <Reveal>
              <div className="rounded-2xl overflow-hidden border border-gold-500/20 h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.4522449886434!2d80.20963!3d13.08572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sAnna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1703000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gokul Garden Restaurant Location"
                />
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={0.1}>
              <div className="glass-card rounded-2xl p-8">
                <h2 className="font-display text-2xl font-bold text-cream mb-6">Send a Message</h2>

                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-500" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-cream mb-2">Message Sent!</h3>
                      <p className="text-cream/60 text-sm mb-6">We'll get back to you within 24 hours.</p>
                      <button onClick={() => setSent(false)} className="btn-outline-gold text-sm py-2.5 px-6">
                        Send Another
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-cream/70 mb-2">Full Name *</label>
                          <input {...register('name')} placeholder="Your name" className={inputClass(!!errors.name)} />
                          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-cream/70 mb-2">Phone (optional)</label>
                          <input {...register('phone')} placeholder="+91 98765 43210" type="tel" className={inputClass()} />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-cream/70 mb-2">Email Address *</label>
                        <input {...register('email')} placeholder="you@example.com" type="email" className={inputClass(!!errors.email)} />
                        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-cream/70 mb-2">Subject *</label>
                        <input {...register('subject')} placeholder="e.g. Event booking enquiry" className={inputClass(!!errors.subject)} />
                        {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-cream/70 mb-2">Message *</label>
                        <textarea
                          {...register('message')}
                          placeholder="Tell us how we can help..."
                          rows={5}
                          className={`${inputClass(!!errors.message)} resize-none`}
                        />
                        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-gold w-full py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <span className="flex items-center justify-center gap-2">
                            <span className="w-4 h-4 border-2 border-dark-bg/30 border-t-dark-bg rounded-full animate-spin" />
                            Sending...
                          </span>
                        ) : (
                          <span className="flex items-center justify-center gap-2">
                            <Send className="w-4 h-4" />
                            Send Message
                          </span>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
