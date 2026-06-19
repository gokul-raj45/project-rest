import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_RESTAURANT_WHATSAPP || '+919047632485';

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encoded}`;
}

export function getReservationWhatsAppUrl(reservation: {
  name: string; date: string; time: string; guests: number;
}): string {
  const message = `Hello! I'd like to confirm my reservation:\n\nName: ${reservation.name}\nDate: ${reservation.date}\nTime: ${reservation.time}\nGuests: ${reservation.guests}\n\nPlease confirm my booking. Thank you!`;
  return getWhatsAppUrl(message);
}

export function getOrderWhatsAppUrl(itemName: string): string {
  const message = `Hello! I'd like to order:\n\n${itemName}\n\nPlease let me know the availability and delivery options.`;
  return getWhatsAppUrl(message);
}
