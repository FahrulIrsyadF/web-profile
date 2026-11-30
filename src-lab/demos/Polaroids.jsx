import { useRef } from 'react';
import { gsap, useGSAP, Draggable, vibrate } from '../lib/gsap';
import Sprig from '../components/Sprig';
import BackButton from '../components/BackButton';
import './polaroid.css';

// Placeholder Unsplash — nanti diganti foto prewedding sendiri
const u = (id, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const PHOTOS = [
  { src: u('1519741497674-611481863552'), cap: 'Hari itu', note: 'Pertama kali kami sadar, ini bukan kebetulan.', date: 'Maret 2023' },
  { src: u('1511285560929-80b456fea0bc'), cap: 'Lamaran', note: 'Deg-degan, tapi jawabannya "iya".', date: 'Desember 2026' },
  { src: u('1583939003579-730e3918a45a'), cap: 'Janji', note: 'Menuju ibadah terpanjang, bersama.', date: 'September 2027' },
  { src: u('1534528741775-53994a69daeb'), cap: 'Alya', note: 'Yang selalu ingat tanggal penting.', date: '' },
  { src: u('1506794778202-cad84cf45f1d'), cap: 'Raka', note: 'Yang suka lupa, lalu minta maaf pakai martabak.', date: '' },
];

export default function Polaroids() {
  const root = useRef(null);
  const board = useRef(null);
  const topZ = useRef(10);

  const { contextSafe } = useGSAP(() => {
    gsap.from('.pol-head > *', { y: 24, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out' });
    gsap.from('.pol-page .sprig-path', { drawSVG: 0, duration: 2, stagger: { amount: 0.6 } });
    drop();

    const cards = gsap.utils.toArray('.pol');
    cards.forEach((card) => {
      const base = { rot: 0 };
      Draggable.create(card, {
        type: 'x,y', bounds: board.current, inertia: true, edgeResistance: 0.7,
        zIndexBoost: false,
        onPress() {
          gsap.set(card, { zIndex: ++topZ.current });
          base.rot = gsap.getProperty(card, 'rotation');
          gsap.to(card, { scale: 1.07, boxShadow: '0 30px 40px -12px rgba(0,0,0,.55)', duration: 0.25 });
          vibrate(6);
        },
        onDrag() {
          // kartu sedikit miring mengikuti arah seret, seperti kertas sungguhan
          gsap.to(card, { rotation: base.rot + gsap.utils.clamp(-14, 14, this.deltaX * 1.4), duration: 0.4, overwrite: 'auto' });
        },
        onRelease() {
          gsap.to(card, { scale: 1, boxShadow: '0 14px 22px -10px rgba(0,0,0,.45)', duration: 0.5, ease: 'back.out(2)' });
        },
        onClick() { flip(card); },
      });
    });
  }, { scope: root });

  const drop = contextSafe(() => {
    const cards = gsap.utils.toArray('.pol', root.current);
    const b = board.current.getBoundingClientRect();
    const cw = cards[0].offsetWidth, ch = cards[0].offsetHeight;
    // posisi acak tapi tersebar: 2 kolom, bertingkat
    const slots = cards.map((_, i) => ({
      x: (i % 2 ? b.width - cw - 8 : 8) + gsap.utils.random(-6, 18),
      y: (i * (b.height - ch)) / (cards.length - 1) + gsap.utils.random(-10, 10),
    }));
    slots[4].x = (b.width - cw) / 2 + gsap.utils.random(-20, 20);

    cards.forEach((card, i) => {
      gsap.killTweensOf(card);
      gsap.set(card, { zIndex: i + 1, x: slots[i].x, y: -ch - 120 - i * 40, rotation: gsap.utils.random(-40, 40), scale: 1 });
      gsap.set(card.querySelector('.pol-inner'), { rotationY: 0, transformPerspective: 900 });
      const delay = 0.35 + i * 0.22;
      gsap.to(card, { y: Math.max(0, Math.min(b.height - ch, slots[i].y)), duration: 1.25, ease: 'softDrop', delay });
      gsap.to(card, { rotation: gsap.utils.random(-11, 11), duration: 1.25, ease: 'power3.out', delay });
      gsap.fromTo(card, { scaleX: 1, scaleY: 1 }, {
        scaleX: 1.07, scaleY: 0.9, duration: 1.25, ease: 'softDrop-squash', delay, transformOrigin: '50% 100%',
        onStart: () => setTimeout(() => vibrate(5), 600),
      });
    });
    topZ.current = cards.length + 1;
  });

  const flip = contextSafe((card) => {
    const inner = card.querySelector('.pol-inner');
    const flipped = gsap.getProperty(inner, 'rotationY') > 90;
    gsap.set(card, { zIndex: ++topZ.current });
    gsap.timeline()
      .to(card, { scale: 1.12, duration: 0.25, ease: 'power2.out' })
      .to(inner, { rotationY: flipped ? 0 : 180, duration: 0.9, ease: 'back.out(1.6)' }, 0)
      .to(card, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, 0.45);
  });

  return (
    <div className="pol-page" ref={root}>
      <BackButton />
      <Sprig className="pol-sprig" length={150} bend={-30} leafSize={20} leaves={9} seed={13} />

      <header className="pol-head">
        <p className="eyebrow">Galeri</p>
        <h1>Potongan Cerita</h1>
        <p>Seret, lempar, atau ketuk foto untuk membaliknya.</p>
      </header>

      <div className="pol-board" ref={board}>
        {PHOTOS.map((p, i) => (
          <figure className="pol" key={p.src}>
            <span className={`pol-tape pol-tape-${i % 3}`} />
            <div className="pol-inner">
              <div className="pol-face pol-front">
                <img src={p.src} alt={p.cap} draggable="false" loading="lazy" />
                <figcaption>{p.cap}</figcaption>
              </div>
              <div className="pol-face pol-back">
                <p className="pol-note">{p.note}</p>
                {p.date && <p className="pol-date">{p.date}</p>}
                <p className="pol-sign">— F &amp; S</p>
              </div>
            </div>
          </figure>
        ))}
      </div>

      <div className="pol-actions">
        <button type="button" className="btn-gold" onClick={drop}>Jatuhkan lagi</button>
      </div>
    </div>
  );
}
