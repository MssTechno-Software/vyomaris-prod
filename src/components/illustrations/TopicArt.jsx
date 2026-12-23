/**
 * Cover art for articles and Knowledge Lab pieces: an icon tile and a sheet of text on one of the logo's
 * light grounds, crossed by its orbit lines. `tone` picks the ground and the tile together.
 */
const tones = {
  sky: { ground: 'bg-[radial-gradient(80%_90%_at_88%_0%,#ffffff,transparent),linear-gradient(150deg,#eaf6fd,#bfe5f8)]', tile: '', line: '#0b74c5', bar: 'bg-blue/20' },
  gold: { ground: 'bg-[radial-gradient(80%_90%_at_88%_0%,#ffffff,transparent),linear-gradient(150deg,#fdf6e4,#f7dda2)]', tile: 'tile-gold', line: '#c48a2c', bar: 'bg-gold-ink/20' },
  pearl: { ground: 'bg-[radial-gradient(80%_90%_at_88%_0%,#ffffff,transparent),linear-gradient(150deg,#f2f6fb,#cbd9e9)]', tile: 'tile-navy', line: '#16386b', bar: 'bg-navy/15' },
}

export default function TopicArt({ icon: Icon, tone = 'sky', className = '' }) {
  const s = tones[tone] ?? tones.sky
  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${s.ground} ${className}`}>
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none" stroke={s.line}>
        {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx="290" cy="128" rx={92 + i * 34} ry={34 + i * 21} transform="rotate(-22 290 128)" strokeOpacity={0.3 - i * 0.042} />)}
      </svg>
      <div className="absolute left-[8%] top-1/2 flex h-[56%] w-[42%] -translate-y-1/2 flex-col justify-center gap-[9%] rounded-[1.1rem] bg-white/75 px-[6%] shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(22_56_107/0.04),0_18px_36px_-20px_rgb(22_56_107/0.35)]">
        {[100, 78, 90, 56].map((w, i) => <span key={i} className={`block h-[7%] min-h-1 rounded-full ${s.bar}`} style={{ width: `${w}%` }} />)}
      </div>
      {Icon && (
        <span className={`tile absolute right-[12%] top-1/2 aspect-square h-[46%] -translate-y-1/2 ${s.tile}`}>
          <Icon strokeWidth={1.4} className="size-[52%]" />
        </span>
      )}
    </div>
  )
}
