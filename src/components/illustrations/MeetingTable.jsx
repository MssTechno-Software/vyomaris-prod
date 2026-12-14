/** Top-down flat illustration of an advisory working session. */
export default function MeetingTable({ className = '', tone = 'sage' }) {
  const bg = tone === 'sage' ? '#e6eee8' : '#efe7d9'
  return (
    <svg viewBox="0 0 520 420" className={className} role="img" aria-labelledby="mt-t">
      <title id="mt-t">A working session: laptops, technical documents and notes on a shared table</title>
      <rect width="520" height="420" rx="28" fill={bg} />
      {[[150, 46], [300, 46], [150, 338], [300, 338]].map(([x, y], i) => <rect key={i} x={x} y={y} width="70" height="36" rx="12" fill="#243747" />)}
      <rect x="60" y="88" width="400" height="244" rx="26" fill="#d9c7a6" />
      <rect x="60" y="88" width="400" height="244" rx="26" fill="none" stroke="#7a5a28" strokeOpacity=".2" strokeWidth="2" />
      {/* laptop 1 */}
      <g transform="translate(118 110)"><rect width="104" height="70" rx="8" fill="#243747" /><rect x="8" y="8" width="88" height="50" rx="4" fill="#e6eee8" /><rect x="16" y="18" width="46" height="5" rx="2.5" fill="#397d68" /><rect x="16" y="30" width="66" height="5" rx="2.5" fill="#202c30" opacity=".25" /><rect x="16" y="42" width="54" height="5" rx="2.5" fill="#202c30" opacity=".25" /></g>
      {/* laptop 2 */}
      <g transform="translate(296 240)"><rect width="104" height="70" rx="8" fill="#243747" /><rect x="8" y="8" width="88" height="50" rx="4" fill="#173d46" /><rect x="16" y="18" width="30" height="5" rx="2.5" fill="#d8bc8a" /><rect x="52" y="18" width="34" height="5" rx="2.5" fill="#8fc9b4" /><rect x="24" y="30" width="56" height="5" rx="2.5" fill="#fff" opacity=".5" /><rect x="24" y="42" width="40" height="5" rx="2.5" fill="#8fc9b4" /></g>
      {/* documents */}
      <g transform="translate(276 112) rotate(8)"><rect width="92" height="118" rx="6" fill="#fff" />{[18, 30, 42, 54, 66].map((y) => <rect key={y} x="12" y={y} width={y === 18 ? 46 : 68} height="5" rx="2.5" fill="#202c30" opacity={y === 18 ? 0.55 : 0.2} />)}<rect x="12" y="84" width="68" height="20" rx="4" fill="#e6eee8" /></g>
      <g transform="translate(150 214) rotate(-6)"><rect width="110" height="84" rx="6" fill="#f8f5ed" /><polyline points="14,64 34,54 52,58 70,40 94,30" fill="none" stroke="#397d68" strokeWidth="2.5" strokeLinecap="round" /><rect x="14" y="14" width="50" height="5" rx="2.5" fill="#202c30" opacity=".5" /></g>
      {/* notebook + pen */}
      <g transform="translate(392 132) rotate(-10)"><rect width="46" height="64" rx="5" fill="#174b43" /><rect x="6" y="0" width="4" height="64" fill="#d8bc8a" /></g>
      <rect x="250" y="292" width="40" height="4" rx="2" fill="#202c30" transform="rotate(-24 270 294)" />
      {/* cups */}
      {[[96, 236], [426, 286]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="14" fill="#fff" /><circle cx={x} cy={y} r="9" fill="#7a5a28" opacity=".7" /></g>)}
      {/* plant */}
      <g transform="translate(470 60)"><circle r="22" fill="#397d68" /><circle cx="-10" cy="-6" r="12" fill="#174b43" /><circle cx="10" cy="8" r="10" fill="#4d8f79" /></g>
    </svg>
  )
}
