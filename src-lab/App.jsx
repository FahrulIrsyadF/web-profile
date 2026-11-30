import { useEffect, useMemo, useState } from 'react';
import Menu from './demos/Menu.jsx';
import Envelope from './demos/Envelope.jsx';
import ScrollUnroll from './demos/ScrollUnroll.jsx';
import FoilScratch from './demos/FoilScratch.jsx';
import Polaroids from './demos/Polaroids.jsx';
import Couple from './demos/Couple.jsx';
import Journey from './demos/Journey.jsx';
import PaletteSwitcher, { usePalette } from './components/PaletteSwitcher.jsx';
import { useOrnament } from './lib/ornament';

const ROUTES = {
  '': Menu,
  amplop: Envelope,
  gulungan: ScrollUnroll,
  foil: FoilScratch,
  polaroid: Polaroids,
  mempelai: Couple,
  perjalanan: Journey,
};

const readRoute = () => window.location.hash.replace(/^#\/?/, '').split('?')[0];

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const palette = usePalette();
  const ornament = useOrnament();
  const guest = useMemo(() => {
    const to = new URLSearchParams(window.location.search).get('to');
    return to?.trim() || 'Tamu Undangan';
  }, []);

  useEffect(() => {
    const onHash = () => { setRoute(readRoute()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const Page = ROUTES[route] ?? Menu;
  // koin foil dilukis di canvas sekali → halaman foil dimuat ulang saat palet berganti
  return (
    <>
      {/* ganti ornamen → halaman dimuat ulang agar animasi gambar & jangkar benang dihitung ulang */}
      <Page key={`${route}-${ornament}${route === 'foil' ? `-${palette}` : ''}`} guest={guest} />
      {/* tema perjalanan punya palet sendiri */}
      {route !== 'perjalanan' && <PaletteSwitcher />}
    </>
  );
}
