/** Hand-drawn style line plants. Stroke follows currentColor so they work on both themes. */
export function PlantArt({ kind }: { kind: 'orchid' | 'pitcher' | 'monstera' }) {
  const pot = (
    <g>
      <path d="M30 86h40l-5 26H35z" />
      <path d="M27 86h46" strokeWidth="2.4" />
    </g>
  )
  return (
    <svg viewBox="0 0 100 116" className="plant" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {kind === 'orchid' && (
        <g>
          <path d="M50 86C49 64 52 44 60 26" />
          <path d="M50 86c-8-4-18-3-24 2 7 4 17 4 24-2z" />
          <path d="M50 86c8-5 19-5 25 0-7 5-18 5-25 0z" />
          {[
            [60, 26],
            [67, 36],
            [56, 42],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M0 0c-6-6-6-12 0-12s6 6 0 12z" />
              <path d="M0 0c6-6 12-6 12 0S6 6 0 0z" />
              <path d="M0 0c-6 6-12 6-12 0s6-6 12 0z" />
              <path d="M0 0c-3 6-1 10 0 12 1-2 3-6 0-12z" />
              <circle r="1.6" fill="currentColor" />
            </g>
          ))}
        </g>
      )}
      {kind === 'pitcher' && (
        <g>
          <path d="M50 86c0-14-3-24-12-32" />
          <path d="M50 86c1-16 6-28 16-36" />
          <path d="M38 54c-12-3-20 2-22 10 9 2 18-2 22-10z" />
          <path d="M66 50c10-6 20-3 24 4-9 4-19 2-24-4z" />
          <path d="M38 54c-4 8-4 16 2 22" />
          <path d="M30 74c-2-8 2-14 8-14s10 6 8 14c-1 6-4 9-8 9s-7-3-8-9z" />
          <path d="M30 63c5-3 11-3 16 0" />
          <path d="M66 50c6 6 7 12 4 18" />
          <path d="M62 80c-2-7 1-12 6-12s8 5 7 12c-1 4-3 7-6 7s-6-3-7-7z" />
          <path d="M62 71c4-2 9-2 13 0" />
        </g>
      )}
      {kind === 'monstera' && (
        <g>
          <path d="M50 86c-2-18-8-30-20-40" />
          <path d="M50 86c2-20 10-34 24-44" />
          <path d="M50 86V40" />
          <path d="M30 46c-14-2-22 8-20 20 12 2 22-6 20-20z" />
          <path d="M74 42c12-6 22 2 22 14-12 4-22-2-22-14z" />
          <path d="M50 40c-10-10-6-24 0-28 6 4 10 18 0 28z" />
          <ellipse cx="20" cy="56" rx="2" ry="3.4" transform="rotate(40 20 56)" />
          <ellipse cx="85" cy="51" rx="2" ry="3.4" transform="rotate(-40 85 51)" />
          <ellipse cx="50" cy="26" rx="1.6" ry="3.6" />
        </g>
      )}
      {pot}
    </svg>
  )
}
