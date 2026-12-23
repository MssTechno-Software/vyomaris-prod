import { useEffect, useId, useRef, useState } from 'react'
import usePlay from '../../../hooks/usePlay'
import { Paint } from '../../illustrations/scenery'
import { iso, Plate } from '../../illustrations/iso'
import { PeoplePaint } from '../../illustrations/people'
import scenes from './practiceScenes'

/**
 * How the three practices help one sector: three plates in a row, each above its own words. They take turns:
 * the plate in play rises and acts out its sentence while the bar over the words runs. A click picks one.
 * On phones the camera shows one plate at a time.
 */
const TURN = 5600
const HOLD = 13000
const P = iso(0, 0)
const looks = {
  sred: { bar: 'bg-blue', name: 'text-blue-ink', on: 'bg-[#eaf6fd]' },
  grants: { bar: 'bg-gold', name: 'text-gold-ink', on: 'bg-gold-soft' },
  finance: { bar: 'bg-navy', name: 'text-navy', on: 'bg-[#edf2f8]' },
}

export default function PracticeStage({ sector, items }) {
  const ref = useRef(null)
  const play = usePlay(ref, 0.35)
  const id = `ps${useId().replace(/\W/g, '')}`
  const [[step, held], go] = useState([0, false])
  const time = held ? HOLD : TURN

  useEffect(() => {
    if (!play) return
    const timer = setTimeout(() => go(([s]) => [(s + 1) % items.length, false]), time)
    return () => clearTimeout(timer)
  }, [play, step, time, items.length])

  return (
    <div ref={ref} className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_0_0_1px_rgb(22_56_107/0.06),0_30px_60px_-40px_rgb(22_56_107/0.5)]">
      <div aria-hidden className="relative overflow-hidden bg-[linear-gradient(180deg,#e3f3fc,#f7fbfe_78%,#fff)] [container-type:inline-size]">
        <div
          className="transition-transform duration-1000 ease-[cubic-bezier(0.6,0,0.2,1)] motion-reduce:transition-none max-md:w-[270cqw] max-md:translate-x-[calc(50cqw-(var(--i)+0.5)*90cqw)]"
          style={{ '--i': step }}
        >
          <svg viewBox="0 0 900 292" className="block w-full" fontFamily="'Geist Variable', system-ui, sans-serif">
            <Paint id={id} /><PeoplePaint id={id} />
            {items.map(({ key }, i) => {
              const on = i === step
              return (
                <g key={key} transform={`translate(${150 + i * 300} 184)`}>
                  <g className={`transition-[opacity,translate] duration-700 ease-out-expo ${on || !play ? '' : 'opacity-60 translate-y-2'}`}>
                    <Plate P={P} size={150} ink={['sky', 'white', 'white'][i]} />
                    <g key={on ? 'on' : 'off'} data-play={on && play}>{scenes[sector][key](id)}</g>
                  </g>
                </g>
              )
            })}
          </svg>
        </div>
      </div>
      <dl data-play={play} className="grid md:grid-cols-3">
        {items.map(({ key, name, text }, i) => {
          const on = i === step && play
          const look = looks[key]
          return (
            <div key={key} className={`group relative px-6 pb-6 pt-5 transition-colors duration-500 md:pb-8 ${on ? look.on : ''}`}>
              <span aria-hidden className="block h-1 overflow-hidden rounded-full bg-navy/10"><span key={on ? 'on' : 'off'} className={`block h-full rounded-full ${look.bar} ${on ? 'mg mg-x' : play ? 'opacity-0' : ''}`} style={{ '--t': `${time}ms`, animationTimingFunction: 'linear' }} /></span>
              <dt className={`mt-4 text-[1.15rem] font-semibold ${look.name}`}>
                <button type="button" onClick={() => go([i, true])} aria-pressed={i === step} className="text-left after:absolute after:inset-0 after:content-['']">{name}</button>
              </dt>
              <dd className="mt-1.5">{text}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
