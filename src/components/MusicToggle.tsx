import './MusicToggle.css';

interface Props {
  isPlaying: boolean;
  onToggle: () => void;
  hidden?: boolean;
}

/** Tombol musik melayang — pojok kanan atas, gaya seal emas. */
export default function MusicToggle({ isPlaying, onToggle, hidden = false }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`music-toggle${hidden ? ' music-toggle--hidden' : ''}`}
      aria-label={isPlaying ? 'Matikan musik' : 'Putar musik'}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          d="M9 18V6l10-2v12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="7" cy="18" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17" cy="16" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className="music-toggle__ring" aria-hidden="true" />
      {isPlaying && <span className="music-toggle__eq" aria-hidden="true" />}
    </button>
  );
}
