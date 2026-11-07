import { useCallback, useEffect, useRef } from 'react';

interface RevealState {
  register: (el: HTMLElement | null) => void;
}

/**
 * IntersectionObserver — menambahkan .is-visible ke elemen berefek `.reveal`
 * (elemen itu sendiri dan/atau keturunannya) saat masuk viewport.
 * Hormati prefers-reduced-motion: langsung tampilkan.
 */
export function useReveal<T extends HTMLElement>(): RevealState {
  const ref = useRef<T | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const attach = useCallback((root: HTMLElement) => {
    const targets = root.classList.contains('reveal')
      ? [root, ...root.querySelectorAll<HTMLElement>('.reveal')]
      : Array.from(root.querySelectorAll<HTMLElement>('.reveal'));

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    );

    targets.forEach((el) => io.observe(el));
    observerRef.current = io;
  }, []);

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  return {
    register: (el) => {
      if (!el || ref.current === (el as T)) return;
      ref.current = el as T;
      observerRef.current?.disconnect();
      attach(el);
    },
  };
}
