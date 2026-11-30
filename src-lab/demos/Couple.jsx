import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap';
import { useFontsReady } from '../lib/useFontsReady';
import GoldDust from '../components/GoldDust';
import Sprig from '../components/Sprig';
import InkText from '../components/InkText';
import Seam from '../components/Seam';
import { RoseCorner, RoseVine } from '../components/Roses';
import { useOrnament } from '../lib/ornament';
import BackButton from '../components/BackButton';
import './couple.css';

// Placeholder Unsplash — nanti diganti foto prewedding sendiri
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=75`;

const PEOPLE = [
  {
    side: 'left', role: 'Mempelai Wanita', nick: 'Alya',
    full: 'Alya Putri Maharani, S.Ds.',
    parents: ['Putri dari', 'Bapak Hendra Wijaya', '& Ibu Ratna Sari'],
    ig: 'alya.contoh', photo: u('1534528741775-53994a69daeb'),
  },
  {
    side: 'right', role: 'Mempelai Pria', nick: 'Raka',
    full: 'Raka Aditya Pratama, S.Kom.',
    parents: ['Putra dari', 'Bapak Budi Santoso', '& Ibu Lestari Wulandari'],
    ig: 'raka.contoh', photo: u('1506794778202-cad84cf45f1d'),
  },
];

const IVORY = 'var(--paper)';
const DEEP = 'var(--base-900)';

function Person({ p }) {
  const rose = useOrnament() === 'mawar';
  return (
    <article className={`person person-${p.side}`}>
      <div className="arch-wrap" data-anchor={p.side === 'left' ? '1.04,0.4' : '-0.04,0.55'}>
        <div className="arch-frame" />
        {rose && <RoseCorner className={`arch-corner arch-corner-${p.side}`} seed={p.side === 'left' ? 6 : 13} />}
        <div className="arch">
          {/* ukuran bingkai sudah tetap (aspect-ratio), jadi tidak perlu refresh saat foto dimuat */}
          <img src={p.photo} alt={p.full} loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="person-text">
        <InkText
          text={p.nick} fontSize={78} width={300} height={112} gradient="emerald"
          className="person-nick" align={p.side === 'left' ? 'end' : 'start'}
        />
        <p className="eyebrow person-line">{p.role}</p>
        <p className="person-full person-line">{p.full}</p>
        <p className="person-parents person-line">
          {p.parents.map((l, i) => <span key={i}>{l}</span>)}
        </p>
        <span className="person-ig person-line">@{p.ig}</span>
      </div>
    </article>
  );
}

/* Catmull-Rom → kurva Bezier halus melewati semua titik */
function smoothSegments(pts) {
  const segs = [`M${pts[0][0]} ${pts[0][1]}`];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    segs.push(`C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`);
  }
  return segs;
}

export default function Couple() {
  const root = useRef(null);
  const fontsReady = useFontsReady();
  const rose = useOrnament() === 'mawar';

  useGSAP(() => {
    if (!fontsReady) return;
    const page = root.current;
    const svg = page.querySelector('.thread');
    const paths = page.querySelectorAll('.thread path');
    const line = page.querySelector('.thread-line');
    const drawn = page.querySelectorAll('.thread-line, .thread-glow'); // dibuka via dashoffset
    const twist = page.querySelector('.thread-twist');                 // serat pilinan
    const tip = page.querySelector('.thread-tip');
    const TW = [2.5, 3.5]; // pola serat: garis 2.5, celah 3.5
    let total = 0, keys = [], lastTwist = -1;
    const prog = { l: 0 };

    /* ---- Benang merah: titik-titik jangkar diambil dari layout ---- */
    const build = () => {
      // Ukur dari LAYOUT (offsetTop/Left), bukan getBoundingClientRect:
      // posisi tidak ikut terpengaruh transform parallax/animasi saat diukur.
      const at = (el, ax, ay) => {
        let x = 0, y = 0, n = el;
        while (n && n !== page) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        return [x + el.offsetWidth * ax, y + el.offsetHeight * ay];
      };
      const pts = [];   // [x, y]
      const inKnot = []; // true = titik di dalam lingkaran simpul
      page.querySelectorAll('[data-anchor]').forEach((el) => {
        if (!el.classList.contains('cp-amp')) {
          const [ax, ay] = el.dataset.anchor.split(',').map(Number);
          pts.push(at(el, ax, ay)); inKnot.push(false);
        } else {
          // simpul: benang melingkari "&" satu kali
          const [cx, cy] = at(el, 0.5, 0.5);
          const r = el.offsetWidth * 0.62;
          const knot = [[cx + r * 0.2, cy - r * 1.3], [cx - r, cy], [cx, cy + r], [cx + r, cy], [cx, cy - r * 0.95], [cx - r * 0.75, cy + r * 0.2], [cx - r * 0.2, cy + r * 1.5]];
          knot.forEach((k, i) => { pts.push(k); inKnot.push(i > 0 && i < knot.length - 1); });
        }
      });
      svg.setAttribute('viewBox', `0 0 ${page.offsetWidth} ${page.offsetHeight}`);
      svg.style.height = `${page.offsetHeight}px`;

      // panjang benang di tiap titik jangkar (ukur path parsial)
      // (potong dari segmen path penuh agar panjangnya persis sama)
      const segs = smoothSegments(pts);
      const lens = [0];
      for (let i = 1; i < pts.length; i++) {
        line.setAttribute('d', segs.slice(0, i + 1).join(' '));
        lens.push(line.getTotalLength());
      }
      const d = segs.join(' ');
      paths.forEach((p) => p.setAttribute('d', d));
      total = line.getTotalLength();

      // Kunci (y layar → panjang benang), selalu naik. Titik di dalam simpul
      // y-nya dibagi rata menurut panjang, jadi loop tergambar bertahap.
      keys = pts.map(([, y], i) => ({ y, l: lens[i], knot: inKnot[i] }));
      for (let i = 0; i < keys.length; i++) {
        if (!keys[i].knot) continue;
        let a = i - 1, b = i;
        while (keys[b].knot) b++;
        const k0 = keys[a], k1 = keys[b];
        for (let j = i; j < b; j++) keys[j].y = k0.y + ((keys[j].l - k0.l) / (k1.l - k0.l)) * (k1.y - k0.y);
        i = b;
      }
      for (let i = 1; i < keys.length; i++) keys[i].y = Math.max(keys[i].y, keys[i - 1].y + 0.5);

      drawn.forEach((p) => { p.style.strokeDasharray = `${total} ${total + 10}`; });
      lastTwist = -1;
      render();
    };

    const lengthAtY = (y) => {
      if (!keys.length || y <= keys[0].y) return 0;
      for (let i = 1; i < keys.length; i++) {
        if (y < keys[i].y) {
          const a = keys[i - 1], b = keys[i];
          return a.l + ((y - a.y) / (b.y - a.y)) * (b.l - a.l);
        }
      }
      return total;
    };

    // pola serat dipotong tepat di ujung benang (diperbarui tiap ~3px saja)
    const setTwist = (l) => {
      if (Math.abs(l - lastTwist) < 3) return;
      lastTwist = l;
      const period = TW[0] + TW[1];
      const n = Math.floor(l / period);
      const rest = Math.min(TW[0], l - n * period);
      twist.style.strokeDasharray = `${`${TW[0]} ${TW[1]} `.repeat(n)}${rest.toFixed(2)} ${total + 10}`;
    };

    const render = () => {
      drawn.forEach((p) => { p.style.strokeDashoffset = total - prog.l; });
      setTwist(prog.l);
      if (total) {
        const pt = line.getPointAtLength(Math.max(0.1, prog.l));
        gsap.set(tip, { x: pt.x, y: pt.y, opacity: prog.l > 4 && prog.l < total - 4 ? 1 : 0 });
      }
    };
    const follow = gsap.quickTo(prog, 'l', { duration: 0.6, ease: 'power3.out', onUpdate: render });
    const target = () => lengthAtY(window.scrollY - page.offsetTop + window.innerHeight * 0.62);
    const update = () => follow(target());
    // setelah jalur dihitung ulang, langsung loncat ke posisi benar (tanpa tween dari nilai basi)
    const rebuild = () => { build(); prog.l = target(); follow(prog.l, prog.l); render(); };

    ScrollTrigger.create({ trigger: page, start: 'top top', end: 'bottom bottom', onUpdate: update, onRefresh: rebuild });

    // Hitung ulang hanya saat UKURAN HALAMAN berubah (rotasi, font/foto dimuat).
    // Sengaja tidak memakai window 'resize': di iOS event itu menyala terus saat
    // address bar mengecil di awal scroll dan membuat scroll terasa lag.
    let raf = 0;
    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(rebuild); };
    const ro = new ResizeObserver(schedule);
    ro.observe(page);
    document.fonts?.addEventListener('loadingdone', schedule);
    rebuild();

    /* ---- Intro ---- */
    gsap.from('.cp-intro .reveal', { y: 30, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out' });

    /* ---- Ranting di sambungan: tumbuh mengikuti scroll + parallax ---- */
    gsap.utils.toArray('.seam-sprig').forEach((s) => {
      gsap.from(s.querySelectorAll('.sprig-path'), {
        drawSVG: 0, stagger: { amount: 0.4 }, ease: 'none',
        scrollTrigger: { trigger: s, start: 'top 95%', end: 'top 40%', scrub: 1 },
      });
      gsap.fromTo(s, { yPercent: 18 }, {
        yPercent: -18, ease: 'none',
        scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    gsap.from('.cp-head > *', {
      y: 24, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '.cp-head', start: 'top 80%' },
    });

    /* ---- Mempelai ---- */
    gsap.utils.toArray('.person').forEach((el) => {
      const left = el.classList.contains('person-left');
      const arch = el.querySelector('.arch');
      // pintu lengkung terbuka dari bawah, foto zoom-out pelan
      gsap.fromTo(arch, { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0px 0px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0px 0px)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 30%', scrub: 1 },
      });
      gsap.fromTo(arch.querySelector('img'), { scale: 1.4, yPercent: -6 }, {
        scale: 1, yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      // bingkai emas bergeser keluar dari belakang foto (kedalaman)
      gsap.fromTo(el.querySelector('.arch-frame'), { x: 0, y: 0, opacity: 0 }, {
        x: left ? 14 : -14, y: 14, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 75%', end: 'top 25%', scrub: 1 },
      });
      // nama ditulis tinta, lalu detail muncul berurutan
      const tl = gsap.timeline({ scrollTrigger: { trigger: el.querySelector('.person-text'), start: 'top 78%' } });
      tl.from(el.querySelector('.eyebrow'), { opacity: 0, x: left ? 20 : -20, duration: 0.6 })
        .to(el.querySelectorAll('.ink-text text'), { strokeDashoffset: 0, duration: 1.8, ease: 'power1.inOut' }, 0.1)
        .to(el.querySelectorAll('.ink-text text'), { fillOpacity: 1, strokeOpacity: 0.3, duration: 0.7 }, '-=0.5')
        .from(el.querySelectorAll('.person-full, .person-parents span, .person-ig'), {
          y: 14, opacity: 0, filter: 'blur(5px)', stagger: 0.08, duration: 0.7, ease: 'power2.out',
        }, '-=0.9');
    });

    /* ---- "&" memantul masuk, cincin emas berdenyut ---- */
    gsap.timeline({ scrollTrigger: { trigger: '.cp-amp', start: 'top 75%' } })
      .from('.cp-amp-glyph', { scale: 0.3, rotation: -25, opacity: 0, duration: 1.3, ease: 'elastic.out(1, 0.45)' })
      .from('.cp-amp-ring', { scale: 0.4, opacity: 0, stagger: 0.15, duration: 1, ease: 'back.out(2)' }, 0.1);

    gsap.from('.cp-next .reveal', {
      y: 30, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.cp-next', start: 'top 70%' },
    });

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      document.fonts?.removeEventListener('loadingdone', schedule);
    };
  }, { scope: root, dependencies: [fontsReady] });

  return (
    <div className="cp-page" ref={root}>
      <BackButton />

      {/* benang merah takdir yang menjahit semua section */}
      <svg className="thread" aria-hidden="true" preserveAspectRatio="none">
        <path className="thread-glow" />
        <path className="thread-line" />
        {/* serat pilinan: garis putus-putus terang di atas benang */}
        <path className="thread-twist" />
      </svg>
      <span className="thread-tip" aria-hidden="true" />

      <section className="cp-intro velvet">
        <GoldDust count={40} />
        <div className="cp-intro-inner" data-anchor="0.5,1.15">
          <p className="eyebrow reveal">Bab Kedua</p>
          <h1 className="reveal">Dua jiwa,<br />satu ikatan</h1>
          <p className="cp-intro-sub reveal">Ada benang merah yang sejak awal mempertemukan kami. Gulir perlahan dan ikuti ia.</p>
        </div>
      </section>

      <section className="cp-couple paper">
        <Seam variant="torn" color={IVORY} seed={12} height={44} className="seam-top" />
        {rose && <RoseVine className="seam-vine" w={400} h={46} seed={11} fillLeaves />}
        <div className="seam-sprig seam-sprig-l" data-anchor="0.7,0.55">
          <Sprig length={150} bend={36} leafSize={20} leaves={9} seed={31} fillLeaves />
        </div>

        <header className="cp-head" data-anchor="0.92,0.6">
          <p className="eyebrow">Mempelai</p>
          <h2>Assalamu’alaikum Wr. Wb.</h2>
          <p>Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>
        </header>

        <Person p={PEOPLE[0]} />

        <div className="cp-amp" data-anchor="0.5,0.5">
          <span className="cp-amp-ring" />
          <span className="cp-amp-ring cp-amp-ring-2" />
          <span className="cp-amp-glyph foil-text">&amp;</span>
        </div>

        <Person p={PEOPLE[1]} />
        <div className="cp-tail" data-anchor="0.78,0.6" />
      </section>

      <section className="cp-next">
        <Seam variant="lace" color={DEEP} height={40} className="seam-top" />
        {rose && <RoseVine className="seam-vine seam-vine-dark" w={400} h={46} seed={23} />}
        <div className="seam-sprig seam-sprig-r" data-anchor="0.3,0.5">
          <Sprig length={140} bend={-32} leafSize={19} leaves={8} seed={17} fillLeaves />
        </div>
        <GoldDust count={30} />
        <div className="cp-next-inner" data-anchor="0.5,-0.1">
          <p className="eyebrow reveal">Bab Ketiga</p>
          <h2 className="reveal">Save the Date</h2>
          <p className="reveal">Bagian countdown akan bersambung di sini, tetap dengan benang yang sama.</p>
        </div>
      </section>
    </div>
  );
}
