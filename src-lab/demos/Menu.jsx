import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import GoldDust from '../components/GoldDust';
import Sprig from '../components/Sprig';
import { RoseCorner, RoseVine, bloomIn } from '../components/Roses';
import { useOrnament } from '../lib/ornament';
import WaxSeal from '../components/WaxSeal';
import './menu.css';

const DEMOS = [
  { id: 'amplop', no: '01', tag: 'Cover', title: 'Amplop & Segel Lilin', desc: 'Tekan-tahan segel sampai retak, belahannya jatuh memantul, tutup amplop terbuka 3D, surat keluar lalu menjadi halaman undangan.' },
  { id: 'mempelai', no: '02', tag: 'Mempelai & transisi', title: 'Benang Merah', desc: 'Benang merah takdir tergambar mengikuti scroll dan menjahit semua section dan membuat simpul di antara kedua mempelai. Foto terbuka dari pintu lengkung, nama ditulis tinta, ranting tumbuh di tiap sambungan.' },
  { id: 'gulungan', no: '03', tag: 'Ayat', title: 'Gulungan Ayat', desc: 'Pita jatuh, lalu gulungan kertas terbuka mengikuti scroll. Tiap baris ayat muncul seperti tinta yang meresap.' },
  { id: 'foil', no: '04', tag: 'Save the date', title: 'Foil Emas & Gosok Tanggal', desc: 'Kartu yang kilaunya mengikuti kemiringan HP. Gosok tiga koin emas untuk membuka tanggal, lalu confetti.' },
  { id: 'polaroid', no: '05', tag: 'Galeri', title: 'Polaroid Berjatuhan', desc: 'Foto jatuh dengan pantulan dan squash. Bisa diseret, dilempar, dan diketuk untuk dibalik ke catatan tulisan tangan.' },
  { id: 'perjalanan', no: '06', tag: 'Tema lengkap', title: 'Tema Perjalanan', desc: 'Undangan utuh bergaya doodle krem-marun: jendela yang terbuka, perangko, kalender berhati, rute penerbangan love story, dan boarding pass untuk amplop digital.' },
];

export default function Menu() {
  const root = useRef(null);
  const rose = useOrnament() === 'mawar';
  useGSAP(() => {
    gsap.from('.menu-seal', { scale: 0, rotation: -120, duration: 1.2, ease: 'elastic.out(1, 0.5)' });
    gsap.from('.menu-head > *:not(.menu-seal)', { y: 20, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', delay: 0.2 });
    gsap.from('.menu-card', { y: 40, opacity: 0, rotation: () => gsap.utils.random(-3, 3), stagger: 0.1, duration: 1, ease: 'back.out(1.4)', delay: 0.45 });
    gsap.from('.menu .sprig-path', { drawSVG: 0, duration: 2, stagger: { amount: 1.2 }, ease: 'power1.inOut' });
  }, { scope: root });

  return (
    <main className="menu velvet" ref={root}>
      <GoldDust count={40} />
      <Sprig className="menu-sprig menu-sprig-l" length={170} bend={40} leafSize={22} leaves={10} seed={21} />
      <Sprig className="menu-sprig menu-sprig-r" length={140} bend={-30} leafSize={18} leaves={8} seed={7} />
      {rose && <RoseCorner className="menu-corner" seed={3} />}

      <header className="menu-head">
        <WaxSeal className="menu-seal" />
        <p className="eyebrow">Invitation Lab · data contoh</p>
        <h1>Lab Animasi</h1>
        <p className="menu-lead">
          Enam prototipe untuk undangan. Semua aset (amplop, segel, gulungan, foil, ornamen)
          dibuat dari kode, jadi tidak ada file gambar.
        </p>
        {rose && <RoseVine className="menu-vine" w={260} seed={2} />}
      </header>

      <nav className="menu-list">
        {DEMOS.map((d) => (
          <a key={d.id} href={`#/${d.id}`} className="menu-card">
            <span className="menu-no">{d.no}</span>
            <span className="menu-body">
              <span className="menu-tag">{d.tag}</span>
              <span className="menu-title">{d.title}</span>
              <span className="menu-desc">{d.desc}</span>
            </span>
            <span className="menu-arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </nav>
      <p className="menu-foot">
        Paling enak dicoba di HP. Semua nama, tanggal, alamat dan rekening di sini fiktif; foto dari Unsplash.
        <br />
        <a href="/#lab" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>← Kembali ke portfolio</a>
      </p>
    </main>
  );
}
