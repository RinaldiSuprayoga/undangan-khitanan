interface Props {
  className?: string;
  stroke?: string;
  flipped?: boolean;
}

/** Ornamen sudut arabesque — dipakai di cover, closing, dan frame section. */
export default function CornerOrnament({ className = '', stroke = 'currentColor', flipped = false }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={flipped ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M4 116V52C4 25.5 25.5 4 52 4h64"
        stroke={stroke}
        strokeWidth="1.4"
      />
      <path
        d="M16 116V56C16 34.5 33.5 17 55 17h61"
        stroke={stroke}
        strokeWidth="0.8"
        opacity="0.6"
      />
      {/* floral curl */}
      <path
        d="M16 84c14-2 26-10 32-24 5-12 4-24-2-32"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M48 28c6 4 14 5 22 3M48 28c3 7 3 15-1 22"
        stroke={stroke}
        strokeWidth="1"
      />
      <circle cx="48" cy="28" r="3.2" stroke={stroke} strokeWidth="1" />
      <path
        d="M28 68c6 1 11 5 14 11M28 68c1 6 4 11 9 14"
        stroke={stroke}
        strokeWidth="0.9"
        opacity="0.8"
      />
      <circle cx="28" cy="68" r="2.4" stroke={stroke} strokeWidth="0.9" />
      {/* small diamond */}
      <path d="M74 6l5 5-5 5-5-5z" stroke={stroke} strokeWidth="0.9" />
      <path d="M6 74l5 5-5 5-5-5z" stroke={stroke} strokeWidth="0.9" opacity="0" />
    </svg>
  );
}
