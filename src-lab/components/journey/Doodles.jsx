import { useEffect, useRef, useState } from 'react';

/*
 * Doodle line-art untuk tema perjalanan. Semua digambar dari kode, warna lewat currentColor.
 * Sesuai aturan performa lab: animasi dikerjakan pada pembungkus HTML, bukan di dalam <svg>.
 */

const HEART = 'M12 20.5s-7.3-4.4-9.4-9C1.1 8.2 3 4.6 6.5 4.6c2.2 0 3.9 1.3 5.5 3.3 1.6-2 3.3-3.3 5.5-3.3 3.5 0 5.4 3.6 3.9 6.9-2.1 4.6-9.4 9-9.4 9z';

export function Heart({ className, solid = true }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d={HEART} fill={solid ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** Pesawat tampak atas (moncong ke kanan-atas, -45°). */
export function Plane({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

export function PaperPlane({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M2.5 11 21 3.5 15.5 20.5l-3.8-6.7L2.5 11z" />
      <path d="M11.7 13.8 21 3.5" />
    </svg>
  );
}

export function Pin({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 10c0 4.6-5.2 9.4-6.6 10.6a.6.6 0 0 1-.8 0C10.2 19.4 5 14.6 5 10a7 7 0 0 1 14 0z" fill="rgb(255 255 255 / .6)" />
      <circle cx="12" cy="10" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Dua pin dihubungkan garis putus-putus dan hati kecil (pemisah antar blok teks). */
export function PinLink({ className }) {
  return (
    <div className={`pin-link ${className ?? ''}`} aria-hidden="true">
      <Pin className="pin-link-pin" />
      <svg className="pin-link-line" viewBox="0 0 120 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path className="j-dash" d="M4 14c14-10 26 6 40 0" strokeDasharray="3 4" />
        <path d="M60 19s-6-3.6-7.6-7.2c-1-2.4.4-5 3-5 1.8 0 3.2 1 4.6 2.6 1.4-1.6 2.8-2.6 4.6-2.6 2.6 0 4 2.6 3 5C66 15.4 60 19 60 19z" />
        <path className="j-dash" d="M76 14c14 6 26-10 40 0" strokeDasharray="3 4" />
      </svg>
      <Pin className="pin-link-pin" />
    </div>
  );
}

export function Rings({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 64" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle className="j-draw" cx="28" cy="40" r="17" />
      <circle className="j-draw" cx="28" cy="40" r="13.5" strokeWidth="1.2" />
      <circle className="j-draw" cx="48" cy="40" r="17" />
      <circle className="j-draw" cx="48" cy="40" r="13.5" strokeWidth="1.2" />
      <path className="j-draw" d="M22 20 28 13l6 7-6 6-6-6zM22 20h12M28 13l-2 7 2 6 2-6-2-7" strokeWidth="1.4" />
      <path className="j-draw" d="M58 10l2-4M64 14l4-2M62 6l1-3" strokeWidth="1.4" />
      <path d="M68 25s-3-1.8-3.8-3.6c-.5-1.2.2-2.5 1.5-2.5.9 0 1.6.5 2.3 1.3.7-.8 1.4-1.3 2.3-1.3 1.3 0 2 1.3 1.5 2.5C71 23.2 68 25 68 25z" strokeWidth="1.2" />
    </svg>
  );
}

/** Bola dunia dengan pesawat yang mengorbit (lambang di atas kartu mempelai). */
export function Globe({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="32" cy="32" r="18" fill="var(--j-paper)" />
      <ellipse cx="32" cy="32" rx="8" ry="18" />
      <path d="M14 32h36M17 23h30M17 41h30" />
      <path d="M8 40c6 10 30 14 46-6" strokeDasharray="2.5 3.5" />
      <g transform="translate(46 12) rotate(20)">
        <path d="M0 6 12 0 9 12 6.5 7.5 0 6z" fill="var(--j-paper)" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Cap pos bulat dengan teks melingkar dan garis gelombang pembatal perangko. */
export function Postmark({ className, label = 'ALYA ♥ RAKA ·', year = '2027' }) {
  const id = useRef(`pm-${Math.random().toString(36).slice(2, 8)}`).current;
  return (
    <svg className={className} viewBox="0 0 150 80" aria-hidden="true" fill="none" stroke="currentColor">
      <defs>
        <path id={id} d="M40 64a24 24 0 1 1 0-48 24 24 0 1 1 0 48" />
      </defs>
      <circle cx="40" cy="40" r="33" strokeWidth="2" />
      <circle cx="40" cy="40" r="19" strokeWidth="1.2" />
      <text fontSize="7.5" fontWeight="700" letterSpacing="1.2" fill="currentColor" stroke="none" fontFamily="Quicksand, sans-serif">
        <textPath href={`#${id}`} startOffset="4%">{label}</textPath>
      </text>
      <text x="40" y="38" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor" stroke="none" fontFamily="Quicksand, sans-serif">17 JUL</text>
      <text x="40" y="48" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor" stroke="none" fontFamily="Quicksand, sans-serif">{year}</text>
      <path d="M80 24c8-6 14 6 22 0s14 6 22 0 14 6 22 0M80 40c8-6 14 6 22 0s14 6 22 0 14 6 22 0M80 56c8-6 14 6 22 0s14 6 22 0 14 6 22 0" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Pita di atas kartu ayat. */
export function Bow({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 60" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path className="j-draw" d="M50 22C38 6 18 4 20 18c1.5 9 18 10 30 4z" />
      <path className="j-draw" d="M50 22c12-16 32-18 30-4-1.5 9-18 10-30 4z" />
      <path className="j-draw" d="M47 24c-8 10-18 22-26 32M53 24c8 10 18 22 26 32" />
      <ellipse cx="50" cy="22" rx="5" ry="4.5" fill="var(--j-paper)" />
    </svg>
  );
}

/** Gembok hati (dua, saling mengait). */
export function Padlocks({ className }) {
  return (
    <svg className={className} viewBox="0 0 70 60" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 26v-7a8 8 0 0 1 16 0v7" />
      <path d="M22 55s-14-8-17-16c-2-5 1-11 7-11 4 0 7 2.5 10 6 3-3.5 6-6 10-6 6 0 9 6 7 11-3 8-17 16-17 16z" fill="var(--j-paper)" />
      <path d="M22 40v6" />
      <circle cx="22" cy="39" r="2" fill="currentColor" stroke="none" />
      <g transform="translate(26 -4) rotate(18 22 30)">
        <path d="M14 26v-7a8 8 0 0 1 16 0v7" />
        <path d="M22 55s-14-8-17-16c-2-5 1-11 7-11 4 0 7 2.5 10 6 3-3.5 6-6 10-6 6 0 9 6 7 11-3 8-17 16-17 16z" fill="var(--j-paper)" />
        <circle cx="22" cy="40" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/** Perangko bergerigi berisi foto. */
export function Stamp({ src, alt, value = '17', className }) {
  return (
    <figure className={`stamp ${className ?? ''}`}>
      <div className="stamp-paper">
        <div className="stamp-photo"><img src={src} alt={alt} loading="lazy" decoding="async" /></div>
        <figcaption className="stamp-foot">
          <span>{alt}</span>
          <b>{value}</b>
        </figcaption>
      </div>
    </figure>
  );
}

/* ---------- Bingkai bergelombang (seperti digambar tangan) ---------- */

function wavyPath(w, h, amp, wave, inset) {
  const x0 = inset, y0 = inset, x1 = w - inset, y1 = h - inset;
  let d = `M${x0.toFixed(1)} ${y0.toFixed(1)}`;
  const edge = (ax, ay, bx, by, nx, ny) => {
    const len = Math.hypot(bx - ax, by - ay);
    const n = Math.max(2, Math.round(len / wave));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const mx = ax + (bx - ax) * (t0 + t1) / 2;
      const my = ay + (by - ay) * (t0 + t1) / 2;
      const s = i % 2 ? 1 : -1;
      const cx = mx + nx * amp * 2 * s;
      const cy = my + ny * amp * 2 * s;
      const ex = ax + (bx - ax) * t1;
      const ey = ay + (by - ay) * t1;
      d += ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    }
  };
  edge(x0, y0, x1, y0, 0, -1);
  edge(x1, y0, x1, y1, 1, 0);
  edge(x1, y1, x0, y1, 0, 1);
  edge(x0, y1, x0, y0, -1, 0);
  return `${d} Z`;
}

/**
 * Kartu dengan garis tepi bergelombang. Path dihitung dari ukuran layout lewat ResizeObserver
 * (bukan window.resize, lihat aturan performa §8).
 */
export function WavyFrame({ as: Tag = 'div', className, children, amp = 3.2, wave = 22, stroke = 3, fill, ...rest }) {
  const ref = useRef(null);
  const [size, setSize] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => {
      const w = el.offsetWidth, h = el.offsetHeight;
      setSize((s) => (s && Math.abs(s.w - w) < 1 && Math.abs(s.h - h) < 1 ? s : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const pad = amp * 2 + stroke;
  return (
    <Tag ref={ref} className={`wavy ${className ?? ''}`} {...rest}>
      {size && (
        <svg className="wavy-line" width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
          <path
            className="wavy-path"
            d={wavyPath(size.w, size.h, amp, wave, pad)}
            fill={fill ?? 'none'}
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinejoin="round"
          />
        </svg>
      )}
      <div className="wavy-body">{children}</div>
    </Tag>
  );
}

/** Hati kecil yang melayang di latar (dekor). */
export function FloatHearts({ items }) {
  return items.map(([x, y, s, solid, delay], i) => (
    <span
      key={i}
      className="float-heart"
      aria-hidden="true"
      style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${delay ?? i * 0.7}s` }}
    >
      <Heart solid={solid} />
    </span>
  ));
}
