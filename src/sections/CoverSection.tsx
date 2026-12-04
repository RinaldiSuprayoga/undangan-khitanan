import { useEffect, useState } from 'react';
import ArchFrame from '../components/ornaments/ArchFrame';
import CornerOrnament from '../components/ornaments/CornerOrnament';
import { children, event } from '../data/event';
import { resolveGuestName } from '../data/guests';
import './CoverSection.css';

interface Props {
  onOpen: () => void;
  opening: boolean;
}

export default function CoverSection({ onOpen, opening }: Props) {
  const [showNames, setShowNames] = useState(false);
  const guestName = resolveGuestName();

  useEffect(() => {
    const t = window.setTimeout(() => setShowNames(true), 450);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className={`cover${opening ? ' cover--opening' : ''}`} aria-hidden={opening}>
      <div className="cover__bg" />
      <div className="cover__pattern" />

      <CornerOrnament className="cover__corner cover__corner--tl" />
      <CornerOrnament className="cover__corner cover__corner--tr" flipped />
      <CornerOrnament className="cover__corner cover__corner--bl" />
      <CornerOrnament className="cover__corner cover__corner--br" flipped />

      <div className="cover__panel">
        <p className="cover__salam">Assalamu’alaikum Wr. Wb.</p>

        <div className="cover__stage">
          <ArchFrame className="cover__arch" stretch />

          <div className="cover__content">
            <div className="cover__seal" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="40" height="40">
                <path
                  d="M32 6c-8 7-13 14-13 22a13 13 0 0026 0c0-8-5-15-13-22z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path d="M32 18v22M25 27h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </div>

            <p className="cover__eyebrow">Undangan</p>
            <h1 className="cover__title">{event.title}</h1>

            <div className="cover__divider">
              <span />
              <i />
              <span />
            </div>

            <div className={`cover__names${showNames ? ' is-shown' : ''}`}>
              {children.map((c, i) => (
                <span key={c.id} className="cover__name" style={{ transitionDelay: `${i * 140}ms` }}>
                  {c.nickname}
                </span>
              ))}
            </div>

            <div className="cover__invite">
              <p className="cover__to">{event.coverSalutation}</p>
              <p className="cover__to">
                <em>{guestName}</em>
              </p>
              <p className="cover__note">{event.coverNote}</p>
            </div>

            <button type="button" className="btn-gold cover__btn" onClick={onOpen} disabled={opening}>
              Buka Undangan
            </button>
          </div>
        </div>
      </div>

      {/* Daun amplop yang terbuka */}
      <div className="cover__flap cover__flap--top" aria-hidden="true" />
      <div className="cover__flap cover__flap--bottom" aria-hidden="true" />
      <div className="cover__veil" aria-hidden="true" />
    </div>
  );
}
