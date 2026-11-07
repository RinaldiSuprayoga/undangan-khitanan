import { children, event } from '../data/event';
import ArchFrame from '../components/ornaments/ArchFrame';
import CornerOrnament from '../components/ornaments/CornerOrnament';
import { useReveal } from '../hooks/useReveal';
import './HeroSection.css';

export default function HeroSection() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section className="hero" aria-label="Pembuka undangan">
      <div className="hero__bg" />
      <div className="hero__pattern" />

      <CornerOrnament className="hero__corner hero__corner--tl" />
      <CornerOrnament className="hero__corner hero__corner--tr" flipped />

      <div className="hero__inner section__inner" ref={reveal.register}>
        <header className="hero__head reveal">
          <p className="eyebrow">Bismillahirrahmanirrahim</p>
          <h2 className="hero__title">{event.title}</h2>
          <div className="divider">
            <span className="divider__diamond" />
          </div>
        </header>

        {/* Tiga arch — satu foto per anak */}
        <ul className="hero__trio">
          {children.map((c, i) => (
            <li
              key={c.id}
              className="hero__card reveal"
              style={{ transitionDelay: `${140 + i * 150}ms` }}
            >
              <div className={`hero__frame hero__frame--${i + 1}`}>
                <ArchFrame className="hero__arch" />
                <figure className="hero__photo-wrap">
                  <img
                    className="hero__photo"
                    src={c.photo}
                    alt={`Foto ${c.fullName}`}
                    style={
                      c.zoom
                        ? { transform: `scale(${c.zoom.scale})`, transformOrigin: c.zoom.origin }
                        : { objectPosition: c.objectPosition ?? 'center 22%' }
                    }
                    loading="eager"
                  />
                  <span className="hero__photo-border" aria-hidden="true" />
                </figure>
              </div>
              <span className="hero__card-name">{c.nickname}</span>
            </li>
          ))}
        </ul>

        <div className="hero__foot reveal" style={{ transitionDelay: '560ms' }}>
          <p className="hero__date">
            {event.day} · {event.date}
          </p>
          <a href="#acara" className="btn-outline hero__cta">
            Lihat Detail Acara
          </a>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-label">Gulir</span>
      </div>
    </section>
  );
}
