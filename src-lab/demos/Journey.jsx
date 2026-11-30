import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, SplitText, reduceMotion } from '../lib/gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useFontsReady } from '../lib/useFontsReady';
import {
  Heart, Plane, PaperPlane, Pin, PinLink, Rings, Globe, Postmark, Bow, Padlocks,
  Stamp, WavyFrame, FloatHearts,
} from '../components/journey/Doodles';
import brideWindow from '../assets/journey/bride-window.svg';
import groomWindow from '../assets/journey/groom-window.svg';
import pinkyHands from '../assets/journey/pinky-hands.svg';
import { WEDDING, COUPLE, VERSE, STORY, EVENTS, GIFT, SAMPLE_WISHES } from '../data/journey';
import './journey.css';

gsap.registerPlugin(MotionPathPlugin);

const [BRIDE, GROOM] = COUPLE;

/* ---------- utilitas kecil ---------- */

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* tidak didukung */ }
    ta.remove();
  }
}

function CopyButton({ text, label = 'Salin', className }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return undefined;
    const t = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <button type="button" className={`j-chip ${done ? 'is-done' : ''} ${className ?? ''}`} onClick={() => copyText(text).then(() => setDone(true))}>
      {done ? 'Tersalin ✓' : label}
    </button>
  );
}

/** Garis rute putus-putus + pesawat kertas sebagai pemisah antar section. */
function RouteDivider({ flip = false }) {
  return (
    <div className={`route-div ${flip ? 'is-flip' : ''}`} aria-hidden="true" data-rv>
      <svg viewBox="0 0 220 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 5">
        <path d="M4 30c30-26 60 10 92-6s50-20 70-4" />
      </svg>
      <PaperPlane className="route-div-plane" />
    </div>
  );
}

/* ---------- musik ---------- */

function useAudioState(audioRef) {
  const [state, setState] = useState({ t: 0, d: 0 });
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return undefined;
    let last = 0;
    const onTime = () => {
      const now = performance.now();
      if (now - last < 250) return; // cukup 4x per detik
      last = now;
      setState({ t: a.currentTime, d: a.duration || 0 });
    };
    const onMeta = () => setState({ t: a.currentTime, d: a.duration || 0 });
    a.addEventListener('timeupdate', onTime);
    a.addEventListener('loadedmetadata', onMeta);
    return () => {
      a.removeEventListener('timeupdate', onTime);
      a.removeEventListener('loadedmetadata', onMeta);
    };
  }, [audioRef]);
  return state;
}

const fmt = (s) => {
  if (!Number.isFinite(s) || s <= 0) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

function MusicCard({ audioRef, playing, onToggle }) {
  const { t, d } = useAudioState(audioRef);
  const [liked, setLiked] = useState(false);
  const pct = d ? (t / d) * 100 : 0;
  const seek = (dir) => {
    const a = audioRef.current;
    if (!a) return;
    a.currentTime = dir < 0 ? 0 : Math.min((a.duration || 0) - 1, a.currentTime + 15);
  };
  return (
    <div className="player" data-rv>
      <div className="player-meta">
        <b>{WEDDING.musicTitle}</b>
        <span>{WEDDING.musicArtist}</span>
      </div>
      <div className="player-bar">
        <span>{fmt(t)}</span>
        <i><em style={{ transform: `scaleX(${pct / 100})` }} /></i>
        <span>{fmt(d)}</span>
      </div>
      <div className="player-ctrl">
        <button type="button" aria-label="Suka" className={`player-like ${liked ? 'is-on' : ''}`} onClick={() => setLiked((v) => !v)}>
          <Heart solid={liked} />
        </button>
        <button type="button" aria-label="Ulang dari awal" onClick={() => seek(-1)}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
        </button>
        <button type="button" className="player-main" aria-label={playing ? 'Jeda' : 'Putar'} onClick={onToggle}>
          {playing
            ? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
            : <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}
        </button>
        <button type="button" aria-label="Maju 15 detik" onClick={() => seek(1)}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
        </button>
        <span className="player-plus" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></svg>
        </span>
      </div>
      <p className="player-hint">{playing ? 'sedang diputar ♪' : 'ketuk untuk memutar'}</p>
    </div>
  );
}

/* ---------- save the date ---------- */

function Countdown() {
  const target = useMemo(() => new Date(WEDDING.dateISO).getTime(), []);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = Math.max(0, target - now);
  const parts = [
    ['Hari', Math.floor(left / 864e5)],
    ['Jam', Math.floor(left / 36e5) % 24],
    ['Menit', Math.floor(left / 6e4) % 60],
    ['Detik', Math.floor(left / 1e3) % 60],
  ];
  return (
    <div className="count" data-rv>
      {parts.map(([k, v]) => (
        <div key={k} className="count-cell">
          <b>{String(v).padStart(2, '0')}</b>
          <span>{k}</span>
        </div>
      ))}
    </div>
  );
}

function Calendar() {
  const { year, monthIndex, day, monthName } = WEDDING;
  const first = new Date(year, monthIndex, 1).getDay();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (
    <div className="cal" data-rv>
      <p className="cal-month">{monthName} {year}</p>
      <div className="cal-grid">
        {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((d) => <span key={d} className="cal-dow">{d}</span>)}
        {cells.map((n, i) => (
          <span key={i} className={`cal-day ${n === day ? 'is-date' : ''}`}>
            {n}
            {n === day && (
              <svg className="cal-heart" viewBox="0 0 44 40" aria-hidden="true">
                <path d="M22 37C12 30 3 23 3.5 13.5 4 6.5 10 3 15 4.5c3.4 1 5.6 3.6 7 6 1.4-2.4 3.6-5 7-6 5-1.5 11 2 11.5 9C41 23 32 30 22 37z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- RSVP (versi lab: hanya tersimpan di browser ini) ---------- */

const WISH_KEY = 'lab_journey_wishes';
const WISH_PAGE = 3;

function Wishes({ guest }) {
  const [name, setName] = useState(guest);
  const [att, setAtt] = useState('Hadir');
  const [count, setCount] = useState('1');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);
  const [shown, setShown] = useState(WISH_PAGE);
  const [list, setList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
      return [...saved, ...SAMPLE_WISHES];
    } catch {
      return SAMPLE_WISHES;
    }
  });

  // tinggi section berubah karena aksi user (bukan saat scroll) → posisi trigger di bawahnya dihitung ulang
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [list.length, shown, att]);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !msg.trim()) return;
    const wish = { name: name.trim(), attendance: att, guests: att === 'Hadir' ? Number(count) : 0, message: msg.trim(), time: 'Baru saja' };
    const mine = [wish, ...list.filter((w) => !SAMPLE_WISHES.includes(w))];
    try { localStorage.setItem(WISH_KEY, JSON.stringify(mine)); } catch { /* penyimpanan penuh/diblokir */ }
    setList([wish, ...list]);
    setMsg('');
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <>
      <WavyFrame as="form" className="rsvp" amp={2.6} wave={20} stroke={2.4} onSubmit={submit} data-rv>
        <div className="rsvp-stamp" aria-hidden="true"><Heart /></div>
        <label className="rsvp-field">
          <span>Nama</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama lengkap" required />
        </label>
        <div className="rsvp-field">
          <span>Kehadiran</span>
          <div className="rsvp-opts" role="radiogroup" aria-label="Kehadiran">
            {[['Hadir', 'Insya Allah hadir'], ['Tidak Hadir', 'Berhalangan']].map(([v, t]) => (
              <button key={v} type="button" role="radio" aria-checked={att === v} className={att === v ? 'is-on' : ''} onClick={() => setAtt(v)}>{t}</button>
            ))}
          </div>
        </div>
        {att === 'Hadir' && (
          <div className="rsvp-field">
            <span>Jumlah tamu</span>
            <div className="rsvp-opts" role="radiogroup" aria-label="Jumlah tamu">
              {['1', '2'].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={count === n} className={count === n ? 'is-on' : ''} onClick={() => setCount(n)}>{n} orang</button>
              ))}
            </div>
          </div>
        )}
        <label className="rsvp-field">
          <span>Doa &amp; ucapan</span>
          <textarea rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tuliskan doa restu untuk kami" required />
        </label>
        <button type="submit" className="j-btn j-btn-solid">Kirim Ucapan</button>
        {sent && <p className="rsvp-ok" role="status">Terima kasih! Ucapanmu sudah terkirim ♥</p>}
        <p className="rsvp-note">Versi lab: ucapan hanya tersimpan di browser ini, tidak dikirim ke undangan asli.</p>
      </WavyFrame>

      <ol className="wish-list">
        {list.slice(0, shown).map((w, i) => (
          <li key={`${w.name}-${i}`} className="wish" data-rv>
            <div className="wish-head">
              <b>{w.name}</b>
              <span className={w.attendance === 'Hadir' ? 'is-yes' : ''}>{w.attendance === 'Hadir' ? 'Hadir' : 'Berhalangan'}</span>
            </div>
            <p>{w.message}</p>
            <time>{w.time}</time>
          </li>
        ))}
      </ol>
      {list.length > shown && (
        <button type="button" className="j-btn j-btn-ghost wish-more" onClick={() => setShown((n) => n + 4)}>
          Lihat ucapan lainnya ({list.length - shown})
        </button>
      )}
    </>
  );
}

/* ---------- pemilih font judul (untuk mencoba di HP) ---------- */

const FONTS = [
  { id: 'playpen', name: 'Playpen Sans', family: 'Playpen Sans', note: 'tulisan tangan' },
  { id: 'fredoka', name: 'Fredoka', family: 'Fredoka', note: 'bulat & ramah' },
  { id: 'grandstander', name: 'Grandstander', family: 'Grandstander', note: 'jenaka' },
  { id: 'baloo', name: 'Baloo 2', family: 'Baloo 2', note: 'bulat tebal' },
];
const FONT_KEY = 'lab_journey_font';

function useJourneyFont() {
  const [font, setFont] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('font');
    const saved = (() => { try { return localStorage.getItem(FONT_KEY); } catch { return null; } })();
    return FONTS.find((f) => f.id === q || f.id === saved)?.id ?? FONTS[0].id;
  });
  const choose = useCallback((id) => {
    setFont(id);
    try { localStorage.setItem(FONT_KEY, id); } catch { /* diblokir */ }
    // tinggi teks berubah → posisi trigger & rute love story dihitung ulang setelah font termuat
    const f = FONTS.find((x) => x.id === id);
    document.fonts?.load(`600 24px "${f.family}"`).finally(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
  }, []);
  return [font, choose];
}

function FontPicker({ font, onChoose }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`fontpick ${open ? 'is-open' : ''}`}>
      <button type="button" className="fontpick-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Pilih font judul">Aa</button>
      {open && (
        <div className="fontpick-panel" role="radiogroup" aria-label="Font judul">
          <p>Font judul</p>
          {FONTS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="radio"
              aria-checked={font === f.id}
              className={font === f.id ? 'is-on' : ''}
              style={{ fontFamily: `'${f.family}'` }}
              onClick={() => onChoose(f.id)}
            >
              {f.name}<small>{f.note}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- halaman ---------- */

export default function Journey({ guest }) {
  const root = useRef(null);
  const audioRef = useRef(null);
  const storyRef = useRef(null);
  const routeSvgRef = useRef(null);
  const routePathRef = useRef(null);
  const planeRef = useRef(null);
  const fonts = useFontsReady();
  const [opened, setOpened] = useState(false);
  const [coverGone, setCoverGone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [font, chooseFont] = useJourneyFont();
  const guestName = guest;

  // Latar halaman krem + kunci scroll selama cover tampil
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('j-route');
    return () => html.classList.remove('j-route', 'j-locked');
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('j-locked', !opened);
  }, [opened]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return undefined;
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    a.addEventListener('play', on);
    a.addEventListener('pause', off);
    return () => { a.removeEventListener('play', on); a.removeEventListener('pause', off); a.pause(); };
  }, []);

  const toggleMusic = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }, []);

  /* ----- intro cover ----- */
  useGSAP(() => {
    if (!fonts) return;
    if (reduceMotion()) { gsap.set('.cv-inner', { autoAlpha: 1 }); return; }
    const split = SplitText.create('.cv-title', { type: 'words,chars' });
    const tl = gsap.timeline({ delay: 0.15 });
    tl.set('.cv-inner', { autoAlpha: 1 })
      .from('.cv-arc', { autoAlpha: 0, y: 14, duration: 0.8, ease: 'power2.out' })
      .from(split.chars, { autoAlpha: 0, duration: 0.01, stagger: 0.075 }, '-=0.3')
      .from('.cv-win', { y: 40, scale: 0.85, autoAlpha: 0, duration: 1, stagger: 0.2, ease: 'back.out(1.6)' }, 0.5)
      .from('.cv-pin', { y: -14, scale: 0, duration: 0.5, stagger: 0.15, ease: 'back.out(3)' }, 1.3)
      .fromTo('.cv-clip', { attr: { x: 146, width: 0 } }, { attr: { width: 70 }, duration: 1.3, ease: 'power1.inOut' }, 1.5)
      .fromTo('.cv-plane', { autoAlpha: 0 }, {
        autoAlpha: 1, duration: 1.3, ease: 'power1.inOut',
        // pesawat kertas moncongnya ke kanan-atas (-40°)
        motionPath: { path: '.cv-route-path', align: '.cv-route-path', alignOrigin: [0.5, 0.5], autoRotate: 40 },
      }, 1.5)
      .from('.cv-heart', { scale: 0, duration: 0.6, ease: 'back.out(3)' }, 2.2)
      .from('.cv-names, .cv-date, .cv-guest, .cv-open', { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, 2.2);
  }, { scope: root, dependencies: [fonts] });

  const open = () => {
    window.scrollTo(0, 0);
    audioRef.current?.play().catch(() => {});
    setOpened(true);
    gsap.to('.cv', {
      yPercent: -100, duration: reduceMotion() ? 0.01 : 1.1, ease: 'power3.inOut',
      onComplete: () => setCoverGone(true),
    });
  };

  /* ----- animasi isi halaman (dibuat saat undangan dibuka) ----- */
  useGSAP(() => {
    if (!fonts || !opened || reduceMotion()) return;
    const q = (sel) => gsap.utils.toArray(sel, root.current);

    gsap.set(q('[data-rv]'), { autoAlpha: 0, y: 26 });
    ScrollTrigger.batch(q('[data-rv]'), {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', overwrite: true }),
    });

    // garis doodle tergambar
    q('.j-drawable').forEach((svg) => {
      gsap.from(svg.querySelectorAll('.j-draw'), {
        drawSVG: 0, duration: 1.4, stagger: { amount: 0.5 }, ease: 'power1.inOut',
        scrollTrigger: { trigger: svg, start: 'top 88%', once: true },
      });
    });

    // benang merah bersimpul hati: mengikuti scroll
    gsap.fromTo('.knot-thread', { drawSVG: 0 }, {
      drawSVG: '100%', ease: 'none',
      scrollTrigger: { trigger: '.knot', start: 'top 85%', end: 'center 55%', scrub: 0.5 },
    });

    // perangko jatuh & cap pos "dihentakkan"
    q('.stamp').forEach((el, i) => {
      gsap.from(el, {
        y: 60, rotation: i % 2 ? 18 : -18, scale: 0.8, autoAlpha: 0, duration: 1.1, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
    q('.pm-wrap').forEach((el) => {
      gsap.from(el, {
        scale: 1.9, autoAlpha: 0, rotation: -25, duration: 0.45, ease: 'power3.in',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });

    // hati di tanggal pernikahan
    gsap.from('.cal-heart path', {
      drawSVG: 0, duration: 1.1, ease: 'power2.inOut',
      scrollTrigger: { trigger: '.cal', start: 'top 70%', once: true },
    });

    // boarding pass meluncur dari kiri/kanan
    q('.pass').forEach((el, i) => {
      gsap.from(el, {
        x: i % 2 ? 80 : -80, rotation: i % 2 ? 5 : -5, autoAlpha: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, { scope: root, dependencies: [fonts, opened] });

  /* ----- rute love story: path dihitung dari layout, pesawat mengikuti scroll ----- */
  useEffect(() => {
    if (!opened) return undefined;
    const box = storyRef.current;
    const svg = routeSvgRef.current;
    const path = routePathRef.current;
    const plane = planeRef.current;
    const heart = box?.querySelector('.story-heart');
    if (!box || !svg || !path || !plane || !heart) return undefined;
    let tween = null;
    let lastW = 0, lastH = 0;

    const offsetIn = (el) => {
      let x = el.offsetWidth / 2, y = el.offsetHeight / 2;
      for (let n = el; n && n !== box; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      return { x, y };
    };

    const build = () => {
      const w = box.offsetWidth, h = box.offsetHeight;
      if (Math.abs(w - lastW) < 1 && Math.abs(h - lastH) < 1) return;
      lastW = w; lastH = h;
      // Titik rute: pin tiap cerita (masuk tegak lurus) + titik "menyeberang" di sela antar cerita
      // (masuk mendatar), sehingga garis turun di sisi kosong dan menyeberang di celah, tidak menabrak teks.
      // Ujungnya hati "Finally, together", didatangi dari samping.
      const stops = [...box.querySelectorAll('.stop')];
      const pts = [{ x: w / 2, y: 0, t: 'v' }];
      stops.forEach((st, i) => {
        pts.push({ ...offsetIn(st.querySelector('.stop-pin')), t: 'v' });
        const next = stops[i + 1];
        if (next) pts.push({ x: w / 2, y: (st.offsetTop + st.offsetHeight + next.offsetTop) / 2, t: 'h' });
      });
      pts.push({ ...offsetIn(heart), t: 'h' });
      const k = 0.62;
      let d = `M${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        const dx = b.x - a.x, dy = b.y - a.y;
        const c1 = a.t === 'v' ? [a.x, a.y + dy * k] : [a.x + dx * k, a.y];
        const c2 = b.t === 'v' ? [b.x, b.y - dy * k] : [b.x - dx * k, b.y];
        d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${b.x} ${b.y}`;
      }
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('width', w);
      svg.setAttribute('height', h);
      path.setAttribute('d', d);

      tween?.scrollTrigger?.kill();
      tween?.kill();
      if (reduceMotion()) return;
      tween = gsap.to(plane, {
        ease: 'none',
        immediateRender: true,
        motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: 45 },
        // pesawat tiba di hati saat hati berada di 60% tinggi layar, lalu "mendarat" (hati berdenyut)
        scrollTrigger: {
          trigger: box, start: 'top 65%', endTrigger: heart, end: 'center 60%', scrub: 0.6,
          onUpdate: (self) => box.classList.toggle('is-landed', self.progress > 0.98),
        },
      });
    };

    const ro = new ResizeObserver(build);
    ro.observe(box);
    document.fonts?.addEventListener?.('loadingdone', build);
    return () => {
      ro.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', build);
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [opened]);

  return (
    <div className="journey" data-font={font} ref={root}>
      <FontPicker font={font} onChoose={chooseFont} />
      <audio ref={audioRef} src={WEDDING.music} preload="none" loop />

      {/* ================= COVER ================= */}
      {!coverGone && (
        <section className="cv" aria-label="Sampul undangan">
          <FloatHearts items={[[8, 18, 16, false], [86, 14, 20, false], [12, 74, 14, true], [90, 66, 18, false], [6, 46, 12, true], [92, 40, 12, true]]} />
          <div className="cv-inner">
            <svg className="cv-arc" viewBox="0 0 300 70" aria-hidden="true">
              <path id="cv-arc-path" d="M30 62C80 18 220 18 270 62" fill="none" />
              <text><textPath href="#cv-arc-path" startOffset="50%" textAnchor="middle">YOU ARE INVITED</textPath></text>
            </svg>
            <h1 className="cv-title">Akhirnya Kami Menikah.....</h1>

            <div className="cv-scene">
              <span className="cv-win cv-win-l"><img src={brideWindow} alt={`Ilustrasi ${BRIDE.nick} di jendela`} /></span>
              <span className="cv-win cv-win-r"><img src={groomWindow} alt={`Ilustrasi ${GROOM.nick} di jendela`} /></span>
              <svg className="cv-route" viewBox="0 0 360 180" aria-hidden="true">
                <defs>
                  <clipPath id="cv-clip"><rect className="cv-clip" x="0" y="0" width="360" height="180" /></clipPath>
                </defs>
                <path className="cv-route-path" d="M146 108C154 92 164 118 172 100S188 82 196 96 210 100 214 88" fill="none" stroke="none" />
                <g clipPath="url(#cv-clip)" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M146 108C154 92 164 118 172 100S188 82 196 96 210 100 214 88" strokeDasharray="3 4" />
                </g>
              </svg>
              <span className="cv-pin cv-pin-l" aria-hidden="true"><Pin /></span>
              <span className="cv-pin cv-pin-r" aria-hidden="true"><Pin /></span>
              <span className="cv-heart" aria-hidden="true"><Heart solid={false} /></span>
              <span className="cv-plane" aria-hidden="true"><PaperPlane /></span>
            </div>

            <p className="cv-names">Alya <span>&amp;</span> Raka</p>
            <p className="cv-date">{WEDDING.dateDots}</p>
            <div className="cv-guest">
              <span>Kepada Yth.</span>
              <b>{guestName}</b>
            </div>
            <button type="button" className="j-btn j-btn-tan cv-open" onClick={open}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m3.5 7 8.5 6.5L20.5 7" /></svg>
              Buka Undangan
            </button>
          </div>
        </section>
      )}

      {/* ================= ISI ================= */}
      <main className="j-main">
        {/* ---- pembuka + ayat ---- */}
        <section className="j-sec j-hero">
          <FloatHearts items={[[6, 10, 18, true], [90, 8, 14, false], [94, 34, 16, true], [4, 52, 14, false]]} />
          <p className="j-eyebrow" data-rv>The Wedding of</p>
          <h2 className="j-display" data-rv>Alya &amp; Raka</h2>
          <p className="j-sub" data-rv>{WEDDING.dateLong} · {WEDDING.place}</p>

          <div className="verse-wrap" data-rv>
            <span className="verse-bow j-drawable-wrap"><Bow className="j-drawable" /></span>
            <WavyFrame className="verse" amp={6} wave={46} stroke={2.6} fill="var(--j-card)">
              <p className="verse-ar" lang="ar" dir="rtl">{VERSE.arabic}</p>
              <p className="verse-id">{VERSE.translation}</p>
              <p className="verse-ref">{VERSE.ref}</p>
            </WavyFrame>
            <Padlocks className="verse-locks" />
          </div>

          <MusicCard audioRef={audioRef} playing={playing} onToggle={toggleMusic} />

          {/* janji kelingking: tangan = gambar statis, benang = SVG inline agar bisa tergambar saat scroll */}
          <div className="knot" aria-hidden="true">
            <img src={pinkyHands} alt="" />
            <svg viewBox="0 84 492 268" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path className="knot-thread" d="M82 134C112 152 168 186 239 197C228 190 220 180 222 171C224 163 235 162 239 172C243 162 254 163 256 171C258 180 250 190 239 197C300 190 360 162 410 134" stroke="var(--j-maroon)" strokeWidth="2" />
            </svg>
          </div>
        </section>

        {/* ---- mempelai ---- */}
        <section className="j-sec j-couple">
          <FloatHearts items={[[5, 6, 16, true], [92, 22, 14, false], [8, 60, 12, false], [93, 74, 16, true]]} />
          <h2 className="j-title" data-rv>Bride &amp; Groom</h2>
          <p className="j-lead" data-rv>Dengan memohon rahmat dan rida Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami.</p>

          <div className="stamps">
            <Stamp className="stamp-l" src={BRIDE.photo} alt={BRIDE.nick} value="18" />
            <div className="stamps-link" aria-hidden="true">
              <svg viewBox="0 0 80 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 4"><path d="M4 30C20 4 50 4 70 18" /></svg>
              <PaperPlane className="stamps-plane" />
              <Heart className="stamps-heart" solid={false} />
            </div>
            <Stamp className="stamp-r" src={GROOM.photo} alt={GROOM.nick} value="09" />
          </div>

          <WavyFrame className="couple-card" amp={3.4} wave={24} stroke={3.4} data-rv>
            <Globe className="couple-globe" />
            {[BRIDE, GROOM].map((p, i) => (
              <div key={p.key} className="who">
                {i === 1 && <PinLink className="who-link" />}
                <p className="who-role">{p.role}</p>
                <h3 className="who-name">{p.full}</h3>
                <p className="who-parents">{p.parents}</p>
                <span className="who-ig">@{p.ig}</span>
              </div>
            ))}
          </WavyFrame>
        </section>

        <RouteDivider />

        {/* ---- save the date ---- */}
        <section className="j-sec j-date">
          <FloatHearts items={[[6, 12, 14, true], [92, 50, 16, false], [4, 80, 18, true]]} />
          <div className="date-head" data-rv>
            <h2 className="j-title j-title-left">Save<br />the Date</h2>
            <span className="date-rings"><Rings className="j-drawable" /></span>
          </div>
          <div className="date-plane" aria-hidden="true" data-rv>
            <svg viewBox="0 0 200 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 5"><path d="M4 10c30 30 70 30 110 14s60-10 70-4" /></svg>
            <Plane className="date-plane-icon" />
          </div>
          <Calendar />
          <Countdown />
          <a className="j-btn j-btn-solid" href={WEDDING.calendarUrl} target="_blank" rel="noreferrer" data-rv>Simpan ke Kalender</a>
        </section>

        {/* ---- acara ---- */}
        <section className="j-sec j-events">
          <FloatHearts items={[[92, 8, 14, true], [5, 40, 16, false], [94, 86, 12, true]]} />
          <WavyFrame className="events-card" amp={4} wave={30} stroke={3} data-rv>
            {EVENTS.map((ev, i) => (
              <div key={ev.id} className="event">
                {i === 1 && <PinLink className="event-link" />}
                <h3 className="event-title">{ev.title}</h3>
                <p className="event-when">{ev.date}<br />{ev.time}</p>
                <p className="event-venue">{ev.venue}</p>
                <p className="event-addr">{ev.address}</p>
                <a className="j-btn j-btn-solid j-btn-sm" href={ev.maps} target="_blank" rel="noreferrer">
                  <Pin className="j-btn-ico" /> Lihat Lokasi
                </a>
              </div>
            ))}
          </WavyFrame>
          <span className="pm-wrap events-pm"><Postmark className="pm" /></span>
          <div className="hands" aria-hidden="true" data-rv>
            <svg viewBox="0 0 260 70" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 52c20-4 38-14 52-22 8-4 14-2 12 4l-10 8c10-2 22-6 30-6 6 0 6 6 0 8l-16 4" />
              <path d="M256 52c-20-4-38-14-52-22-8-4-14-2-12 4l10 8c-10-2-22-6-30-6-6 0-6 6 0 8l16 4" />
              <path d="M130 46s-8-5-10-10c-1.4-3.2.6-6.6 4-6.6 2.4 0 4.2 1.4 6 3.4 1.8-2 3.6-3.4 6-3.4 3.4 0 5.4 3.4 4 6.6-2 5-10 10-10 10z" />
              <path d="M92 40c10 6 18 6 28 2M168 40c-10 6-18 6-28 2" strokeDasharray="3 4" />
            </svg>
          </div>
        </section>

        <RouteDivider flip />

        {/* ---- love story: rute penerbangan ---- */}
        <section className="j-sec j-story">
          <h2 className="j-title" data-rv>Love Story</h2>
          <p className="j-lead" data-rv>Setiap perjalanan punya rutenya sendiri. Ini rute kami.</p>
          <div className="story" ref={storyRef}>
            <svg className="story-route" ref={routeSvgRef} aria-hidden="true">
              <path ref={routePathRef} fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="5 7" strokeLinecap="round" />
            </svg>
            <span className="story-plane" ref={planeRef} aria-hidden="true"><Plane /></span>
            {STORY.map((s, i) => (
              <article key={s.no} className={`stop ${i % 2 ? 'is-right' : 'is-left'}`} data-rv>
                <span className="stop-pin"><Pin /></span>
                <div className="stop-body">
                  <p className="stop-tag"><span>Stop {s.no}</span> · {s.place}</p>
                  <h3 className="stop-title">{s.title}</h3>
                  <p className="stop-text">{s.text}</p>
                </div>
                <span className="stop-ticket" aria-hidden="true">
                  <svg viewBox="0 0 46 30" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M2 4h42v7a4 4 0 0 0 0 8v7H2v-7a4 4 0 0 0 0-8z" /><path d="M30 4v22" strokeDasharray="2 2.5" /><path d="M9 13h14M9 18h9" strokeLinecap="round" /></svg>
                </span>
              </article>
            ))}
            <div className="story-end" data-rv>
              <span className="story-heart"><Heart /></span>
              <span>Finally, together</span>
            </div>
          </div>
        </section>

        {/* ---- wedding gift ---- */}
        <section className="j-sec j-gift">
          <FloatHearts items={[[90, 6, 16, true], [6, 30, 12, false], [92, 64, 14, false]]} />
          <h2 className="j-title" data-rv>Wedding Gift</h2>
          <p className="j-lead" data-rv>Doa restu Anda adalah hadiah terindah. Namun jika ingin memberikan tanda kasih, dapat melalui:</p>
          {GIFT.accounts.map((a) => (
            <div key={a.id} className="pass">
              <div className="pass-main">
                <p className="pass-head"><span>Boarding Pass</span><span>{a.code}</span></p>
                <p className="pass-bank">{a.bank}</p>
                <p className="pass-no">{a.number}</p>
                <p className="pass-holder">a.n. {a.holder}</p>
                <CopyButton text={a.number} label="Salin nomor" />
              </div>
              <div className="pass-stub" aria-hidden="true">
                <Plane className="pass-plane" />
                <p><small>Gate</small>18</p>
                <p><small>Seat</small>♥</p>
              </div>
            </div>
          ))}
          <WavyFrame className="parcel" amp={2.4} wave={18} stroke={2} data-rv>
            <p className="parcel-head">Kirim Kado</p>
            <p className="parcel-to">{GIFT.address.recipient}</p>
            <p className="parcel-phone">{GIFT.address.phone}</p>
            <p className="parcel-addr">{GIFT.address.full}</p>
            <CopyButton text={`${GIFT.address.recipient} (${GIFT.address.phone}) ${GIFT.address.full}`} label="Salin alamat" />
          </WavyFrame>
        </section>

        {/* ---- RSVP ---- */}
        <section className="j-sec j-rsvp">
          <h2 className="j-title" data-rv>Love Your Wishes</h2>
          <p className="j-eyebrow j-eyebrow-sm" data-rv>Kindly confirm your attendance</p>
          <p className="j-lead" data-rv>Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir. Mohon konfirmasi kehadiran melalui formulir berikut.</p>
          <Wishes guest={guestName === 'Tamu Undangan' ? '' : guestName} />
        </section>

        {/* ---- penutup ---- */}
        <section className="j-sec j-close">
          <FloatHearts items={[[6, 20, 16, true], [90, 14, 18, false], [10, 70, 12, false], [88, 62, 14, true]]} />
          <h2 className="j-title" data-rv>See You at Our Wedding Day!</h2>
          <p className="j-lead" data-rv>Kehadiran dan doa restu Anda akan menjadi kebahagiaan yang berarti bagi kami.</p>
          <div className="close-stamps">
            <Stamp className="close-stamp-l" src={BRIDE.photo} alt={BRIDE.nick} value="18" />
            <Stamp className="close-stamp-r" src={GROOM.photo} alt={GROOM.nick} value="09" />
            <span className="pm-wrap close-pm"><Postmark className="pm" /></span>
          </div>
          <p className="close-with" data-rv>With love,</p>
          <p className="close-names" data-rv>Alya &amp; Raka</p>
          <p className="close-tag" data-rv>{WEDDING.hashtag}</p>
          <p className="close-foot">Lab · Tema Perjalanan · <a href="#/">kembali ke menu</a></p>
        </section>
      </main>

      {opened && (
        <button type="button" className={`music-fab ${playing ? 'is-on' : ''}`} onClick={toggleMusic} aria-label={playing ? 'Matikan musik' : 'Putar musik'}>
          <span className="music-disc"><Heart /></span>
        </button>
      )}
    </div>
  );
}
