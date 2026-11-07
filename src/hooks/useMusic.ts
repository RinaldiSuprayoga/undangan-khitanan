import { useCallback, useEffect, useRef, useState } from 'react';

interface MusicState {
  isPlaying: boolean;
  isReady: boolean;
  toggle: () => void;
  /** Panggil saat pengguna membuka undangan (gesture pertama) */
  start: () => void;
}

/**
 * Kontrol musik latar.
 * - Tidak pernah autoplay sebelum ada interaksi pengguna.
 * - Loop terus, volume halus (fade in).
 */
export function useMusic(src: string): MusicState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const fadeRef = useRef<number | null>(null);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onReady = () => setIsReady(true);
    audio.addEventListener('canplaythrough', onReady, { once: true });

    return () => {
      if (fadeRef.current) window.clearInterval(fadeRef.current);
      audio.pause();
      audio.removeEventListener('canplaythrough', onReady);
      audioRef.current = null;
    };
  }, [src]);

  const fadeTo = useCallback((target: number, done?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    const step = target > audio.volume ? 0.04 : -0.04;
    fadeRef.current = window.setInterval(() => {
      const next = audio.volume + step;
      const reached = step > 0 ? next >= target : next <= target;
      audio.volume = reached ? target : Math.min(1, Math.max(0, next));
      if (reached && fadeRef.current) {
        window.clearInterval(fadeRef.current);
        fadeRef.current = null;
        if (step < 0) audio.pause();
        done?.();
      }
    }, 40);
  }, []);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || isPlaying) return;
    void audio.play().then(() => {
      setIsPlaying(true);
      fadeTo(0.55);
    }).catch(() => {
      /* autoplay diblokir — biarkan pengguna menekan tombol */
    });
  }, [fadeTo, isPlaying]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      fadeTo(0);
      setIsPlaying(false);
    } else {
      void audio.play().then(() => {
        setIsPlaying(true);
        fadeTo(0.55);
      }).catch(() => undefined);
    }
  }, [fadeTo, isPlaying]);

  return { isPlaying, isReady, toggle, start };
}
