interface Props {
  className?: string;
  stroke?: string;
  /** Regangkan lengkung mengikuti wadah (stroke tetap seragam via CSS) */
  stretch?: boolean;
}

/** Lengkung Islami (pointed arch) — pembingkai utama komposisi. */
export default function ArchFrame({ className = '', stroke = 'currentColor', stretch = false }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 420"
      fill="none"
      preserveAspectRatio={stretch ? 'none' : 'xMidYMid meet'}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 410V170C20 92.7 82.7 30 160 30h-20C62.7 30 0 92.7 0 170v240"
        transform="translate(10 0)"
        stroke={stroke}
        strokeWidth="1.4"
        opacity="0.0"
      />
      {/* Outer arch */}
      <path
        d="M25 415V168C25 93 86 32 150 32s125 61 125 136v247"
        stroke={stroke}
        strokeWidth="1.6"
      />
      {/* Inner arch */}
      <path
        d="M45 415V172C45 105 92 52 150 52s105 53 105 120v243"
        stroke={stroke}
        strokeWidth="0.9"
        opacity="0.55"
      />
      {/* Keystone ornament */}
      <path
        className="arch-keystone"
        d="M150 18l7 12 13 4-8 11 3 13-15-6-15 6 3-13-8-11 13-4z"
        stroke={stroke}
        strokeWidth="1"
        fill="none"
      />
      {/* Base line */}
      <path d="M25 415h250" stroke={stroke} strokeWidth="1.6" />
      <path d="M45 405h210" stroke={stroke} strokeWidth="0.7" opacity="0.5" />
    </svg>
  );
}
