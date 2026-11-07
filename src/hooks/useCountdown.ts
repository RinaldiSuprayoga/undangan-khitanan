import { useEffect, useState } from 'react';

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  isReady: boolean;
}

/**
 * Hitung mundur menuju `dateISO` (format: YYYY-MM-DDTHH:mm atau YYYY-MM-DD).
 * Jika date kosong/tidak valid → isReady false (tampil placeholder).
 */
export function useCountdown(dateISO: string): Countdown {
  const target = dateISO ? new Date(dateISO).getTime() : NaN;
  const valid = !Number.isNaN(target);

  const calc = (): Countdown => {
    if (!valid) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false, isReady: false };
    }
    const diff = target - Date.now();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, isReady: true };
    }
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff / 3_600_000) % 24),
      minutes: Math.floor((diff / 60_000) % 60),
      seconds: Math.floor((diff / 1_000) % 60),
      isPast: false,
      isReady: true,
    };
  };

  const [state, setState] = useState<Countdown>(calc);

  useEffect(() => {
    setState(calc());
    const id = window.setInterval(() => setState(calc()), 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateISO]);

  return state;
}
