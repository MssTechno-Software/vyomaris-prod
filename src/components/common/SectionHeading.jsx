import Eyebrow from '../ui/Eyebrow'
import Reveal from './Reveal'

/** Eyebrow + heading + optional intro. `align="split"` puts intro beside heading on desktop. */
export default function SectionHeading({ eyebrow, title, intro, align = 'left', as: H = 'h2', className = '' }) {
  if (align === 'split') {
    return (
      <Reveal className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
        <div className="lg:col-span-7">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <H className="text-h2 mt-5">{title}</H>
        </div>
        {intro && <p className="text-lead text-slate lg:col-span-5 lg:pb-2">{intro}</p>}
      </Reveal>
    )
  }
  const center = align === 'center' ? 'mx-auto text-center items-center flex flex-col' : ''
  return (
    <Reveal className={`max-w-3xl ${center} ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <H className="text-h2 mt-5">{title}</H>
      {intro && <p className="text-lead mt-6 text-slate">{intro}</p>}
    </Reveal>
  )
}
