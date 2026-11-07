import { useCallback, useEffect, useState } from 'react';
import { gallery } from '../data/event';
import { useReveal } from '../hooks/useReveal';
import CornerOrnament from '../components/ornaments/CornerOrnament';
import './GallerySection.css';

export default function GallerySection() {
  const reveal = useReveal<HTMLElement>();
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length)),
    [],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % gallery.length)),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [active, close, prev, next]);

  return (
    <section className="gallery" id="galeri" aria-label="Galeri foto">
      <div className="gallery__bg" />
      <div className="pattern-geo" aria-hidden="true" />

      <CornerOrnament className="gallery__corner gallery__corner--tl" />
      <CornerOrnament className="gallery__corner gallery__corner--br" flipped />

      <div className="gallery__inner section__inner" ref={reveal.register}>
        <header className="gallery__head reveal">
          <p className="eyebrow">Kenangan Indah</p>
          <h2 className="section-title">
            Galeri <em>Khitanan</em>
          </h2>
          <div className="divider">
            <span className="divider__diamond" />
          </div>
        </header>

        <div className="gallery__grid">
          {gallery.map((item, i) => (
            <button
              key={item.src}
              type="button"
              className={`gallery__cell reveal${item.wide ? ' gallery__cell--wide' : ''}`}
              style={{ transitionDelay: `${120 + i * 90}ms` }}
              onClick={() => setActive(i)}
              aria-label={`Buka foto: ${item.alt}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span className="gallery__veil" aria-hidden="true" />
              <span className="gallery__zoom" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={gallery[active].alt}
          onClick={close}
        >
          <button type="button" className="lightbox__close" onClick={close} aria-label="Tutup">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Foto sebelumnya"
          >
            <svg viewBox="0 0 24 24" width="26" height="26">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <figure
            className="lightbox__figure"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={gallery[active].src} alt={gallery[active].alt} />
            <figcaption className="lightbox__caption">
              {gallery[active].alt}
              <span className="lightbox__count">
                {active + 1} / {gallery.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Foto berikutnya"
          >
            <svg viewBox="0 0 24 24" width="26" height="26">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
