// Menu Types
export type DietType = 'veg' | 'non-veg' | 'egg';
export type MenuCategory = 
  | 'starters'
  | 'main-course'
  | 'biryani'
  | 'south-indian'
  | 'chinese'
  | 'desserts'
  | 'beverages';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  dietType: DietType;
  image: string;
  isPopular?: boolean;
  isSpicy?: boolean;
  tags?: string[];
  available: boolean;
}

// Reservation Types
export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ReservationForm {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}

// Gallery Types
export type GalleryCategory = 'food' | 'interior' | 'events' | 'ambiance';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
  location?: string;
}

// Chef Types
export interface Chef {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  speciality: string;
  experience: number;
}

// Stats
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

// Contact Form
export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// Admin Types
export interface AdminUser {
  username: string;
  role: 'admin' | 'manager';
}
