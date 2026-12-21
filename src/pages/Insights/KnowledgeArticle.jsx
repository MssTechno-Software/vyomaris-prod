import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'
import { Lightbulb } from 'lucide-react'
import Seo from '../../components/common/Seo'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import { PlaceholderNote } from '../../components/common/Placeholder'
import CtaBand from '../../components/sections/CtaBand'
import KnowledgeArt from '../../components/illustrations/KnowledgeArt'
import KnowledgeCard, { KnowledgeMeta, KnowledgeStatus } from '../../components/sections/knowledge/KnowledgeCard'
import { FadeUp } from '../../components/motion/InView'
import { useKnowledgeLab } from '../../i18n/content'

function Block({ b }) {
  if (b.type === 'h2') return <h2>{b.text}</h2>
  if (b.type === 'ul') return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
  if (b.type === 'blockquote') return <blockquote>{b.text}</blockquote>
  return <p>{b.text}</p>
}

export default function KnowledgeArticle() {
  const { slug } = useParams()
  const { t } = useTranslation('knowledge')
  const entries = useKnowledgeLab()
  const a = entries.find((e) => e.slug === slug)

  if (!a) {
    return (
      <div className="container-x min-h-[60vh] pt-40">
        <Seo title={t('article.notFound')} noindex />
        <h1 className="text-h1">{t('article.notFound')}</h1>
        <p className="mt-4 text-slate">{t('article.notFoundBody')}</p>
        <Link to="/insights/knowledge-lab" className="mt-8 inline-flex font-medium text-forest underline decoration-champagne decoration-2 underline-offset-[6px]">{t('article.back')}</Link>
      </div>
    )
  }

  // Related reading: same topic first, then the rest of the library.
  const others = entries.filter((e) => e.slug !== a.slug)
  const more = [...others.filter((e) => e.topic === a.topic), ...others.filter((e) => e.topic !== a.topic)].slice(0, 3)

  return (
    <>
      <Seo title={a.title} description={a.summary} type="article" noindex={a.isSample} />
      <article>
        <header className="bg-[linear-gradient(to_bottom,var(--color-ivory)_78%,transparent_78%)] pt-32 md:pt-40">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              <Breadcrumbs items={[
                { label: t('common:nav.insights'), to: '/insights' },
                { label: t('crumb'), to: '/insights/knowledge-lab' },
                { label: t(`topics.${a.topic}`), to: `/insights/knowledge-lab?topic=${a.topic}` },
              ]} />
              {a.isSample && <PlaceholderNote className="mt-8">{t('article.sample')}</PlaceholderNote>}
              <div className="mt-6"><KnowledgeMeta entry={a} /></div>
              <h1 className="text-h1 mt-5">{a.title}</h1>
              <p className="text-lead mt-6 text-slate">{a.summary}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-2 text-sm text-slate">
                <span>{t('article.author')}</span>
                <span aria-hidden>/</span>
                <KnowledgeStatus entry={a} className="text-sm" />
              </div>
            </div>
            <div className="relative mx-auto mt-12 aspect-[21/9] max-w-5xl overflow-hidden rounded-[1.75rem]"><KnowledgeArt topic={a.topic} /></div>
          </div>
        </header>

        <div className="container-x">
          <div className="mx-auto max-w-[40rem] py-16 md:py-20">
            {/* Key takeaways: a glass panel over soft light, read first */}
            <FadeUp className="relative isolate">
              <div aria-hidden className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-[linear-gradient(135deg,var(--color-sage),var(--color-champagne-soft))]" />
              <aside aria-labelledby="takeaways-h" className="glass rounded-[1.5rem] p-6 sm:p-7">
                <h2 id="takeaways-h" className="flex items-center gap-2.5 font-sans text-[1rem] font-semibold">
                  <span className="grid size-8 place-items-center rounded-lg bg-forest text-champagne"><Lightbulb aria-hidden className="size-4" strokeWidth={1.8} /></span>
                  {t('article.takeaways')}
                </h2>
                <ul className="mt-4 grid gap-2.5">
                  {a.takeaways.map((k) => (
                    <li key={k} className="flex gap-3 text-[1rem] leading-snug"><span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-gold-ink" />{k}</li>
                  ))}
                </ul>
              </aside>
            </FadeUp>

            <div className="prose-vy mt-14">
              {a.body.map((b, i) => <Block key={i} b={b} />)}
              <p className="border-t border-line pt-6 text-sm text-slate">{t('article.disclaimer')}</p>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,var(--color-paper),var(--color-sage))] pb-24" aria-labelledby="kl-more-h">
          <div className="container-x">
            <div className="mx-auto max-w-6xl border-t border-line pt-14">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2 id="kl-more-h" className="text-[1.6rem]">{t('article.more')}</h2>
                <Link to="/insights/knowledge-lab" className="font-medium text-forest underline decoration-champagne decoration-2 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-forest">{t('article.back')}</Link>
              </div>
              <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {more.map((r) => <li key={r.slug}><KnowledgeCard entry={r} /></li>)}
              </ul>
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}
