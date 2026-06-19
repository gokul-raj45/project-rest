import Link from 'next/link';
import { UtensilsCrossed } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🍽️</div>
        <div className="font-display text-8xl font-bold gold-text mb-4">404</div>
        <h1 className="font-display text-3xl font-bold text-cream mb-3">Page Not Found</h1>
        <p className="text-cream/50 mb-8 leading-relaxed">
          Looks like this page stepped out for a break. Let&apos;s get you back to the table.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-gold">
            <UtensilsCrossed className="w-4 h-4" />
            Back to Home
          </Link>
          <Link href="/menu" className="btn-outline-gold">
            View Our Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
