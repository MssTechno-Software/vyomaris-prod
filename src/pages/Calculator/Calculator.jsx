import { useTranslation } from 'react-i18next'
import Seo from '../../components/common/Seo'
import CtaBand from '../../components/sections/CtaBand'
import CalcHero from '../../components/sections/calculator/CalcHero'
import SredExplainer from '../../components/sections/calculator/SredExplainer'
import HowItWorks from '../../components/sections/calculator/HowItWorks'
import SredCalculator from '../../components/sections/calculator/SredCalculator'
import CalcFaq from '../../components/sections/calculator/CalcFaq'

/** SR&ED estimate: understand the program → how it works → calculate → FAQ → book a consultation. */
export default function Calculator() {
  const { t } = useTranslation('calculator')
  return (
    <>
      <Seo title={t('seo.title')} description={t('seo.description')} />
      <CalcHero />
      <SredExplainer />
      <HowItWorks />
      <SredCalculator />
      <CalcFaq />
      <CtaBand
        title={t('cta.title')}
        intro={t('cta.intro')}
        primary={{ label: t('results.ctaButton'), to: '/contact?intent=consultation&service=sred' }}
        secondary={{ label: t('cta.secondary'), to: '/services/sred-consulting' }}
      />
    </>
  )
}
