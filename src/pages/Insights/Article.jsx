import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'
import Seo from '../../components/common/Seo'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import { PlaceholderNote } from '../../components/common/Placeholder'
import ArticleArt from '../../components/illustrations/ArticleArt'
import CtaBand from '../../components/sections/CtaBand'
import useAsync from '../../hooks/useAsync'
import { getInsight, listInsights, useLocalizedInsights } from '../../services/insights'
import { formatDate } from '../../lib/format'

function Block({ b }) {
  if (b.type === 'h2') return <h2>{b.text}</h2>
  if (b.type === 'ul') return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
  if (b.type === 'blockquote') return <blockquote>{b.text}</blockquote>
  return <p>{b.text}</p>
}

export default function Article() {
  const { slug } = useParams()
  const { t } = useTranslation('insights')
  const { status, data, error, retry } = useAsync(() => getInsight(slug), [slug])
  const related = useAsync(() => listInsights({ category: data?.category }), [data?.category])
  // Fetched once; text is localised at render time so switching language never refetches.
  const a = useLocalizedInsights(data)
  const relatedItems = useLocalizedInsights(related.data)

  if (status === 'loading') {
    return <div className="container-x min-h-[70vh] pt-40" aria-busy="true"><div className="mx-auto max-w-3xl animate-pulse space-y-4"><div className="h-4 w-40 rounded bg-mist" /><div className="h-14 rounded bg-mist" /><div className="h-64 rounded-2xl bg-mist" /></div></div>
  }
  if (status === 'error') {
    return (
      <div className="container-x min-h-[60vh] pt-40">
        <p className="font-medium">{t('article.loadError')}</p><p className="text-slate">{error}</p>
        <button type="button" onClick={retry} className="mt-5 h-10 rounded-full gloss-blue px-5 text-white">{t('common:actions.tryAgain')}</button>
      </div>
    )
  }
  if (!a) {
    return (
      <div className="container-x min-h-[60vh] pt-40">
        <Seo title={t('article.notFound')} noindex />
        <h1 className="text-h1">{t('article.notFound')}</h1>
        <p className="mt-4 text-slate">{t('article.notFoundBody')}</p>
        <Link to="/insights" className="mt-8 inline-flex font-medium text-blue-ink underline decoration-gold decoration-2 underline-offset-[6px]">{t('article.back')}</Link>
      </div>
    )
  }

  const more = (relatedItems ?? []).filter((r) => r.slug !== a.slug).slice(0, 2)
  return (
    <>
      <Seo title={a.title} description={a.excerpt} type="article" noindex={a.isSample} />
      <article>
        <header className="bg-[linear-gradient(to_bottom,var(--color-sand)_78%,transparent_78%)] pt-32 md:pt-40"><div className="container-x">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs items={[{ label: t('common:nav.insights'), to: '/insights' }, { label: t(`common:categories.${a.category}`), to: `/insights?category=${encodeURIComponent(a.category)}` }]} />
            {a.isSample && <PlaceholderNote className="mt-8">{t('article.sample')}</PlaceholderNote>}
            <h1 className="text-h1 mt-6">{a.title}</h1>
            <p className="text-lead mt-6 text-slate">{a.excerpt}</p>
            <p className="mt-8 text-sm text-slate">{a.author && <>{a.author.name}, {a.author.role} <span aria-hidden>/</span> </>}{!a.isSample && <>{a.date ? <time dateTime={a.date}>{formatDate(a.date)}</time> : t('common:published')} <span aria-hidden>/</span> </>}{t('common:readingTime', { count: a.readingMinutes })}</p>
          </div>
          <div className="relative mx-auto mt-12 aspect-[21/9] max-w-5xl overflow-hidden rounded-[1.75rem]"><ArticleArt category={a.category} /></div>
        </div></header>
        <div className="container-x">
          <div className="prose-vy mx-auto max-w-[40rem] py-16 md:py-20">
            {a.body.map((b, i) => <Block key={i} b={b} />)}
            <p className="border-t border-line pt-6 text-sm text-slate">{t('article.disclaimer')}</p>
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="container-x pb-24" aria-labelledby="more-h">
          <div className="mx-auto max-w-5xl border-t border-line pt-14">
            <h2 id="more-h" className="text-[1.5rem]">{t('article.more', { category: t(`common:categories.${a.category}`) })}</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-2">
              {more.map((r) => (
                <li key={r.slug}><Link to={`/insights/${r.slug}`} className="group block"><h3 className="text-[1.2rem] font-medium leading-snug group-hover:text-blue-ink">{r.title}</h3><p className="mt-2 text-slate">{r.excerpt}</p></Link></li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}
