/**
 * Ranting daun line-art yang digenerate prosedural (bukan file gambar).
 * Ubah seed/leaves/bend untuk variasi tak terbatas. Semua path punya
 * class "sprig-path" sehingga bisa "digambar" dengan DrawSVGPlugin.
 */
import { useOrnament } from '../lib/ornament';
import { RoseSprig } from './Roses';

function rng(seed) {
  let s = seed % 2147483647 || 1;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

export function SprigPaths({ length = 120, bend = 28, leaves = 7, seed = 3, leafSize = 18, fillLeaves = false }) {
  const r = rng(seed);
  const paths = [
    <path key="stem" className="sprig-path" d={`M0 0 Q${bend} ${-length / 2} 0 ${-length}`} />,
  ];
  for (let i = 0; i < leaves; i++) {
    const t = 0.16 + (i * 0.78) / leaves;
    const x = 2 * (1 - t) * t * bend;
    const y = -length * t;
    const tangent = (Math.atan2(-length, 2 * bend * (1 - 2 * t)) * 180) / Math.PI;
    const side = i % 2 ? 1 : -1;
    const angle = tangent + side * (48 + r() * 18);
    const k = leafSize * (1 - t * 0.5) * (0.85 + r() * 0.3);
    paths.push(
      <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(1)})`}>
        <path
          className="sprig-path"
          d={`M0 0 C${k * 0.35} ${-k * 0.36} ${k * 0.8} ${-k * 0.3} ${k} 0 C${k * 0.8} ${k * 0.3} ${k * 0.35} ${k * 0.36} 0 0Z`}
          fill={fillLeaves ? 'currentColor' : 'none'}
          fillOpacity={fillLeaves ? 0.12 : 0}
        />
        <path className="sprig-path" d={`M0 0 L${k * 0.8} 0`} strokeOpacity="0.6" />
      </g>,
    );
  }
  paths.push(<circle key="bud" className="sprig-path" cx="0" cy={-length - 3} r="2.6" />);
  return <>{paths}</>;
}

export default function Sprig(props) {
  // mode ornamen 'mawar' → ranting mawar dengan API yang sama
  return useOrnament() === 'mawar' ? <RoseSprig {...props} /> : <LeafSprig {...props} />;
}

function LeafSprig({ length = 120, bend = 28, leafSize = 18, width = 1.1, className = '', style, ...rest }) {
  const pad = leafSize + 6;
  const vb = `${Math.min(0, bend / 2) - pad} ${-length - 10} ${Math.abs(bend) / 2 + pad * 2} ${length + 16}`;
  return (
    <svg
      className={`sprig ${className}`}
      viewBox={vb}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <SprigPaths length={length} bend={bend} leafSize={leafSize} {...rest} />
    </svg>
  );
}
