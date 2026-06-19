import type { Metadata } from 'next';
import { Playfair_Display, Inter, Dancing_Script } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingCTA from '@/components/ui/FloatingCTA';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const dancing = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Gokul Garden Restaurant | Premium Dining Experience',
    template: '%s | Gokul Garden Restaurant',
  },
  description: 'Experience the finest Indian cuisine at Gokul Garden Restaurant. Award-winning biryani, authentic South Indian dishes, and premium ambiance. Book your table today.',
  keywords: ['restaurant', 'biryani', 'Indian cuisine', 'South Indian food', 'Gokul Garden', 'fine dining', 'Tamil Nadu'],
  openGraph: {
    title: 'Gokul Garden Restaurant | Premium Dining Experience',
    description: 'Experience the finest Indian cuisine. Book your table today.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'gokul Garden Restaurant',
    description: 'Premium dining experience with authentic Indian cuisine.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${inter.variable} ${dancing.variable} font-body bg-dark-bg text-cream antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1A1208',
              color: '#F5F0E8',
              border: '1px solid #C9A84C',
              borderRadius: '12px',
            },
            success: { iconTheme: { primary: '#C9A84C', secondary: '#1A1208' } },
          }}
        />
      </body>
    </html>
  );
}
