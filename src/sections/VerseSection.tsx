import CornerOrnament from '../components/ornaments/CornerOrnament';
import { useReveal } from '../hooks/useReveal';
import './VerseSection.css';

export default function VerseSection() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section className="verse" aria-label="Ayat dan salam">
      <div className="verse__bg" />
      <div className="verse__pattern" />

      <CornerOrnament className="verse__corner verse__corner--tl" />
      <CornerOrnament className="verse__corner verse__corner--tr" flipped />

      <div className="verse__inner section__inner" ref={reveal.register}>
        <div className="verse__frame reveal">
          <span className="verse__ornament verse__ornament--top" aria-hidden="true">
            <svg viewBox="0 0 80 40" width="80" height="40" fill="none">
              <path
                d="M40 4c-6 6-14 10-24 12 10 2 18 6 24 12 6-6 14-10 24-12-10-2-18-6-24-12z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <circle cx="40" cy="16" r="3" stroke="currentColor" strokeWidth="1" />
            </svg>
          </span>

          <p className="verse__arabic" lang="ar" dir="rtl">
            وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ
          </p>

          <p className="verse__translation">
            “Dan sungguh, telah Kami mudahkan Al-Qur’an untuk peringatan,
            maka adakah orang yang mau mengambil pelajaran?”
          </p>
          <p className="verse__source">QS. Al-Qamar: 17</p>

          <div className="divider verse__divider">
            <span className="divider__diamond" />
          </div>

          <p className="verse__salam">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan
            acara syukuran khitanan putra-putri kami.
          </p>

          <p className="verse__hadith">
            “Setiap anak dilahirkan dalam keadaan fitrah…”
          </p>
          <p className="verse__source">HR. Bukhari &amp; Muslim</p>

          <span className="verse__ornament verse__ornament--bottom" aria-hidden="true">
            <svg viewBox="0 0 120 24" width="120" height="24" fill="none">
              <path
                d="M4 12h34M82 12h34"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path
                d="M60 3l6 9-6 9-6-9z"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <circle cx="46" cy="12" r="2" fill="currentColor" />
              <circle cx="74" cy="12" r="2" fill="currentColor" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
