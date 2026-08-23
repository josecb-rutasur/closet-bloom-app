export default function Sprig({ color = '#575527', className = '' }) {
  return (
    <svg viewBox="0 0 120 24" className={className} style={{ width: 96, height: 20 }}>
      <path d="M2 12 H118" stroke={color} strokeWidth="1" opacity="0.5" />
      <g stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round">
        <path d="M60 12 C 55 4, 47 2, 42 6 C 47 8, 52 10, 60 12" />
        <path d="M60 12 C 65 4, 73 2, 78 6 C 73 8, 68 10, 60 12" />
        <path d="M60 12 C 56 18, 49 21, 44 18 C 49 15, 54 13, 60 12" />
        <path d="M60 12 C 64 18, 71 21, 76 18 C 71 15, 66 13, 60 12" />
        <circle cx="60" cy="12" r="1.6" fill={color} />
      </g>
    </svg>
  );
}
