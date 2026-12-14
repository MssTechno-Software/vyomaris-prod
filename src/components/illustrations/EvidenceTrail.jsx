import { motion } from 'motion/react'
import { CircleHelp, Lightbulb, FlaskConical, FileText, FolderCheck } from 'lucide-react'

/** SR&ED in five steps: how technical work becomes a documented claim. Flat, responsive. */
export const trail = [
  { icon: CircleHelp, title: 'Technical uncertainty', text: 'A problem your team could not solve with known methods.' },
  { icon: Lightbulb, title: 'Hypothesis', text: 'An idea for how the problem might be solved.' },
  { icon: FlaskConical, title: 'Experiments', text: 'Prototypes, tests and iterations, including the ones that failed.' },
  { icon: FileText, title: 'Evidence', text: 'Notes, commits, test results and time records made along the way.' },
  { icon: FolderCheck, title: 'Claim', text: 'Technical narratives and costs, prepared with your accountant.' },
]

const EASE = [0.16, 1, 0.3, 1]
const LINE_S = 1.6

/**
 * `animated`: when scrolled into view the connector draws itself, each step lights up in turn,
 * and a point of light keeps travelling along the trail.
 */
export default function EvidenceTrail({ className = '', animated = false }) {
  const lineCls = 'absolute left-6 top-6 bottom-6 w-px border-l border-dashed border-champagne/50 md:left-6 md:right-6 md:top-6 md:bottom-auto md:h-px md:w-auto md:border-l-0 md:border-t'
  const Ol = animated ? motion.ol : 'ol'
  const olProps = animated ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.3 } } : {}
  return (
    <Ol className={`relative grid gap-8 md:grid-cols-5 md:gap-4 ${className}`} {...olProps}>
      {animated ? (
        <>
          <motion.span
            aria-hidden
            className={`${lineCls} origin-top-left`}
            variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { duration: LINE_S, ease: EASE } } }}
          />
          {/* Travelling light: along the row on desktop, down the column on mobile */}
          <span aria-hidden className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px md:block">
            <span className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 animate-[travel_5s_ease-in-out_infinite] rounded-full bg-champagne shadow-[0_0_12px_3px_rgb(216_188_138/0.7)] [animation-delay:2s]" style={{ left: 0, opacity: 0 }} />
          </span>
          <span aria-hidden className="pointer-events-none absolute bottom-6 left-6 top-6 w-px md:hidden">
            <span className="absolute left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 animate-[travel-y_5s_ease-in-out_infinite] rounded-full bg-champagne shadow-[0_0_12px_3px_rgb(216_188_138/0.7)] [animation-delay:2s]" style={{ top: 0, opacity: 0 }} />
          </span>
        </>
      ) : (
        <span aria-hidden className={lineCls} />
      )}
      {trail.map((s, i) => {
        const last = i === trail.length - 1
        const Li = animated ? motion.li : 'li'
        const Dot = animated ? motion.span : 'span'
        const stepDelay = 0.2 + i * (LINE_S / trail.length)
        return (
          <Li
            key={s.title}
            className="relative grid grid-cols-[3rem_1fr] gap-4 md:block"
            {...(animated && { variants: { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { delay: stepDelay, duration: 0.8, ease: EASE } } } })}
          >
            <Dot
              className={`relative grid size-12 place-items-center rounded-full ${last ? 'bg-champagne text-ink' : 'bg-forest-deep text-champagne ring-1 ring-champagne/50'}`}
              {...(animated && { variants: { hidden: { scale: 0.6 }, show: { scale: 1, transition: { delay: stepDelay, type: 'spring', stiffness: 260, damping: 18 } } } })}
            >
              {animated && (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 rounded-full ring-1 ring-champagne"
                  variants={{ hidden: { opacity: 0, scale: 1 }, show: { opacity: [0, 0.8, 0], scale: [1, 1, 1.7], transition: { delay: stepDelay + 0.1, duration: 1.2, ease: 'easeOut' } } }}
                />
              )}
              <s.icon aria-hidden className="size-5" strokeWidth={1.7} />
            </Dot>
            <div className="md:mt-5 md:pr-4">
              <h3 className="text-[1.05rem] font-semibold text-white">{s.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-white/75">{s.text}</p>
            </div>
          </Li>
        )
      })}
    </Ol>
  )
}
