# Gokul Garden Restaurant 🍽️

A production-ready, premium restaurant web application built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Features

- **7 Pages**: Home, About, Menu, Reservation, Gallery, Contact, Admin Dashboard
- **Admin Dashboard**: Manage reservations, menu pricing, gallery images
- **Digital Menu**: Search, filter by category & diet type, WhatsApp ordering
- **Online Reservations**: Full form with validation + WhatsApp confirmation
- **Gallery**: Masonry layout with lightbox, category filtering
- **Dark, Premium Design**: Gold/cream/brown palette, glassmorphism, Framer Motion animations
- **Mobile-First**: Fully responsive across all screen sizes
- **SEO Optimized**: Metadata, Open Graph, structured data
- **Performance**: Image optimization, lazy loading, code splitting

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17+ 
- npm or yarn

### 1. Clone and install

```bash
git clone <your-repo-url>
cd gokul-garden-restaurant
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your values:
```env
NEXT_PUBLIC_RESTAURANT_WHATSAPP="+919876543210"
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
ADMIN_SECRET=your-admin-secret
```

### 3. Run development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home page
│   ├── about/page.tsx        # About us
│   ├── menu/page.tsx         # Digital menu
│   ├── reservation/page.tsx  # Table booking
│   ├── gallery/page.tsx      # Photo gallery
│   ├── contact/page.tsx      # Contact & map
│   ├── admin/
│   │   ├── login/page.tsx    # Admin login
│   │   └── dashboard/page.tsx # Admin dashboard
│   ├── api/
│   │   ├── reservations/     # POST/GET reservations
│   │   ├── menu/             # GET menu items
│   │   └── gallery/          # GET gallery images
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── FeaturedDishes.tsx
│   │   ├── StatsSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── WhyChooseUs.tsx
│   │   └── ReservationCTA.tsx
│   └── ui/
│       ├── FloatingCTA.tsx
│       ├── Reveal.tsx
│       └── SectionHeader.tsx
├── data/
│   └── restaurant.ts         # All dummy data
├── hooks/
│   └── useReservation.ts
├── lib/
│   ├── utils.ts
│   └── store.ts              # Zustand global store
└── types/
    └── index.ts              # TypeScript types
```

---

## 🔑 Admin Access

Navigate to `/admin/login`

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `gokul@admin2024` |

**⚠️ Change these in production via environment variables.**

---

## 🌐 Deploy to Vercel

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your repository
4. Set environment variables in Vercel Dashboard:
   - `NEXT_PUBLIC_RESTAURANT_WHATSAPP`
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
   - `ADMIN_SECRET`
   - `NEXTAUTH_SECRET` (generate with `openssl rand -base64 32`)
5. Click **Deploy**

---

## 🗄️ Database Integration (Production)

The app uses an in-memory store by default. For production, integrate:

### Supabase (Recommended)
```bash
npm install @supabase/supabase-js
```

```ts
// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

Then update `/api/reservations/route.ts` to use Supabase instead of the in-memory array.

---

## 📱 WhatsApp Integration

Update your WhatsApp number in `.env.local`:

```env
NEXT_PUBLIC_RESTAURANT_WHATSAPP="+919876543210"
```

The app automatically generates pre-filled WhatsApp messages for:
- Order enquiries from menu cards
- Reservation confirmations
- General contact

---

## 🎨 Customization

### Colors (tailwind.config.ts)
```ts
colors: {
  gold: { 500: '#C9A84C' },  // Primary gold
  brown: { 950: '#0d0500' }, // Dark background
  cream: '#F5F0E8',           // Light text
}
```

### Restaurant Data (src/data/restaurant.ts)
Update `MENU_ITEMS`, `TESTIMONIALS`, `CHEFS`, `BUSINESS_HOURS`, etc.

### Google Maps
Replace the iframe `src` in `contact/page.tsx` with your actual Google Maps embed URL.

---

## 🛠️ Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

---

## 📄 License

MIT © Gokul Garden Restaurant
