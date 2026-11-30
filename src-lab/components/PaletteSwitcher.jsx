import { useEffect, useState } from 'react';
import { PALETTES, applyPalette, currentPaletteId } from '../lib/palettes';
import { ORNAMENTS, setOrnament, useOrnament } from '../lib/ornament';
import './palette-switcher.css';

const SWATCH = ['base-900', 'base-700', 'accent', 'metal-bright', 'paper'];
// font yang dipakai lab (dimuat dari Google Fonts di index.html), contoh ditulis dengan font-nya sendiri
const FONTS = [
  ['Great Vibes', 'var(--font-script)', 'Alya & Raka', 'Nama mempelai, tulisan tinta, tanda tangan'],
  ['Playfair Display', 'var(--font-display)', 'Save the Date', 'Judul section, monogram segel'],
  ['Cormorant Garamond', 'var(--font-serif)', 'Dengan memohon rahmat…', 'Teks isi, kutipan, nama lengkap'],
  ['Plus Jakarta Sans', 'var(--font-sans)', 'MEMPELAI · TOMBOL', 'Label kecil (eyebrow), tombol, UI'],
  ['Caveat', 'var(--font-hand)', 'Hari itu', 'Tulisan tangan di polaroid'],
  ['Amiri', 'var(--font-arabic)', 'بِسْمِ اللَّهِ', 'Ayat Arab (QS. Ar-Rum 21)'],
];
const THREAD_DEFAULT = '#b0122c'; // sama dengan --thread di global.css

export function usePalette() {
  const [id, setId] = useState(currentPaletteId);
  useEffect(() => {
    const on = (e) => setId(e.detail);
    window.addEventListener('palettechange', on);
    return () => window.removeEventListener('palettechange', on);
  }, []);
  return id;
}

/** Tombol bulat kanan bawah → panel pilihan palet. Hanya untuk lab. */
export default function PaletteSwitcher() {
  const active = usePalette();
  const orn = useOrnament();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        className="pal-fab" onClick={() => setOpen((o) => !o)}
        aria-expanded={open} aria-label="Ganti palet warna"
      >
        <span className="pal-fab-dot" />
      </button>
      {open && <div className="pal-scrim" onClick={() => setOpen(false)} />}
      <div className={`pal-panel${open ? ' is-open' : ''}`} role="dialog" aria-label="Palet warna" aria-hidden={!open}>
        <p className="pal-title">Ornamen</p>
        <div className="pal-seg" role="group">
          {ORNAMENTS.map(([id, label]) => (
            <button key={id} className={id === orn ? 'is-active' : ''} onClick={() => setOrnament(id)} tabIndex={open ? 0 : -1}>{label}</button>
          ))}
        </div>
        <p className="pal-title">Palet warna</p>
        <ul>
          {PALETTES.map((p) => (
            <li key={p.id}>
              <button
                className={`pal-item${p.id === active ? ' is-active' : ''}`}
                onClick={() => applyPalette(p.id)} tabIndex={open ? 0 : -1}
              >
                <span className="pal-swatches">
                  {SWATCH.map((k) => <i key={k} style={{ background: p.c[k] }} />)}
                </span>
                <span className="pal-text">
                  <b>{p.name}</b>
                  <small>{p.note}</small>
                  <span className="pal-roles">
                    {[...(p.roles || []), ['Benang', 'thread', 'Merah']].map(([label, k, name]) => (
                      <span key={label} className="pal-role">
                        <i style={{ background: p.c[k] || (k === 'thread' ? THREAD_DEFAULT : '#000') }} />
                        <em>{label}</em> {name}
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="pal-title pal-title-gap">Font</p>
        <ul className="pal-fonts">
          {FONTS.map(([name, family, sample, use]) => (
            <li key={name}>
              <span className="pal-font-sample" style={{ fontFamily: family }}>{sample}</span>
              <span className="pal-text"><b>{name}</b><small>{use}</small></span>
            </li>
          ))}
        </ul>
        <p className="pal-foot">Tersimpan di browser ini · bisa juga lewat <code>?palette=sage&amp;orn=daun</code></p>
      </div>
    </>
  );
}
