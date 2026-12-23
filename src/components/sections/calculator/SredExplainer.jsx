import { useTranslation } from 'react-i18next'
import { ArrowRight, Building2, FlaskConical, Info, Receipt, Sigma } from 'lucide-react'
import { motion } from 'motion/react'
import { EASE, Stagger, StaggerItem } from '../../motion/InView'

const panel = 'relative flex flex-col overflow-hidden rounded-[1.75rem] p-7 transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 sm:p-8'

function Head({ icon: Icon, title, tone = '' }) {
  return (
    <div className="flex items-center gap-3.5">
      <span className={`tile size-11 ${tone}`}>
        <Icon aria-hidden className="size-5" strokeWidth={1.6} />
      </span>
      <h3 className="text-[1.25rem] font-semibold tracking-[-0.015em] text-ink">{title}</h3>
    </div>
  )
}

/** How much of a cost counts, drawn as a bar, when its note gives a percentage. */
function Share({ note, delay }) {
  const share = Number(/^(\d+)\s*%/.exec(note)?.[1])
  if (!share) return null
  return (
    <span aria-hidden className="col-span-2 block h-1.5 overflow-hidden rounded-full bg-navy/[0.07]">
      <motion.span
        className="block h-full origin-left rounded-full bg-[linear-gradient(90deg,var(--color-aqua),var(--color-blue))]"
        style={{ width: `${share}%` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.2, delay, ease: EASE }}
      />
    </span>
  )
}

/** Five short answers about SR&ED, each laid out to suit its content. */
export default function SredExplainer() {
  const { t } = useTranslation('calculator')
  const list = (k) => t(k, { returnObjects: true })
  return (
    <section className="bg-paper section-y" aria-labelledby="explain-h">
      <div className="container-x">
        <Stagger className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <StaggerItem as="p" className="font-medium text-gold-ink">{t('explain.eyebrow')}</StaggerItem>
            <StaggerItem as="h2" id="explain-h" className="text-h2 mt-3">{t('explain.title')}</StaggerItem>
          </div>
          <StaggerItem as="p" className="text-lead text-slate lg:col-span-5">{t('explain.lead')}</StaggerItem>
        </Stagger>

        <Stagger stagger={0.08} className="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {/* What: definition + the three things the work must show */}
          <StaggerItem as="article" className={`${panel} bg-cloud ring-1 ring-ink/6 hover:shadow-soft lg:col-span-7`}>
            <Head icon={FlaskConical} title={t('explain.what.title')} />
            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-slate">{t('explain.what.text')}</p>
            <p className="mt-7 text-sm font-medium text-gold-ink">{t('explain.what.testsLabel')}</p>
            <ol className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {list('explain.what.tests').map((x, i) => (
                <li key={x} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-[0.93rem] font-medium leading-snug text-ink ring-1 ring-ink/6">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full gloss-blue text-[0.72rem] text-white tabular-nums">{i + 1}</span>
                  {x}
                </li>
              ))}
            </ol>
          </StaggerItem>

          {/* Who: corporation types and the rate each earns */}
          <StaggerItem as="article" className={`${panel} bg-sky hover:shadow-soft lg:col-span-5`}>
            <Head icon={Building2} title={t('explain.who.title')} />
            <ul className="mt-5 divide-y divide-blue/10">
              {list('explain.who.items').map((x) => (
                <li key={x.name} className="flex flex-col gap-1 py-3.5 first:pt-1 last:pb-0">
                  <span className="text-[0.98rem] font-medium text-ink">{x.name}</span>
                  <span className="text-sm text-blue-ink">{x.rate}</span>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Spend: what counts, with how much of it counts */}
          <StaggerItem as="article" className={`${panel} bg-paper ring-1 ring-line hover:shadow-soft lg:col-span-5`}>
            <Head icon={Receipt} title={t('explain.spend.title')} tone="tile-navy" />
            <ul className="mt-5 grid gap-2">
              {list('explain.spend.items').map((x, i) => (
                <li key={x.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2 py-1 text-[0.95rem]">
                  <span className="text-ink">{x.name}</span>
                  <span className="shrink-0 text-right text-sm font-medium text-gold-ink">{x.note}</span>
                  <Share note={x.note} delay={0.2 + i * 0.12} />
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* How: the order of the calculation */}
          <StaggerItem as="article" className={`${panel} card-sky hover:shadow-lift lg:col-span-7`}>
            <span aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(240_194_104/0.16),transparent)]" />
            <Head icon={Sigma} title={t('explain.how.title')} />
            <ol className="relative mt-7 flex flex-col gap-2 sm:flex-row sm:items-center">
              {list('explain.how.steps').map((x, i, arr) => (
                <li key={x} className="flex items-center gap-2 sm:flex-1">
                  <span className="glass-soft flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-[0.93rem] font-medium motion-safe:animate-[lit_6s_ease-in-out_infinite]" style={{ animationDelay: `${i * 2}s` }}>
                    <span className="text-blue-ink tabular-nums">0{i + 1}</span>{x}
                  </span>
                  {i < arr.length - 1 && <ArrowRight aria-hidden className="hidden size-4 shrink-0 text-aqua sm:block" />}
                </li>
              ))}
            </ol>
            <p className="relative mt-6 max-w-xl text-[0.97rem] leading-relaxed text-slate">{t('explain.how.text')}</p>
          </StaggerItem>

          {/* Why only an estimate */}
          <StaggerItem as="article" className={`${panel} bg-gold-soft/70 ring-1 ring-gold/40 lg:col-span-12 lg:flex-row lg:items-center lg:gap-10`}>
            <div className="lg:w-[22rem] lg:shrink-0"><Head icon={Info} title={t('explain.why.title')} tone="tile-gold" /></div>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink/80 lg:mt-0">{t('explain.why.text')}</p>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
