import Scene from '../../motion/Scene'
import { at, C, Paint } from '../../illustrations/scenery'
import { Block as IsoBlock, iso, poly, Wall } from '../../illustrations/iso'
import { Drum, Flask, PeoplePaint, Person, Seal, Slide } from '../../illustrations/people'
import { Belt, Coins, Cube, Flag, FlatGear, Lens, Sheet, Stack } from '../../illustrations/props'

/** Industries page: each sector's three common challenges, acted out. Same order as `challenges` in the text. */
const P = iso(90, 70)
const Block = (props) => <IsoBlock P={P} {...props} />
const xy = (...p) => P(...p).split(' ').map(Number)
const on = (place, children) => <g transform={`translate(${place})`}>{children}</g>
const draw = (d) => ({ pathLength: 1, strokeDasharray: 1, className: 'mg-draw', style: at(d, 0.8) })

const glyphs = {
  technology: [
    // Many everyday pieces; one of them is a real unknown
    () => [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => {
      const [x, y] = [-39 + c * 27, -39 + r * 27]
      return c === 1 && r === 1 ? (
        <g key="odd">
          <path d={poly(P(x, y, 0.5), P(x + 22, y, 0.5), P(x + 22, y + 22, 0.5), P(x, y + 22, 0.5))} fill={C.goldSoft} stroke={C.amber} strokeDasharray="3 3" />
          <Slide z={-32} d={0.7} t={1.4}><g className="mg-bob" style={{ '--t': '3s', '--y': '-3px' }}><Cube P={P} x={x} y={y} z={32} ink="gold" mark="?" /></g></Slide>
        </g>
      ) : <Block key={`${r}${c}`} x={x} y={y} w={22} d={22} h={9} ink={(r + c) % 2 ? 'sky' : 'white'} />
    })),
    // The sprint goes round and round; notes have to be caught on the way
    () => (
      <>
        <g transform="translate(90 72) scale(1.225 .707)" fill="none" strokeWidth="9" strokeLinecap="round">
          <circle r="42" stroke="#dcebf6" /><g className="mg-spin" style={{ '--t': '7s', transformBox: 'view-box', transformOrigin: '0 0' }}><path d="M42 0A42 42 0 0 1-12 40.2" stroke={C.blue} /><path d="M-42 0A42 42 0 0 1 12-40.2" stroke={C.aqua} /><path d="M-4 31l-12 8 9 11z" fill={C.blue} stroke={C.blue} strokeWidth="3" strokeLinejoin="round" /><path d="M4-31l12-8-9-11z" fill={C.aqua} stroke={C.aqua} strokeWidth="3" strokeLinejoin="round" /></g>
        </g>
        <Block x={-15} y={-15} w={30} d={30} h={5} ink="navy" />
        {[0, 1, 2, 3].map((i) => <Slide key={i} x={i % 2 ? 48 : -48} y={i > 1 ? 40 : -20} z={14} d={0.6 + i * 1} t={1}><g className="mg-show" style={at(0.6 + i, 0.3)}><Block x={-11} y={-11} z={5 + i * 5} w={22} d={22} h={4} ink={['white', 'gold', 'white', 'blue'][i]} /></g></Slide>)}
      </>
    ),
    // The tower keeps growing while finished boxes keep leaving
    (id) => (
      <>
        {[0, 1, 2, 3].map((i) => <g key={i} className="mg-drop" style={at(0.3 + i * 1, 0.8)}><Block x={-46} y={-40} z={i * 17} w={34} d={34} h={15} ink={['navy', 'blue', 'navy', 'gold'][i]} /><Wall at={P(-46, -6, i * 17 + 15)}>{[7, 13, 19].map((x) => <circle key={x} cx={x} cy="7.5" r="1.9" fill="#fff" className="mg-breathe" style={at(x / 8)} />)}</Wall></g>)}
        <Belt P={P} x={-20} y={14} w={74} wide={22} />
        {[0, 1.6, 3.2].map((d, i) => <g key={d} className="mg-go" style={{ offsetPath: `path('M${P(-12, 25, 10)}L${P(48, 25, 10)}')`, ...at(d, 4.8), animationIterationCount: 'infinite', animationTimingFunction: 'linear', '--rest': `${12 + i * 34}%` }}><IsoBlock P={iso(0, 0)} x={-7} y={-7} w={14} d={14} h={13} ink={i === 1 ? 'blue' : 'white'} /></g>)}
        <path d={`M${P(58, 25, 6)}l9 5`} stroke={C.gold} strokeWidth="4" strokeLinecap="round" /><path d={`M${P(66, 16, 6)}l5 11-13 1z`} fill={`url(#${id}-gold)`} />
      </>
    ),
  ],
  startups: [
    // The pile is high and the clock is running
    () => (
      <>
        <Stack P={P} x={-52} y={-26} w={32} len={42} n={13} t={4.2} d={0.2} gap={0.14} inks={['white', 'sky', 'white', 'white']} />
        <Drum P={P} x={28} y={12} r={29} h={7} ink="navy" />
        <g transform={`translate(${P(28, 12, 7)}) scale(1.225 .707)`}><circle r="25" fill="#fff" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0-22v4" stroke={C.navy} strokeOpacity=".45" strokeWidth="2" transform={`rotate(${i * 30})`} />)}<path d="M0 0L0-21A21 21 0 0 1 18.2 10.5z" fill={C.gold} opacity=".55" /><path d="M0 0V-13" stroke={C.navy} strokeWidth="3.4" strokeLinecap="round" transform="rotate(120)" /><g className="mg-spin" style={{ '--t': '4s', transformBox: 'view-box', transformOrigin: '0 0' }}><path d="M0 0V-20" stroke={C.blue} strokeWidth="2.6" strokeLinecap="round" /></g><circle r="3" fill={C.navy} /></g>
      </>
    ),
    // Money in hand rises and falls around the line it must not cross
    () => (
      <>
        {[[-48, 5], [-24, 7], [0, 3], [24, 2], [48, 6]].map(([x, n], i) => <g key={x}><Coins P={P} x={x} y={0} n={n} r={11.5} d={0.2 + i * 0.7} gap={0.09} /></g>)}
        <path d={`M${P(-62, 20, 14)}L${P(62, 20, 14)}`} stroke="#c0564a" strokeWidth="2.2" strokeDasharray="5 5" strokeLinecap="round" />
        <path d={`M${P(-48, 0, 44)}L${P(-24, 0, 52)}L${P(0, 0, 32)}L${P(24, 0, 28)}L${P(48, 0, 48)}`} fill="none" stroke={C.blue} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" {...draw(0.6)} style={at(0.6, 3)} />
        {[[-48, 44], [0, 32], [48, 48]].map(([x, z]) => { const [a, b] = xy(x, 0, z); return <circle key={x} cx={a} cy={b} r="3.4" fill="#fff" stroke={C.blue} strokeWidth="2" /> })}
      </>
    ),
    // One founder, three ways to pay for growth
    (id) => (
      <>
        {[[-62, -14, 'gold'], [-22, -54, 'blue'], [26, -46, 'navy']].map(([x, y, ink], i) => <g key={ink}><path d={`M${P(20, 26, 0.5)}L${P(x + 17, y + 17, 0.5)}`} stroke={[C.gold, C.blue, C.navy][i]} strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" /></g>)}
        {[[-22, -54, 'blue'], [26, -46, 'navy'], [-62, -14, 'gold']].map(([x, y, ink], i) => (
          <g key={ink} className="mg-drop" style={at(0.4 + i * 0.6, 0.8)}>
            <Block x={x} y={y} w={34} d={34} h={12} ink={ink} />
            {on(P(x + 17, y + 17, 12), ink === 'gold' ? <g className="mg-bob" style={{ '--t': '3s' }}><path d="M0-6V-22M0-13c-8 0-11-5-11-11 8 0 11 4 11 11zM0-17c0-8 4-12 12-12 0 8-4 12-12 12z" fill="#5d9f58" stroke="#5d9f58" strokeWidth="1.5" /></g>
              : ink === 'blue' ? <g className="mg-bob" style={{ ...at(0.6, 3) }}><rect x="-13" y="-27" width="26" height="19" rx="3" fill="#fff" stroke={C.blue} strokeOpacity=".5" /><path d="M-8-13l13-10" stroke={C.blue} strokeWidth="2" /><circle cx="-6" cy="-21" r="2.6" fill={C.blue} /><circle cx="5" cy="-14" r="2.6" fill={C.blue} /></g>
                : <g className="mg-bob" style={{ ...at(1.2, 3) }}><circle cy="-18" r="12" fill="#fff" stroke={C.navy} strokeOpacity=".3" /><path d="M0-18V-30A12 12 0 0 1 11.4-14.3z" fill={C.gold} /></g>)}
          </g>
        ))}
        <Person P={P} id={id} x={26} y={34} ink="blue" hair={2} />
      </>
    ),
  ],
  research: [
    // What happened in the lab has to become words on a page
    (id) => (
      <>
        <Drum P={P} x={-44} y={6} r={19} h={8} ink="blue" />
        <Flask P={P} id={id} x={-44} y={6} z={8} s={1.6}>{[0, 0.8, 1.6].map((d, i) => <circle key={d} cx={i * 3 - 3} cy="-12" r="1.7" fill={C.aqua} className="mg-float" style={{ ...at(d, 2.4), '--y': '-22px' }} />)}</Flask>
        {['a', 'b', 'c', 'd'].map((c, i) => <g key={c} className="mg-go" style={{ offsetPath: `path('M${P(-34, 0, 44)}Q${P(0, 0, 78)} ${P(30, 0, 14)}')`, ...at(0.4 + i * 0.7, 1.7), '--rest': `${24 + i * 14}%` }}><circle r="3.4" fill={[C.aqua, C.gold, C.blue, C.gold][i]} /></g>)}
        <Sheet P={P} x={6} y={-28} w={46} len={58} lines={5} d={1.3} />
      </>
    ),
    // Which cost belongs to which project?
    () => (
      <>
        {[[-36, -40, 'blue'], [-2, -6, 'gold'], [32, 28, 'navy']].map(([x, y, ink], i) => (
          <g key={ink}>
            <path d={`M${P(x - 34 + i * 2, y + 34, 0.5)}L${P(x + 11, y - 4, 0.5)}`} stroke={[C.blue, C.gold, C.navy][i]} strokeWidth="3" strokeLinecap="round" fill="none" {...draw(0.8 + i * 1)} />
            <Block x={x + 4} y={y - 24} w={24} d={24} h={26 + i * 3} ink={ink} />
            <Coins P={P} x={x - 32} y={y + 34} n={3 + (i % 2)} r={10} d={0.2 + i} gap={0.12} />
          </g>
        ))}
      </>
    ),
    // Three taps, one pot, and they must run in step
    () => (
      <>
        <Drum P={P} x={0} y={14} r={27} h={16} /><g transform={`translate(${P(0, 14, 16)}) scale(1.225 .707)`}><circle r="22" fill="#fbe6b4" /><circle r="22" fill="none" stroke={C.gold} strokeWidth="2" className="mg mg-ripple" style={{ '--t': '2.6s' }} /></g>
        {[[-56, -8, 'blue', 0], [-10, -54, 'gold', 0.7], [48, -26, 'navy', 1.4]].map(([x, y, ink, d]) => (
          <g key={ink}>
            <Block x={x - 9} y={y - 9} w={18} d={18} h={44} ink={ink} />
            {[0, 1, 2].map((k) => <g key={k} className="mg-go" style={{ offsetPath: `path('M${P(x + 4, y + 4, 40)}Q${P(x * 0.45, y * 0.45 + 8, 62)} ${P(0, 14, 18)}')`, ...at(d + k * 1.4, 1.5), '--rest': `${30 + k * 22}%` }}><ellipse rx="5.6" ry="3.6" fill={C.gold} stroke="#c08a2a" strokeOpacity=".5" /></g>)}
          </g>
        ))}
      </>
    ),
  ],
  healthcare: [
    // A long way from first idea to finish
    (id) => {
      const way = `M${P(-62, 40, 1)}L${P(-62, -34, 1)}L${P(-20, -34, 1)}L${P(-20, 34, 1)}L${P(22, 34, 1)}L${P(22, -34, 1)}L${P(62, -34, 1)}L${P(62, 28, 1)}`
      return (
        <>
          <path d={way} fill="none" stroke="#fff" strokeWidth="17" strokeLinejoin="round" strokeLinecap="round" /><path d={way} fill="none" stroke="#cfe2f1" strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
          <path d={way} fill="none" stroke={C.blue} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" {...draw(0.2)} style={{ ...at(0.2, 5), animationTimingFunction: 'linear' }} />
          <Flag P={P} x={-41} y={-34} h={24} s={0.75} /><Flag P={P} x={22} y={-34} h={24} s={0.75} /><Flag P={P} x={62} y={28} h={38} fill={C.gold} />
          <Person P={P} id={id} x={-62} y={52} ink="white" skin={1} hair={1} s={0.86} />
        </>
      )
    },
    // Records behind a lock, and a rule for every step
    () => (
      <>
        {[0, 1, 2].map((i) => <g key={i} className="mg-drop" style={at(0.2 + i * 0.35, 0.7)}><Drum P={P} x={-10} y={-10} z={i * 17} r={27} h={14} ink={['navy', 'blue', 'white'][i]} /></g>)}
        {on(P(16, 34, 6), <><ellipse cy="3" rx="22" ry="9" fill={C.navy} opacity=".12" /><g className="mg-move" style={{ ...at(1.4, 0.7), '--y': '-9px' }}><path d="M-10-28v-10a10 10 0 0 1 20 0v10" fill="none" stroke="#3a6599" strokeWidth="5.5" /></g><rect x="-18" y="-29" width="36" height="30" rx="6" fill="#f0c268" /><rect x="-18" y="-29" width="36" height="11" rx="5.5" fill="#fdeabc" opacity=".7" /><circle cy="-16" r="4.2" fill="#1d457c" /><path d="M0-15v7.5" stroke="#1d457c" strokeWidth="3.6" strokeLinecap="round" /></>)}
        <Seal x={136} y={28} d={2.3} r={9.5} />
      </>
    ),
    // Many parties round one table
    (id) => (
      <>
        <Person P={P} id={id} x={-46} y={-12} ink="white" hair={1} skin={1} /><Person P={P} id={id} x={-8} y={-48} ink="blue" hair={0} />
        <Drum P={P} x={0} y={0} r={8} h={14} /><Drum P={P} x={0} y={0} z={14} r={30} h={4.5} />
        <g transform={`translate(${P(0, 0, 19)})`} stroke={C.blue} strokeWidth="1.8" strokeLinecap="round">{[[-24, -7], [23, -8], [-22, 8], [24, 7]].map(([x, y], i) => <path key={i} d={`M0 0L${x} ${y}`} {...draw(0.4 + i * 0.6)} />)}</g>
        {on(P(0, 0, 19), <><circle r="6.5" fill={C.gold} stroke="#fff" strokeWidth="1.5" />{[[-24, -7], [23, -8], [-22, 8], [24, 7]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" fill={C.blue} className="mg mg-beat" style={at(i * 0.5, 2)} />)}</>)}
        <Person P={P} id={id} x={46} y={-6} ink="gold" skin={2} hair={1} /><Person P={P} id={id} x={-4} y={50} ink="navy" hair={2} />
      </>
    ),
  ],
  manufacturing: [
    // Two improvements on the line: does each one qualify?
    () => (
      <>
        <Belt P={P} x={-64} y={-14} w={128} wide={30} />
        <Slide x={-60} d={0.3} t={1.8}><Cube P={P} x={-6} y={-11} z={10} s={24} ink="blue" mark="ok" /></Slide>
        <Slide x={-52} d={1.5} t={1.8}><Cube P={P} x={-46} y={-11} z={10} s={24} ink="white" mark="?" /></Slide>
        <Seal x={105} y={18} d={2.4} />
      </>
    ),
    // The proof is on the shop floor, one tick at a time
    () => (
      <>
        <FlatGear P={P} x={-34} y={-14} r={27} teeth={10} t={11} ink="navy" h={8} /><FlatGear P={P} x={-14} y={-52} r={14} teeth={7} t={7.7} ink="gold" back />
        <Block x={8} y={-18} w={46} d={58} h={4} ink="blue" />
        <path d={poly(P(12, -13, 4.5), P(50, -13, 4.5), P(50, 36, 4.5), P(12, 36, 4.5))} fill="#fff" />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`matrix(.866 .5 -.866 .5 ${P(18, -5 + i * 11, 5)})`}><rect x="-3" y="-3" width="7" height="7" rx="1.5" fill="#e6f4fc" stroke={C.blue} strokeOpacity=".5" /><path d="M-1.5.5l1.8 2 3.6-4.4" fill="none" stroke="#2f7546" strokeWidth="2" strokeLinecap="round" {...draw(0.6 + i * 0.9)} /><path d={`M9 .5H${28 - (i % 2) * 6}`} stroke={C.navy} strokeOpacity=".3" strokeWidth="2.6" strokeLinecap="round" /></g>)}
        <Block x={24} y={-20} z={4} w={14} d={7} h={4} ink="gold" />
      </>
    ),
    // Silos that do not speak to each other
    () => (
      <>
        {[[-44, -30, 'white', 38], [2, -6, 'navy', 50], [46, 22, 'white', 34]].map(([x, y, ink, h], i) => (
          <g key={x}>
            {i > 0 && <path d={`M${P(x - 34, y - 21, 12)}L${P(x - 13, y - 8, 12)}`} stroke="#c0564a" strokeWidth="2.6" strokeDasharray="4 5" className="mg-breathe" style={at(i * 0.7)} />}
            <Drum P={P} x={x} y={y} r={16} h={h} ink={ink} />{[0.34, 0.68].map((k) => { const [a, b] = xy(x, y, h * k); return <path key={k} d={`M${a - 19.6} ${b}A19.6 11.3 0 0 0 ${a + 19.6} ${b}`} fill="none" stroke={i === 1 ? '#fff' : C.navy} strokeOpacity=".25" strokeWidth="1.5" /> })}
            {on(P(x, y, h), <path d="M-19.6 0A19.6 11.3 0 0 1 19.6 0C15-14-15-14-19.6 0z" fill={i === 1 ? '#8aa9cd' : '#e3edf7'} />)}
            {on(P(x + 6, y + 12, h * 0.52), <g className="mg mg-pop" style={at(0.6 + i * 0.8, 0.6)}><rect x="-7" y="-8" width="14" height="15" rx="3" fill={[C.aqua, C.gold, C.blue][i]} /><path d="M-3-3h6M-3 1h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></g>)}
          </g>
        ))}
      </>
    ),
  ],
  professional: [
    // Everything is done by hand, on paper
    (id) => (
      <>
        <Stack P={P} x={-30} y={-54} w={26} len={32} n={14} t={4} d={0.2} gap={0.12} /><Stack P={P} x={-62} y={-22} w={26} len={32} n={9} t={4} d={0.8} gap={0.14} inks={['white', 'sky', 'gold']} />
        <Person P={P} id={id} x={-4} y={10} ink="navy" skin={1} hair={1} arm="out" />
        <Stack P={P} x={24} y={-22} w={26} len={32} n={11} t={4} d={1.4} gap={0.14} inks={['sky', 'white']} />
        <g className="mg-land" style={{ offsetPath: `path('M${P(-48, -4, 42)}Q${P(-14, -6, 88)} ${P(37, -5, 47)}')`, ...at(3.2, 1.4) }}><IsoBlock P={iso(0, 0)} x={-13} y={-16} w={26} d={32} h={3} ink="white" /></g>
      </>
    ),
    // Tools that ought to be joined, and are not
    () => (
      <>
        {[[-54, -30, 'blue'], [-6, -46, 'gold'], [8, 4, 'navy'], [-42, 20, 'white']].map(([x, y, ink], i) => (
          <g key={ink} className="mg-bob" style={{ ...at(i * 0.7, 3.4), '--y': '-5px' }}><Block x={x} y={y} w={34} d={34} h={9} ink={ink} /><g transform={`matrix(.866 .5 -.866 .5 ${P(x + 17, y + 17, 9.5)})`} fill="none" stroke={ink === 'white' ? C.blue : '#fff'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{[<path key="a" d="M-9-6h18M-9 0h18M-9 6h11" />, <path key="b" d="M-8 8V0M0 8V-8M8 8V-3" stroke="#80560f" />, <path key="c" d="M-9-6h18v12H-9zM-9-6l9 7 9-7" />, <path key="d" d="M0-9v9h7M9 0A9 9 0 1 1 0-9" />][i]}</g></g>
        ))}
        {[[-18, -30, -8, -32], [-24, 8, -24, 18], [18, -10, 20, 0], [-4, 26, 6, 24]].map(([a, b, c, d], i) => <path key={i} d={`M${P(a, b, 3)}L${P(c, d, 3)}`} stroke="#c0564a" strokeWidth="3" strokeDasharray="2.5 4" className="mg-breathe" style={at(i * 0.5)} />)}
      </>
    ),
    // Among all that could be built, find the one that stands out
    () => (
      <>
        {[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => {
          const [x, y] = [-48 + c * 25, -44 + r * 25]
          const best = r === 1 && c === 2
          return <g key={`${r}${c}`}><Block x={x} y={y} w={19} d={19} h={best ? 8 : 8 + ((r * 5 + c * 3) % 4) * 3} ink={best ? 'gold' : (r + c) % 3 ? 'white' : 'sky'} />{best && [1, 2, 3].map((k) => <g key={k} className="mg-drop" style={at(2 + k * 0.3, 0.6)}><Block x={x} y={y} z={k * 9} w={19} d={19} h={8} ink="gold" /></g>)}</g>
        }))}
        {on(P(12, -10, 26), <g className="mg-move" style={{ ...at(0.3, 2), '--x': '-54px', '--y': '16px' }}><Lens r={19} /></g>)}
      </>
    ),
  ],
}

export default function ChallengeGlyph({ sector, i, className = '' }) {
  return (
    <Scene every={7} amount={0.5} className={className}>
      {(id) => (
        <svg viewBox="0 -26 180 152" className="block h-full w-full overflow-visible">
          <Paint id={id} /><PeoplePaint id={id} />
          <ellipse cx="90" cy="78" rx="84" ry="42" fill={C.navy} opacity=".05" />
          {glyphs[sector][i](id)}
        </svg>
      )}
    </Scene>
  )
}
