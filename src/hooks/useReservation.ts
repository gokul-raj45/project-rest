'use client';

import { useState } from 'react';
import type { ReservationForm } from '@/types';

interface UseReservationReturn {
  submit: (data: ReservationForm) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
  reset: () => void;
}

export function useReservation(): UseReservationReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (data: ReservationForm): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || 'Failed to submit reservation');
      }

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => setError(null);

  return { submit, isLoading, error, reset };
}
