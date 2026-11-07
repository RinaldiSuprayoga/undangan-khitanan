import { children } from '../data/event';
import { useReveal } from '../hooks/useReveal';
import './ChildrenSection.css';

const ORDINAL = ['Putra Pertama', 'Putra Kedua', 'Putra Ketiga'];

export default function ChildrenSection() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section className="kids" id="profil" aria-label="Profil ketiga anak">
      <div className="kids__bg" />
      <div className="pattern-geo" />

      <div className="kids__inner section__inner" ref={reveal.register}>
        <header className="kids__head reveal">
          <p className="eyebrow">Mempelai</p>
          <h2 className="section-title">
            Ketiga <em>Pemangku Khitan</em>
          </h2>
          <div className="divider">
            <span className="divider__diamond" />
          </div>
        </header>

        <ol className="kids__list">
          {children.map((c, i) => (
            <li
              key={c.id}
              className={`kids__row reveal${i % 2 === 1 ? ' kids__row--flip' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <figure className="kids__portrait">
                <span className="kids__portrait-index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="kids__portrait-frame">
                  <img
                    src={c.photo}
                    alt={`Foto ${c.fullName}`}
                    style={
                      c.zoom
                        ? { transform: `scale(${c.zoom.scale})`, transformOrigin: c.zoom.origin }
                        : { objectPosition: c.objectPosition ?? 'center 22%' }
                    }
                    loading="lazy"
                  />
                  <span className="kids__portrait-border" aria-hidden="true" />
                </div>
              </figure>

              <div className="kids__bio">
                <p className="kids__role">{ORDINAL[i]}</p>
                <h3 className="kids__name">{c.fullName}</h3>

                <div className="kids__rule" aria-hidden="true">
                  <span />
                  <i />
                </div>

                <dl className="kids__parents">
                  <div>
                    <dt>Ayah</dt>
                    <dd>{c.fatherName}</dd>
                  </div>
                  <div>
                    <dt>Ibu</dt>
                    <dd>{c.motherName}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
