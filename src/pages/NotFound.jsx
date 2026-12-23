import Seo from '../components/common/Seo'
import Button from '../components/ui/Button'
import LostStar from '../components/visuals/LostStar'
import { useTranslation } from 'react-i18next'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <>
      <Seo title={t('notFound.seoTitle')} noindex />
      <section className="ground-sky hero overflow-hidden">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
          <h1 className="hero-title max-w-[14ch]">{t('notFound.title')}</h1>
          <p className="hero-lead mt-fit max-w-lg text-slate">{t('notFound.body')}</p>
          <div className="mt-fit-lg flex flex-wrap gap-3 max-sm:*:w-full">
            <Button to="/" size="lg">{t('actions.goHome')}</Button>
            <Button to="/contact" size="lg" variant="secondary">{t('actions.contactUs')}</Button>
          </div>
          </div>
          <LostStar className="mx-auto w-full max-w-[24rem]" />
        </div>
      </section>
    </>
  )
}
