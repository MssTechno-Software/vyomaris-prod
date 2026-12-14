import Seo from '../components/common/Seo'
import Button from '../components/ui/Button'
import { useTranslation } from 'react-i18next'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <>
      <Seo title={t('notFound.seoTitle')} noindex />
      <section className="bg-sage">
        <div className="container-x flex min-h-[80vh] flex-col justify-center pt-32 pb-24">
          <h1 className="text-display max-w-[14ch]">{t('notFound.title')}</h1>
          <p className="text-lead mt-6 max-w-lg text-slate">{t('notFound.body')}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/" size="lg">{t('actions.goHome')}</Button>
            <Button to="/contact" size="lg" variant="secondary">{t('actions.contactUs')}</Button>
          </div>
        </div>
      </section>
    </>
  )
}
