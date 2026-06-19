'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Lock, User, UtensilsCrossed } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});
type FormData = z.infer<typeof schema>;

export default function AdminLoginPage() {
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    // Demo credentials
    if (data.username === 'admin' && data.password === 'gokul@admin2026') {
      localStorage.setItem('gokul_admin_auth', 'true');
      toast.success('Welcome back, Admin!');
      router.push('/admin/dashboard');
    } else {
      toast.error('Invalid credentials. Try admin / gokul@admin2026');
    }
    setLoading(false);
  };

  const inputClass = (hasError?: boolean) => `
    w-full pl-11 pr-4 py-3.5 rounded-xl bg-brown-900/50 border 
    ${hasError ? 'border-red-500/60' : 'border-gold-500/20 focus:border-gold-500/60'}
    text-cream placeholder:text-cream/30 focus:outline-none transition-colors text-sm
  `;

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.05)_0%,_transparent_70%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mx-auto mb-4 shadow-gold">
            <UtensilsCrossed className="w-8 h-8 text-dark-bg" strokeWidth={2.5} />
          </div>
          <h1 className="font-display text-3xl font-bold gold-text">Gokul Garden</h1>
          <p className="text-cream/50 text-sm mt-1 tracking-widest uppercase">Admin Portal</p>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <h2 className="font-display text-xl font-bold text-cream mb-6 text-center">Sign In</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-cream/70 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/30" />
                <input {...register('username')} placeholder="admin" autoComplete="username" className={inputClass(!!errors.username)} />
              </div>
              {errors.username && <p className="mt-1 text-xs text-red-400">{errors.username.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-cream/70 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/30" />
                <input
                  {...register('password')}
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className={`${inputClass(!!errors.password)} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/30 hover:text-cream/70 transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-4 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-dark-bg/30 border-t-dark-bg rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 p-4 rounded-xl bg-gold-500/5 border border-gold-500/20">
            <p className="text-xs text-cream/40 text-center">
              Demo credentials: <span className="text-gold-500/80">admin</span> / <span className="text-gold-500/80">gokul@admin2026</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
