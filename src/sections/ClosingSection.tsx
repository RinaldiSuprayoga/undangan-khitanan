import { event } from '../data/event';
import { useReveal } from '../hooks/useReveal';
import CornerOrnament from '../components/ornaments/CornerOrnament';
import './ClosingSection.css';

export default function ClosingSection() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section className="closing" id="penutup" aria-label="Penutup undangan">
      <div className="closing__bg" />
      <div className="pattern-geo" aria-hidden="true" />
      <div className="closing__arch" aria-hidden="true" />

      <CornerOrnament className="closing__corner closing__corner--tl" />
      <CornerOrnament className="closing__corner closing__corner--br" flipped />

      <div className="closing__inner section__inner" ref={reveal.register}>
        <div className="closing__orn reveal">
          <span className="closing__line" />
          <span className="closing__diamond" />
          <span className="closing__line" />
        </div>

        <p className="closing__salam-ar reveal" style={{ transitionDelay: '100ms' }} lang="ar" dir="rtl">
          وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ
        </p>
        <p className="closing__salam reveal" style={{ transitionDelay: '160ms' }}>
          Wassalamu’alaikum Warahmatullahi Wabarakatuh
        </p>

        <h2 className="closing__title reveal" style={{ transitionDelay: '220ms' }}>
          Terima <em>Kasih</em>
        </h2>

        <p className="closing__text reveal" style={{ transitionDelay: '300ms' }}>
          Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu
          kepada putra-putri kami.
        </p>

        <div className="closing__sign reveal" style={{ transitionDelay: '380ms' }}>
          <span className="closing__sign-label">Hormat kami</span>
          <span className="closing__sign-family">{event.family}</span>
          <span className="closing__sign-event">{event.title}</span>
        </div>
      </div>
    </section>
  );
}
