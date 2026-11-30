import { useRef } from 'react';
import { gsap, useGSAP, SplitText } from '../lib/gsap';
import { useFontsReady } from '../lib/useFontsReady';
import Sprig from '../components/Sprig';
import { RoseCorner, RoseVine } from '../components/Roses';
import { useOrnament } from '../lib/ornament';
import GoldDust from '../components/GoldDust';
import BackButton from '../components/BackButton';
import './scroll.css';

const ARABIC =
  'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ';
const TRANSLATION =
  '“Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.”';

function Roll({ className = '' }) {
  return (
    <div className={`roll ${className}`}>
      <span className="roll-rod" />
      <span className="roll-paper" />
    </div>
  );
}

export default function ScrollUnroll() {
  const rose = useOrnament() === 'mawar';
  const root = useRef(null);
  const fontsReady = useFontsReady();

  useGSAP(() => {
    if (!fontsReady) return;
    const content = root.current.querySelector('.scroll-content');
    const split = SplitText.create('.scroll-translation', { type: 'lines', linesClass: 'scroll-line' });
    const lines = [...content.querySelectorAll('.reveal-block, .scroll-line')];

    gsap.from('.intro-title > *', { y: 30, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out' });
    gsap.to('.scroll-cue span', { y: 10, opacity: 0.2, duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.scroll-pin', start: 'top top', end: '+=240%',
        pin: true, scrub: 1, invalidateOnRefresh: true,
      },
    });

    // 1) pita & segel kecil jatuh memantul, gulungan berputar lurus
    tl.to('.ribbon', { y: 220, rotation: 24, duration: 0.16, ease: 'power2.in' })
      .to('.ribbon', { opacity: 0, duration: 0.04 }, '>-0.04')
      .fromTo('.scroll-wrap', { rotation: -4 }, { rotation: 0, duration: 0.14, ease: 'power1.out' }, 0)
      // 2) kertas memanjang, gulungan bawah ikut turun & berputar
      .addLabel('unroll', 0.12)
      .to('.scroll-paper', { height: () => content.offsetHeight, duration: 1 }, 'unroll')
      .to('.roll-bottom .roll-paper', { backgroundPositionY: '+=900px', duration: 1 }, 'unroll')
      .fromTo('.roll-bottom', { scaleY: 1.35 }, { scaleY: 0.9, duration: 1 }, 'unroll');

    // 3) tiap baris muncul sesaat setelah kertas melewatinya
    lines.forEach((el) => {
      const at = 0.12 + (el.offsetTop / content.offsetHeight) * 1 + 0.04;
      tl.fromTo(el, { opacity: 0, y: 10, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.12, ease: 'power1.out' }, at);
    });

    // 4) ornamen digambar, lalu jeda kecil sebelum lepas pin
    tl.from('.scroll-content .sprig-path', { drawSVG: 0, duration: 0.2, stagger: { amount: 0.25 } }, 1.0)
      .to({}, { duration: 0.15 });

    gsap.from('.outro > *', {
      y: 30, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.outro', start: 'top 70%' },
    });

    return () => split.revert();
  }, { scope: root, dependencies: [fontsReady] });

  return (
    <div className="scroll-page velvet" ref={root}>
      <GoldDust count={45} />
      <BackButton />

      <section className="intro">
        <div className="intro-title">
          <p className="eyebrow">Bab Pertama</p>
          <h1>Firman yang menyatukan kami</h1>
          <p className="intro-sub">Gulir perlahan untuk membuka gulungan</p>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </section>

      <section className="scroll-pin">
        <div className="scroll-wrap">
          <Roll className="roll-top" />
          <div className="scroll-paper paper">
            <div className="scroll-content">
              {rose && (
                <>
                  <RoseCorner className="scroll-corner scroll-corner-tl" seed={5} />
                  <RoseCorner className="scroll-corner scroll-corner-br" seed={8} />
                </>
              )}
              <div className="scroll-orn reveal-block"><Sprig length={70} bend={0} leafSize={12} leaves={8} seed={4} /></div>
              <p className="scroll-bismillah reveal-block" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
              <p className="scroll-arabic reveal-block" lang="ar" dir="rtl">{ARABIC}</p>
              {rose ? <RoseVine className="scroll-vine reveal-block" w={220} h={40} seed={3} /> : <div className="scroll-rule reveal-block"><span /></div>}
              <p className="scroll-translation">{TRANSLATION}</p>
              <p className="scroll-ref reveal-block">QS. Ar-Rum · 21</p>
              <div className="scroll-orn scroll-orn-b reveal-block"><Sprig length={70} bend={0} leafSize={12} leaves={8} seed={8} /></div>
            </div>
          </div>
          <Roll className="roll-bottom" />
          <div className="ribbon" aria-hidden="true">
            <span className="ribbon-band" />
            <span className="ribbon-knot" />
          </div>
        </div>
      </section>

      <section className="outro">
        <p className="eyebrow">Selanjutnya</p>
        <h2>Bagian mempelai…</h2>
        <p>Di undangan asli, bagian berikutnya muncul di sini.</p>
      </section>
    </div>
  );
}
