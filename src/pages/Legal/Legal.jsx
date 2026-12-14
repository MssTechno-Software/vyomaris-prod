import { useTranslation } from 'react-i18next'
import Seo from '../../components/common/Seo'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import { PlaceholderNote } from '../../components/common/Placeholder'

export default function Legal({ kind }) {
  const { t } = useTranslation('legal')
  const title = t(`${kind}.title`)
  const sections = t(`${kind}.sections`, { returnObjects: true })
  return (
    <>
      <Seo title={title} noindex />
      <section className="bg-sage pt-32 pb-24 md:pt-40"><div className="container-x">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={[{ label: t('common:nav.home'), to: '/' }, { label: title }]} />
          <h1 className="text-h1 mt-8">{title}</h1>
          <PlaceholderNote className="mt-6">{t('note')}</PlaceholderNote>
          <div className="mt-12 divide-y divide-line rounded-[1.5rem] bg-paper px-6 md:px-10">
            {sections.map(([heading, d]) => (
              <div key={heading} className="grid gap-2 py-7 md:grid-cols-[12rem_1fr]">
                <h2 className="font-sans text-base font-medium">{heading}</h2>
                <p className="text-slate">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div></section>
    </>
  )
}
