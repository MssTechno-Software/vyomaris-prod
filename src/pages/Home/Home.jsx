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
import WaveLines from '../../components/visuals/home/WaveLines'

/**
 * Colour rhythm, cool and warm in turn like the two arms of the logo's V: horizon → white → sky (SR&ED) →
 * sand (funding) → white (finance) → pearl → sky → white → pearl → white → sky (Knowledge Lab) → dawn.
 * The ribbon lines and the turning globe are this page's own motion; every other page has a different kind.
 */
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
      <CtaBand visual={<WaveLines flip className="absolute inset-0 -z-10 h-full w-full" />} />
    </>
  )
}
