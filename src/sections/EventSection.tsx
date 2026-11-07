import { event } from '../data/event';
import { useCountdown } from '../hooks/useCountdown';
import { useReveal } from '../hooks/useReveal';
import CornerOrnament from '../components/ornaments/CornerOrnament';
import './EventSection.css';

const pad = (n: number) => String(n).padStart(2, '0');

export default function EventSection() {
  const reveal = useReveal<HTMLElement>();
  const cd = useCountdown(event.dateISO);

  const units: { value: string; label: string }[] = [
    { value: pad(cd.days), label: 'Hari' },
    { value: pad(cd.hours), label: 'Jam' },
    { value: pad(cd.minutes), label: 'Menit' },
    { value: pad(cd.seconds), label: 'Detik' },
  ];

  return (
    <section className="event" id="acara" aria-label="Detail acara">
      <div className="event__bg" />
      <div className="event__wave" aria-hidden="true" />

      <CornerOrnament className="event__corner event__corner--tl" />
      <CornerOrnament className="event__corner event__corner--br" flipped />

      <div className="event__inner section__inner" ref={reveal.register}>
        <header className="event__head reveal">
          <p className="eyebrow">Save the Date</p>
          <h2 className="section-title">
            Waktu &amp; <em>Tempat</em>
          </h2>
        </header>

        {/* Panel utama: tanggal besar + detail */}
        <div className="event__panel reveal" style={{ transitionDelay: '120ms' }}>
          <div className="event__date-block">
            <span className="event__weekday">{event.day}</span>
            <span className="event__daynum">{event.date}</span>
            <span className="event__hours">
              {event.startTime}
              {event.endTime !== 'TODO — Jam selesai' && ` — ${event.endTime}`}
            </span>
          </div>

          <div className="event__vline" aria-hidden="true" />

          <div className="event__place">
            <svg
              className="event__pin"
              viewBox="0 0 24 24"
              width="26"
              height="26"
              aria-hidden="true"
            >
              <path
                d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
            <p className="event__address">{event.address}</p>
          </div>
        </div>

        {/* Countdown */}
        <div className="event__countdown reveal" style={{ transitionDelay: '240ms' }}>
          <div className="event__cd-divider">
            <span />
            <p className="event__cd-title">
              {cd.isReady
                ? cd.isPast
                  ? 'Acara telah selesai'
                  : 'Menuju hari bahagia'
                : 'Hitung mundur menyusul'}
            </p>
            <span />
          </div>

          <ul className={`event__cd-grid${cd.isReady ? '' : ' event__cd-grid--pending'}`}>
            {units.map((u) => (
              <li key={u.label} className="event__cd-item">
                <span className="event__cd-num">{u.value}</span>
                <span className="event__cd-label">{u.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
