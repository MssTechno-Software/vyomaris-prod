import { at, C, Line } from '../../illustrations/scenery'
import { Block as IsoBlock, iso, poly, Wall } from '../../illustrations/iso'
import { Bubble, Drum, Flask, Person, Seal, Slide, Star } from '../../illustrations/people'
import { Belt, Board, Bulb, Coins, Cube, Flag, FlatGear, Heart, Lens, Panes, RobotArm, Sheet, Stack } from '../../illustrations/props'

/**
 * Industries page: what each practice does in each sector, one scene per sentence of `help`. Every scene stands
 * on a plate of 150 around (0, 0) and plays out in about four seconds; its last frame tells the whole story.
 */
const P = iso(0, 0)
const Block = (props) => <IsoBlock P={P} {...props} />
const xy = (...p) => P(...p).split(' ').map(Number)
const on = (place, children) => <g transform={`translate(${place})`}>{children}</g>
const floor = (x, y, w, d, z = 0.5) => poly(P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z))
const drawn = (d, t = 0.8) => ({ pathLength: 1, strokeDasharray: 1, className: 'mg-draw', style: at(d, t) })
const Say = ({ x, y, d, children, ...rest }) => on(`${x} ${y}`, <g className="mg mg-pop" style={{ ...at(d, 0.6), transformOrigin: '50% 100%' }}><Bubble {...rest}>{children}</Bubble></g>)
const Bars = ({ x, y, d, hs, w = 8, gap = 13, inks = [C.aqua, C.gold] }) => hs.map((h, i) => on(`${x + i * gap} ${y}`, <rect key={i} className="mg mg-y" style={at(d + i * 0.2, 0.7)} y={-h} width={w} height={h} rx="1.6" fill={inks[i % inks.length]} />)).map((el, i) => <g key={i}>{el}</g>)

const scenes = {
  technology: {
    // One card on the sprint board is real experimental work; it is written down as it moves
    sred: (id) => (
      <>
        <Board P={P} x={-68} y={-68} w={112} h={72}>
          {['#e6f4fc', '#eef4fa', '#fdf3d9'].map((f, c) => <g key={f}><rect x={6 + c * 34} y="7" width="31" height="58" rx="3" fill={f} /><rect x={10 + c * 34} y="11" width="14" height="3" rx="1.5" fill={C.navy} opacity=".35" /></g>)}
          {[[9, 19], [9, 34], [9, 49], [43, 34], [43, 49], [77, 40]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="25" height="11" rx="2" fill="#fff" stroke={C.navy} strokeOpacity=".14" /><rect x={x + 4} y={y + 4} width="13" height="2.6" rx="1.3" fill={C.navy} opacity=".25" /></g>)}
          <g className="mg-move" style={{ ...at(0.6, 1.8), '--x': '-68px' }}><rect x="77" y="19" width="25" height="16" rx="2.5" fill={C.blue} /><rect x="81" y="23" width="16" height="3" rx="1.5" fill="#fff" /><rect x="81" y="28.5" width="10" height="3" rx="1.5" fill="#fff" opacity=".7" /></g>
        </Board>
        <Person P={P} id={id} x={-46} y={6} ink="blue" hair={2} arm="out" />
        <Sheet P={P} x={-16} y={-8} w={54} len={64} lines={6} d={1} />
        {on(P(18, 42, 2), <g className="mg-move" style={{ ...at(1, 3), '--x': '6px', '--y': '-38px' }}><path d="M0 0l3-9L19-29l7 5.5L10-3.4z" fill={C.gold} /><path d="M0 0l3-9 7 5.6z" fill="#fff" stroke={C.navy} strokeOpacity=".3" /></g>)}
        <Seal x={82} y={-47} d={2.6} />
      </>
    ),
    // Three steps of a growth plan, a programme for each: new ideas, new people, first sales
    grants: (id) => (
      <>
        {[0, 1, 2].map((i) => <g key={i}><Block x={-68 + i * 46} y={-50} w={44} d={46} h={14 + i * 20} ink={['white', 'gold', 'white'][i]} /></g>)}
        {on(P(-46, -27, 14), <g className="mg mg-pop" style={at(0.6, 0.7)}><Bulb /></g>)}
        <g className="mg-drop" style={at(1.6, 0.8)}><Person P={P} id={id} x={0} y={-27} z={34} ink="gold" skin={1} hair={1} /></g>
        <g className="mg-drop" style={at(2.6, 0.8)}><Block x={34} y={-38} z={54} w={24} d={24} h={18} ink="blue" /><Wall at={P(34, -14, 72)}><path d="M9 0h6v18H9z" fill="#fff" opacity=".5" /></Wall></g>
        {[-46, 0, 46].map((x, i) => <Coins key={x} P={P} x={x} y={30} n={3 + i} r={12} d={0.9 + i} />)}
        {[-46, 0, 46].map((x, i) => <path key={x} d={`M${P(x, 14, 0.5)}L${P(x, 1, 0.5)}`} stroke={C.gold} strokeWidth="3" strokeLinecap="round" {...drawn(1.1 + i, 0.5)} />)}
      </>
    ),
    // How long is the runway? Three dials are set before take-off
    finance: (id) => (
      <>
        <Board P={P} x={-68} y={-68} w={104} h={66} ink="navy" face="#0f2850">
          {[[16, 62, C.aqua], [33, 38, C.gold], [50, 74, '#fff']].map(([y, x, f], i) => <g key={y}><rect x="12" y={y - 1.5} width="80" height="3" rx="1.5" fill="#fff" opacity=".22" /><rect x="12" y={y - 1.5} width={x - 12} height="3" rx="1.5" fill={f} className="mg mg-x" style={at(0.4 + i * 0.6, 0.9)} /><g className="mg-move" style={{ ...at(0.4 + i * 0.6, 0.9), '--x': `${12 - x}px` }}><circle cx={x} cy={y} r="5.4" fill="#fff" /><circle cx={x} cy={y} r="2.4" fill={f === '#fff' ? C.blue : f} /></g></g>)}
        </Board>
        <Person P={P} id={id} x={50} y={-34} ink="navy" skin={1} hair={1} arm="back" />
        <Block x={-70} y={8} w={140} d={36} h={4} ink="navy" />
        <path d={`M${P(-62, 26, 4.5)}L${P(64, 26, 4.5)}`} stroke="#fff" strokeWidth="2.6" strokeDasharray="8 8" />
        {[-60, -30, 0, 30, 60].map((x, i) => <circle key={x} cx={xy(x, 46, 5)[0]} cy={xy(x, 46, 5)[1]} r="2.4" fill={C.gold} className="mg-breathe" style={at(i * 0.3)} />)}
        <g className="mg-land" style={{ offsetPath: `path('M${P(-60, 26, 9)}L${P(6, 26, 9)}Q${P(34, 26, 10)} ${P(54, 14, 52)}')`, ...at(2, 2.4), '--turn': 'auto' }}><path d="M-15 0L16-1 -9-11zM-15 0L16-1-6 8z" fill="#fff" stroke={C.navy} strokeOpacity=".35" /><path d="M-9 0L16-1-13 4z" fill={C.aqua} /></g>
      </>
    ),
  },
  startups: {
    // A small note every day; the claim file fills by itself
    sred: (id) => (
      <>
        <Board P={P} x={-68} y={-66} w={96} h={80}>
          <path d="M0 0h96v17H0z" fill={C.blue} />{[16, 80].map((x) => <rect key={x} x={x - 2} y="-5" width="4" height="13" rx="2" fill="#1d457c" />)}
          {Array.from({ length: 15 }, (_, i) => { const [x, y] = [8 + (i % 5) * 16.6, 23 + Math.floor(i / 5) * 18]; return <g key={i}><rect x={x} y={y} width="14" height="14" rx="2.5" fill="#e6f4fc" />{i < 12 && <path d={`M${x + 3.4} ${y + 7.4}l2.8 3 5-6`} fill="none" stroke="#2f7546" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...drawn(0.4 + i * 0.26, 0.35)} />}</g> })}
        </Board>
        <Person P={P} id={id} x={46} y={-34} ink="gold" hair={2} arm="back" />
        <Block x={-30} y={16} w={46} d={42} h={4} ink="blue" />
        <Stack P={P} x={-24} y={20} z={4} w={34} len={34} n={7} t={3.4} d={0.7} gap={0.45} />
        {on(P(-52, 30, 0), <><path d="M-8-13v11C-8 3 8 3 8-2v-11z" fill="#fff" stroke={C.navy} strokeOpacity=".2" /><ellipse cy="-13" rx="8" ry="4" fill="#8a5a2e" stroke="#fff" /><path d="M8-10c7-1 7 8 0 7" fill="none" stroke="#cbdaea" strokeWidth="2.6" /></>)}
      </>
    ),
    // Many programmes, little time: the one that fits goes first
    grants: (id) => (
      <>
        <Block x={-66} y={-44} w={40} d={40} h={22} /><Block x={-22} y={-44} w={40} d={40} h={42} ink="gold" /><Block x={22} y={-44} w={40} d={40} h={12} />
        {[['2', -66, 22], ['1', -22, 42], ['3', 22, 12]].map(([n, x, h]) => <Wall key={n} at={P(x, -4, h)}><text x="20" y={Math.min(h * 0.5 + 7, 26)} textAnchor="middle" fontSize={h < 20 ? 12 : 18} fontWeight="700" fill={n === '1' ? '#80560f' : C.blue}>{n}</text></Wall>)}
        {[[-60, 22, 2.2, 'sky'], [28, 12, 2.7, 'sky'], [-16, 42, 1.1, 'white']].map(([x, z, d, ink]) => <Slide key={x} y={46} z={8} d={d} t={1.2}><Board P={P} x={x} y={-28} z={z} w={28} h={32} ink={ink}>{ink === 'white' ? <><path d="M0 0h28v8H0z" fill={C.gold} /><rect x="5" y="14" width="18" height="3" rx="1.5" fill={C.navy} opacity=".4" /><rect x="5" y="21" width="12" height="3" rx="1.5" fill={C.navy} opacity=".25" /></> : <><rect x="5" y="8" width="18" height="3" rx="1.5" fill={C.navy} opacity=".25" /><rect x="5" y="15" width="12" height="3" rx="1.5" fill={C.navy} opacity=".18" /></>}</Board></Slide>)}
        {on(P(-2, -26, 92), <Star d={2} s={0.8} />)}
        {[[2, 26], [34, 14]].map(([x, y]) => <g key={x} opacity=".75"><Block x={x} y={y} w={24} d={30} h={3} ink="grey" /></g>)}
        <Person P={P} id={id} x={-42} y={36} ink="gold" skin={2} hair={1} arm="out" />
      </>
    ),
    // The first model goes on the wall, investors ask, the answer holds
    finance: (id) => (
      <>
        <Board P={P} x={-62} y={-68} w={108} h={74} ink="navy" face="#0f2850">
          <path d="M12 60h84" stroke="#fff" strokeOpacity=".3" /><Bars x={16} y={60} d={0.4} hs={[12, 17, 15, 25, 33]} w={9} gap={16} inks={[C.aqua]} />
          <path d="M18 42l16-6 16 2 16-13 18-9" fill="none" stroke={C.gold} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...drawn(1.2, 1.2)} />
        </Board>
        <Person P={P} id={id} x={-56} y={-26} ink="navy" hair={0} arm="out" />
        <Block x={-26} y={14} w={74} d={16} h={12} ink="blue" />
        <Person P={P} id={id} x={-8} y={44} ink="white" skin={2} hair={1} /><Person P={P} id={id} x={34} y={42} ink="gold" skin={0} hair={2} />
        <Say x={-54} y={-26} d={1.8} side={-1} w={34} h={30}><g><text x="17" y="22" textAnchor="middle" fontSize="20" fontWeight="700" fill={C.amber}>?</text></g></Say>
        <Seal x={64} y={-56} d={3} r={11} />
      </>
    ),
  },
  research: {
    // Uncertainty, hypothesis, outcome: one leads to the next
    sred: (id) => (
      <>
        {[-48, 2, 52].map((x, i) => <g key={x}><Drum P={P} x={x} y={-26} r={19} h={12 + i * 7} ink={['white', 'white', 'blue'][i]} /></g>)}
        {[-23, 27].map((x, i) => <path key={x} d={`M${P(x - 4, 0, 0.5)}L${P(x + 10, 0, 0.5)}m-7 2.5l7-2.5-2-6`} fill="none" stroke={C.blue} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" {...drawn(1 + i * 1.3, 0.6)} />)}
        <g className="mg-drop" style={at(0.4, 0.8)}><Cube P={P} x={-59} y={-37} z={12} s={22} ink="gold" mark="?" /></g>
        <g className="mg-drop" style={at(1.6, 0.8)}><Flask P={P} id={id} x={2} y={-26} z={19} s={1.45}>{[0, 0.8].map((d) => <circle key={d} cx={d * 4 - 2} cy="-13" r="1.8" fill={C.aqua} className="mg-float" style={{ ...at(d, 2.2), '--y': '-22px' }} />)}</Flask></g>
        <g className="mg-drop" style={at(2.9, 0.8)}><Cube P={P} x={41} y={-37} z={26} s={22} ink="white" mark="ok" /></g>
        <Person P={P} id={id} x={-40} y={40} ink="white" skin={1} hair={1} arm="out" />
        <Sheet P={P} x={-2} y={18} w={40} len={42} lines={3} d={1.4} />
      </>
    ),
    // A grant on one side, the tax credit on the other: weigh them together
    grants: (id) => {
      const [bx, by] = xy(0, -14, 84)
      return (
        <>
          <Drum P={P} x={0} y={-14} r={25} h={7} ink="navy" /><path d={`M${bx} ${by + 78}V${by}`} stroke="#3a6599" strokeWidth="8" strokeLinecap="round" /><path d={`M${bx - 2} ${by + 72}V${by + 4}`} stroke="#8aa9cd" strokeWidth="2" strokeLinecap="round" />
          {[[-1, 'gold', '-17px'], [1, 'blue', '17px']].map(([side, ink, dy]) => (
            <g key={ink} transform={`translate(${bx + side * 58} ${by})`}><g className="mg-balance" style={{ ...at(0.8, 2.6), '--y': dy }}>
              <path d="M0 0L-22 40M0 0L22 40" stroke={C.navy} strokeOpacity=".5" strokeWidth="1.6" /><path d="M-27 40a27 12 0 0 0 54 0z" fill="#c3d3e4" /><ellipse cy="40" rx="27" ry="10" fill="#fff" stroke={C.navy} strokeOpacity=".2" />
              <g transform="translate(0 40)"><IsoBlock P={iso(0, 0)} x={-10} y={-10} w={20} d={20} h={19} ink={ink} />{ink === 'gold' ? <g transform="translate(0 -19)"><Coins P={P} x={0} y={0} n={2} r={8} /></g> : <Wall at="-17.3 -14"><path d="M5 9l3.5 3.8 6.5-7.6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></Wall>}</g>
            </g></g>
          ))}
          <g transform={`translate(${bx} ${by})`}><g className="mg-tilt" style={{ ...at(0.8, 2.6), '--a': '16deg' }}><path d="M-58 0H58" stroke={C.gold} strokeWidth="6.5" strokeLinecap="round" /><path d="M-56-1.5H56" stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" /><circle cx="-58" r="4" fill="#1d457c" /><circle cx="58" r="4" fill="#1d457c" /></g><circle r="8" fill="#1d457c" /><circle r="3" fill="#fff" /></g>
          <Person P={P} id={id} x={-32} y={46} ink="gold" hair={0} arm="out" /><Seal x={bx} y={by - 20} d={3.4} r={10} />
        </>
      )
    },
    // Long projects side by side, with money arriving before each stretch
    finance: (id) => (
      <>
        {[[-66, -60, 92, 'blue'], [-38, -36, 102, 'gold'], [-12, -12, 78, 'navy']].map(([x, y, w, ink], i) => <g key={ink} className="mg-move" style={{ ...at(0.2 + i * 0.4, 1), '--x': '-26px', '--y': '-15px' }}><Block x={x} y={y} w={w} d={18} h={9} ink={ink} /></g>)}
        <path d={`M${P(-68, 14, 0.5)}L${P(68, 14, 0.5)}`} stroke={C.navy} strokeOpacity=".3" strokeWidth="2.4" strokeLinecap="round" />
        {[-54, -18, 18, 54].map((x) => <path key={x} d={`M${P(x, 9, 0.5)}L${P(x, 19, 0.5)}`} stroke={C.navy} strokeOpacity=".4" strokeWidth="2.4" strokeLinecap="round" />)}
        {[[-54, 4], [-18, 3], [18, 5], [54, 4]].map(([x, n], i) => <Coins key={x} P={P} x={x} y={38} n={n} r={12.5} d={0.8 + i * 0.75} gap={0.13} />)}
        <Slide x={-116} d={0.7} t={3.2}><path d={poly(P(54, -66, 0), P(54, 18, 0), P(54, 18, 48), P(54, -66, 48))} fill={C.aqua} opacity=".22" stroke={C.blue} strokeOpacity=".5" /></Slide>
        <Person P={P} id={id} x={-62} y={-12} ink="navy" skin={2} hair={1} arm="out" />
      </>
    ),
  },
  healthcare: {
    // Phase after phase, the record grows with the programme
    sred: (id) => (
      <>
        <Board P={P} x={-50} y={-70} w={88} h={54} ink="navy" face="#0f2850"><path d="M8 28h18l5-9 6 16 8-32 9 42 6-17h20" fill="none" stroke={C.aqua} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...drawn(0.2, 3.4)} /></Board>
        {[-66, -31, 4, 39].map((x, i) => <g key={x}><Block x={x} y={-22} w={30} d={36} h={5} ink={['sky', 'sky', 'sky', 'blue'][i]} /><Stack P={P} x={x + 4} y={-18} z={5} w={21} len={27} n={2 + i * 2} t={3.6} d={0.5 + i * 0.8} gap={0.1} inks={i === 3 ? ['white', 'gold'] : ['white', 'sky']} /></g>)}
        <path d={`M${P(-60, 30, 0.5)}L${P(60, 30, 0.5)}`} stroke={C.blue} strokeOpacity=".45" strokeWidth="2.4" strokeDasharray="5 6" strokeLinecap="round" />
        <g className="mg-land" style={{ offsetPath: `path('M${P(-60, 34)}L${P(44, 34)}')`, ...at(0.5, 3.2) }}><Person P={() => '0 0'} id={id} ink="white" skin={1} hair={1} arm="back" /></g>
      </>
    ),
    // Which programmes are meant for a health innovation?
    grants: (id) => (
      <>
        {[[-66, -62, 0.9], [-8, -66, 1.7], [30, -34, 2.5]].map(([x, y, d], i) => (
          <g key={x} className="mg-drop" style={at(d, 0.8)}><Board P={P} x={x} y={y} w={36} h={46} ink={i === 1 ? 'gold' : 'white'}>{[
            <path key="a" d="M15 8h6v6h6v6h-6v6h-6v-6H9v-6h6z" fill="#0b74c5" />, <g key="b" fill="none" stroke="#80560f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 24l7-8 5 4 7-9M23 11h5v5" /></g>, <path key="c" d="M9 12h18v13H9zM9 12l3-4h12l3 4M18 8v17" fill="none" stroke={C.navy} strokeWidth="2.2" strokeLinejoin="round" />][i]}<rect x="8" y="33" width="20" height="3.2" rx="1.6" fill={C.navy} opacity=".3" /></Board></g>
        ))}
        <Drum P={P} x={-8} y={2} r={29} h={10} ink="blue" /><g transform={`translate(${P(-8, 2, 10)}) scale(1.225 .707)`}><circle r="20" fill="none" stroke="#fff" strokeWidth="2.6" className="mg mg-ripple" style={{ '--t': '2.4s' }} /></g>
        {on(P(-8, 2, 40), <Heart id={id} s={1.15} />)}
        <Person P={P} id={id} x={-58} y={34} ink="gold" hair={2} arm="out" />
        <Coins P={P} x={40} y={34} n={5} r={13} d={2.4} />
      </>
    ),
    // Each gate that opens releases the next round of money
    finance: (id) => (
      <>
        <Block x={-72} y={-26} w={144} d={30} h={5} ink="navy" /><path d={`M${P(-66, -11, 5.5)}L${P(66, -11, 5.5)}`} stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeDasharray="6 7" />
        {[-46, 0, 46].map((x, i) => (
          <g key={x}>
            <Block x={x - 3} y={-35} w={7} d={7} h={46} /><Block x={x - 5} y={-37} z={46} w={11} d={52} h={9} ink={['white', 'gold', 'blue'][i]} /><Block x={x - 3} y={6} w={7} d={7} h={46} />
            <Seal x={xy(x, -11, 72)[0]} y={xy(x, -11, 72)[1]} d={1 + i} />
            <Coins P={P} x={x + 4} y={36} n={2 + i * 2} r={12.5} d={1.2 + i} gap={0.12} />
          </g>
        ))}
        <g className="mg-land" style={{ offsetPath: `path('M${P(-68, -11, 6)}L${P(62, -11, 6)}')`, ...at(0.3, 3.6), animationTimingFunction: 'linear' }}><IsoBlock P={iso(0, 0)} x={-8} y={-8} w={16} d={16} h={14} ink="blue" /><path d="M-7-13.5L0-9.5 7-13.5" fill="none" stroke="#fff" strokeWidth="1.6" /></g>
        <Person P={P} id={id} x={-62} y={40} ink="navy" skin={0} hair={1} arm="out" />
      </>
    ),
  },
  manufacturing: {
    // Routine parts roll on; the arm lifts out the one that is an experiment
    sred: (id) => (
      <>
        <RobotArm P={P} x={-22} y={-52} s={1.12} a="26deg" b="2deg" t={4.4} />
        <Belt P={P} x={-72} y={-26} w={144} wide={28} />
        {[0, 1.5, 3].map((d, i) => <g key={d} className="mg-go" style={{ offsetPath: `path('M${P(-64, -12, 10)}L${P(64, -12, 10)}')`, ...at(d, 4.5), animationIterationCount: 'infinite', animationTimingFunction: 'linear', '--rest': `${12 + i * 36}%` }}><IsoBlock P={iso(0, 0)} x={-8} y={-8} w={16} d={16} h={15} /></g>)}
        <Drum P={P} x={28} y={36} r={25} h={8} ink="blue" />
        <Slide y={-48} z={26} d={1.2} t={1.6}><Cube P={P} x={17} y={25} z={8} s={22} ink="gold" mark="?" /></Slide>
        <Flask P={P} id={id} x={-14} y={40} s={1.15} /><Person P={P} id={id} x={-50} y={32} ink="white" skin={2} hair={1} arm="out" />
        {on(P(28, 36, 46), <Seal x={0} y={-12} d={3} r={9.5} />)}
      </>
    ),
    // New machines come in; output climbs
    grants: (id) => (
      <>
        <RobotArm P={P} x={-32} y={-34} s={1.3} a="-14deg" b="16deg" t={3.2}><rect x="-6.5" y="29" width="13" height="12" rx="2" fill="#4bb0e6" /></RobotArm>
        {[0, 1, 2].map((i) => <g key={i}>{Array.from({ length: i + 2 }, (_, k) => <g key={k} className="mg-drop" style={at(0.8 + i * 0.7 + k * 0.2, 0.6)}><Block x={2 + i * 23} y={-58} z={k * 14} w={19} d={19} h={13} ink={i === 2 ? 'gold' : 'white'} /></g>)}</g>)}
        <FlatGear P={P} x={-34} y={30} r={24} teeth={10} t={10} ink="gold" h={7} /><FlatGear P={P} x={4} y={12} r={14} teeth={7} t={7} ink="blue" back h={7} />
        <Coins P={P} x={62} y={0} n={5} r={13} d={1.8} /><Person P={P} id={id} x={62} y={42} ink="gold" skin={1} hair={1} arm="back" />
      </>
    ),
    // Buy a machine, build on, or take over: each is held against the cash there is
    finance: (id) => (
      <>
        <Block x={-70} y={-48} w={36} d={36} h={6} /><Block x={-64} y={-42} z={6} w={24} d={24} h={26} ink="blue" /><Wall at={P(-64, -18, 32)}><circle cx="12" cy="11" r="7" fill="#fff" /><path d="M12 11l4-4" stroke={C.gold} strokeWidth="2.4" strokeLinecap="round" /><path d="M4 21.5h16" stroke="#fff" strokeOpacity=".7" strokeWidth="2" /></Wall>
        <Block x={-24} y={-48} w={46} d={36} h={6} /><Block x={-20} y={-42} z={6} w={18} d={24} h={30} /><Wall at={P(-20, -18, 36)}><Panes x={3} y={5} cols={2} rows={2} w={4.5} h={6} dx={7} dy={11} fill="#7cc6ee" /></Wall>
        <g fill={C.goldSoft} fillOpacity=".75" stroke={C.amber} strokeDasharray="3 3" strokeLinejoin="round"><path d={poly(P(-2, -18, 36), P(18, -18, 36), P(18, -18, 6), P(-2, -18, 6))} /><path d={poly(P(18, -42, 36), P(18, -18, 36), P(18, -18, 6), P(18, -42, 6))} /><path d={poly(P(-2, -42, 36), P(18, -42, 36), P(18, -18, 36), P(-2, -18, 36))} /></g>
        <Block x={32} y={-48} w={38} d={36} h={6} /><Block x={36} y={-42} z={6} w={14} d={24} h={22} ink="navy" /><Block x={54} y={-42} z={6} w={14} d={24} h={32} ink="navy" />
        {[[-52, 50], [0, 56], [52, 56]].map(([x, z], i) => { const [a, b] = xy(x, -30, z); return <Seal key={x} x={a} y={b - 6} d={1 + i * 0.9} ok={i !== 1} /> })}
        {[-52, 0, 52].map((x, i) => <path key={x} d={`M${P(0, 26, 0.5)}L${P(x, -4, 0.5)}`} fill="none" stroke={C.blue} strokeOpacity=".55" strokeWidth="2.6" strokeLinecap="round" {...drawn(0.7 + i * 0.9, 0.5)} />)}
        <Drum P={P} x={4} y={32} r={21} h={5} ink="navy" /><Coins P={P} x={4} y={32} z={5} n={6} r={15} d={0.1} gap={0.1} />
        <Person P={P} id={id} x={-46} y={34} ink="navy" hair={2} arm="out" />
      </>
    ),
  },
  professional: {
    // Is the software built in-house R&D? It is examined point by point
    sred: (id) => (
      <>
        <Block x={-58} y={-26} w={86} d={48} h={6} ink="navy" /><path d={floor(-52, -20, 74, 24, 6.5)} fill="#3a6599" />{[0, 1, 2].map((r) => <path key={r} d={`M${P(-48, -15 + r * 7, 7)}L${P(18, -15 + r * 7, 7)}`} stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeDasharray="5 3" />)}<path d={floor(-26, 8, 22, 10, 6.5)} fill="#8aa9cd" />
        <Board P={P} x={-58} y={-32} z={6} w={86} h={58} ink="navy" face="#0f2850">{[[10, 26, C.aqua], [18, 44, '#fff'], [18, 28, C.gold], [26, 40, C.aqua], [18, 34, '#fff'], [10, 18, C.gold]].map(([x, w, f], i) => <Line key={i} x={x} y={10 + i * 7} w={w} h={3.6} fill={f} o={0.9} d={0.2 + i * 0.25} />)}</Board>
        {on(P(-14, -26, 40), <g className="mg-sweep"><Lens r={17} /></g>)}
        <Board P={P} x={36} y={-24} w={34} h={56}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(8 ${13 + i * 15})`}><circle r="4.6" fill="#e6f4fc" /><path d="M-2.4.2l1.8 2 3.2-3.8" fill="none" stroke="#2f7546" strokeWidth="2" strokeLinecap="round" {...drawn(1 + i * 0.8, 0.4)} /><rect x="8" y="-1.5" width={13 - i * 2} height="3" rx="1.5" fill={C.navy} opacity=".3" /></g>)}</Board>
        <Person P={P} id={id} x={-28} y={46} ink="blue" skin={1} hair={1} arm="out" /><Seal x={xy(53, -20, 72)[0]} y={xy(53, -20, 72)[1]} d={3.3} r={10} />
      </>
    ),
    // Paper gives way to screens, and the team learns to use them
    grants: (id) => (
      <>
        <Board P={P} x={-62} y={-68} w={100} h={68} ink="navy" face="#0f2850">
          <path d="M50 14l26 11-26 11-26-11z" fill={C.gold} className="mg mg-pop" style={at(0.5, 0.7)} /><path d="M36 31v11c8 6 20 6 28 0V31L50 37z" fill="#fff" className="mg mg-pop" style={at(0.8, 0.7)} /><path d="M76 25v15" stroke={C.gold} strokeWidth="2.4" strokeLinecap="round" /><circle cx="76" cy="43" r="2.6" fill={C.gold} />
          <Line x={20} y={55} w={60} h={4} fill={C.aqua} o={1} d={1.2} />
        </Board>
        <Person P={P} id={id} x={54} y={-42} ink="gold" hair={2} arm="back" />
        {[-52, -8].map((x, i) => (
          <g key={x}>
            <Block x={x} y={2} w={36} d={28} h={15} /><Slide z={26} d={1.6 + i * 0.5} t={0.8}><Block x={x + 7} y={6} z={15} w={22} d={18} h={2.5} ink="navy" /><path d={floor(x + 9, 8, 18, 14, 18)} fill="#7cd0f4" /></Slide>
            <g className="mg-hide" style={at(1.4 + i * 0.5, 0.4)} opacity="0"><Stack P={P} x={x + 7} y={5} z={15} w={20} len={22} n={5} t={3.4} /></g>
            <Person P={P} id={id} x={x + 18} y={46} ink={i ? 'white' : 'blue'} skin={i ? 2 : 0} hair={i ? 1 : 0} />
          </g>
        ))}
        <Coins P={P} x={52} y={28} n={5} r={13} d={2.5} />
      </>
    ),
    // What the firm is worth, who takes it over, and what joins it
    finance: (id) => (
      <>
        <Block x={-52} y={-58} w={42} d={40} h={74} ink="blue" /><Wall at={P(-52, -18, 74)}><Panes x={5} y={7} cols={4} rows={5} w={6} h={8} dx={9} dy={13} lit={[6, 13]} /></Wall><Wall side="right" at={P(-10, -18, 74)}><Panes x={5} y={7} cols={3} rows={5} w={7} h={8} dx={11} dy={13} o={0.5} /></Wall>
        {on(P(-66, -14, 0), <><path d="M0 0V-76" stroke={C.navy} strokeWidth="2.6" strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${-8 - i * 16}h6`} stroke={C.navy} strokeWidth="2" />)}<g className="mg-move" style={{ ...at(0.4, 1.4), '--y': '58px' }}><path d="M-3-70l-13-6v12z" fill={C.gold} stroke="#fff" /></g></>)}
        <Slide x={56} d={2.8} t={1.4}><Block x={8} y={-56} w={40} d={36} h={44} ink="gold" /><Wall at={P(8, -20, 44)}><Panes x={5} y={7} cols={3} rows={3} w={7} h={7} dx={11.5} dy={12} fill="#fff" /></Wall></Slide>
        <g className="mg-show" style={at(4, 0.4)}><Block x={-10} y={-46} z={24} w={18} d={16} h={8} /></g>
        <Person P={P} id={id} x={-30} y={34} ink="navy" hair={0} arm="out" /><Person P={P} id={id} x={30} y={0} ink="blue" skin={1} hair={1} arm="back" />
        <g className="mg-land" style={{ offsetPath: `path('M${P(-18, 26, 24)}Q${P(2, 16, 50)} ${P(16, 6, 24)}')`, ...at(1.6, 1.3), '--rest': '50%' }}><circle cx="-7" r="5.6" fill="none" stroke="#d39a36" strokeWidth="3.4" /><path d="M-2 0h15m-4 0v5m4-5v4" stroke="#d39a36" strokeWidth="3.2" strokeLinecap="round" /></g>
        <Flag P={P} x={-31} y={-38} z={74} h={22} fill={C.gold} s={0.9} />
      </>
    ),
  },
}
export default scenes
