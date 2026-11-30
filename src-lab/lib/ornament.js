import { useEffect, useState } from 'react';

/** Mode ornamen lab: 'mawar' (default) atau 'daun' (ranting lama). ?orn=daun */
const KEY = 'lab-ornament';
export const ORNAMENTS = [['daun', 'Daun'], ['mawar', 'Mawar']];
let mode = 'mawar';

export function initOrnament() {
  let m = new URLSearchParams(location.search).get('orn');
  if (!m) try { m = localStorage.getItem(KEY); } catch {}
  mode = m === 'daun' ? 'daun' : 'mawar';
}

export function setOrnament(m) {
  mode = m;
  try { localStorage.setItem(KEY, m); } catch {}
  window.dispatchEvent(new CustomEvent('ornamentchange', { detail: m }));
}

export function useOrnament() {
  const [m, setM] = useState(mode);
  useEffect(() => {
    const on = (e) => setM(e.detail);
    window.addEventListener('ornamentchange', on);
    return () => window.removeEventListener('ornamentchange', on);
  }, []);
  return m;
}
