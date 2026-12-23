import { useTranslation } from 'react-i18next'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Search } from 'lucide-react'
import Seo from '../../components/common/Seo'
import PageHero from '../../components/common/PageHero'
import ArticleArt from '../../components/illustrations/ArticleArt'
import CoverDeck from '../../components/visuals/CoverDeck'
import useAsync from '../../hooks/useAsync'
import { listInsights, getCategories, useLocalizedInsights } from '../../services/insights'
import { formatDate } from '../../lib/format'

export default function Insights() {
  const { t, i18n } = useTranslation('insights')
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const [query, setQuery] = useState('')
  const categories = useMemo(() => getCategories(), [])
  const { status, data, error, retry } = useAsync(() => listInsights({ category, query }), [category, query, query ? i18n.resolvedLanguage : ''])
  // Search matches localised text, so an active query re-runs when the language changes.
  const articles = useLocalizedInsights(data)

  const setCategory = (c) => {
    const next = new URLSearchParams(params)
    c === 'All' ? next.delete('category') : next.set('category', c)
    setParams(next, { replace: true })
  }
  const reset = () => { setQuery(''); setCategory('All') }

  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <PageHero
        crumbs={[{ label: t('common:nav.home'), to: '/' }, { label: t('common:nav.insights') }]}
        title={t('hero.title')}
        intro={t('hero.intro')}
        tone="sky"
        visual={<CoverDeck categories={categories.filter((c) => c !== 'All')} className="mx-auto w-full max-w-[30rem] lg:mr-0 lg:max-w-[min(30rem,calc((100svh-10rem)*1.05))]" />}
      />

      <section className="container-x pt-10 pb-24 md:pb-32" aria-label={t('list.aria')}>
        <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label={t('list.filter')} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`h-10 shrink-0 rounded-full px-4 text-[0.95rem] transition-colors ${category === c ? 'gloss-blue text-white' : 'bg-paper text-ink ring-1 ring-line hover:bg-sky'}`}
              >
                {t(`common:categories.${c}`)}
              </button>
            ))}
          </div>
          <label className="relative block lg:w-72">
            <span className="sr-only">{t('list.search')}</span>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('list.search')}
              className="h-11 w-full rounded-full bg-white pl-11 pr-4 ring-1 ring-line placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-blue"
            />
          </label>
        </div>

        <div aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' && (
            <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <li key={i} className="animate-pulse"><div className="aspect-[16/10] rounded-[1.25rem] bg-mist" /><div className="mt-5 h-4 w-1/3 rounded bg-mist" /><div className="mt-3 h-6 w-4/5 rounded bg-mist" /></li>
              ))}
            </ul>
          )}

          {status === 'error' && (
            <div className="mt-12 rounded-[1.25rem] bg-mist p-10">
              <p className="font-medium">{t('list.loadError')}</p>
              <p className="mt-1 text-slate">{error}</p>
              <button type="button" onClick={retry} className="mt-5 h-10 rounded-full gloss-blue px-5 text-white">{t('common:actions.tryAgain')}</button>
            </div>
          )}

          {status === 'success' && articles.length === 0 && (
            <div className="mt-12 rounded-[1.25rem] bg-mist p-10">
              <p className="font-medium">{query ? t('list.emptyQuery', { query }) : t('list.emptyCategory')}</p>
              <p className="mt-1 text-slate">{t('list.emptyHint')}</p>
              <button type="button" onClick={reset} className="mt-5 h-10 rounded-full bg-white px-5 ring-1 ring-line">{t('list.showAll')}</button>
            </div>
          )}

          {status === 'success' && articles.length > 0 && (
            <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link to={`/insights/${a.slug}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem]"><ArticleArt category={a.category} /></div>
                    <p className="mt-5 text-sm text-gold-ink">{t(`common:categories.${a.category}`)}</p>
                    <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.55rem] font-semibold leading-snug tracking-[-0.015em] group-hover:text-blue-ink">{a.title}</h2>
                    <p className="mt-3 text-[0.97rem] text-slate">{a.excerpt}</p>
                    <p className="mt-4 text-sm text-slate">{!a.isSample && `${a.date ? formatDate(a.date) : t('common:published')} · `}{t('common:readingTime', { count: a.readingMinutes })}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
