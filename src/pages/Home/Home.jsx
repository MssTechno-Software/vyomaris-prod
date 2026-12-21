import Seo from '../../components/common/Seo'
import HomeHero from '../../components/sections/home/HomeHero'
import Intro from '../../components/sections/home/Intro'
import SredSection from '../../components/sections/home/SredSection'
import FundingSection from '../../components/sections/home/FundingSection'
import FinanceSection from '../../components/sections/home/FinanceSection'
import IncentiveVsGrant from '../../components/sections/home/IncentiveVsGrant'
import WhyUs from '../../components/sections/home/WhyUs'
import IndustriesPreview from '../../components/sections/home/IndustriesPreview'
import ApproachPreview from '../../components/sections/home/ApproachPreview'
import InsightsPreview from '../../components/sections/home/InsightsPreview'
import KnowledgeLabPreview from '../../components/sections/home/KnowledgeLabPreview'
import CtaBand from '../../components/sections/CtaBand'

/** Colour rhythm: ivory → white → deep green → beige (funding) → ivory (finance) → white → sage → white → ivory → white → sage (Knowledge Lab) → emerald → navy footer */
export default function Home() {
  return (
    <>
      <Seo />
      <HomeHero />
      <Intro />
      <SredSection />
      <FundingSection />
      <FinanceSection />
      <IncentiveVsGrant />
      <WhyUs />
      <IndustriesPreview />
      <ApproachPreview />
      <InsightsPreview />
      <KnowledgeLabPreview />
      <CtaBand />
    </>
  )
}
