import { event } from '../data/event';
import { useReveal } from '../hooks/useReveal';
import CornerOrnament from '../components/ornaments/CornerOrnament';
import './LocationSection.css';

const hasEmbed = /^https?:\/\//i.test(event.mapsEmbed);
const hasLink = /^https?:\/\//i.test(event.mapsUrl);

export default function LocationSection() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section className="location" id="lokasi" aria-label="Lokasi acara">
      <div className="location__bg" />
      <div className="pattern-geo" aria-hidden="true" />

      <CornerOrnament className="location__corner location__corner--tl" />
      <CornerOrnament className="location__corner location__corner--br" flipped />

      <div className="location__inner section__inner" ref={reveal.register}>
        <header className="location__head reveal">
          <p className="eyebrow">Lokasi Acara</p>
          <h2 className="section-title">
            Tempat <em>Pelaksanaan</em>
          </h2>
          <div className="divider">
            <span className="divider__diamond" />
          </div>
        </header>

        <div className="location__grid">
          {/* Panel alamat */}
          <div className="location__card reveal">
            <span className="location__card-label">Alamat</span>

            <svg
              className="location__pin"
              viewBox="0 0 24 24"
              width="34"
              height="34"
              aria-hidden="true"
            >
              <path
                d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>

            <p className="location__address">{event.address}</p>

            <span className="location__hours">
              {event.startTime}
              {event.endTime !== 'TODO — Jam selesai' && ` — ${event.endTime}`}
            </span>

            <div className="location__actions">
              {hasLink ? (
                <a
                  className="btn-gold"
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka Google Maps
                </a>
              ) : (
                <span className="location__pending">Link peta menyusul</span>
              )}
            </div>
          </div>

          {/* Frame peta */}
          <div className="location__map reveal" style={{ transitionDelay: '140ms' }}>
            <div className="location__map-frame">
              {hasEmbed ? (
                <iframe
                  className="location__iframe"
                  src={event.mapsEmbed}
                  title="Peta lokasi acara"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="location__map-placeholder">
                  <svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true">
                    <path
                      d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                  </svg>
                  <p>Peta akan ditampilkan di sini</p>
                  <span>Isi mapsEmbed pada data acara</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
