import Seo from '../../components/common/Seo'
import HomeHero from '../../components/sections/home/HomeHero'
import Intro from '../../components/sections/home/Intro'
import SredSection from '../../components/sections/home/SredSection'
import FundingSection from '../../components/sections/home/FundingSection'
import SoftwareSection from '../../components/sections/home/SoftwareSection'
import IncentiveVsGrant from '../../components/sections/home/IncentiveVsGrant'
import WhyUs from '../../components/sections/home/WhyUs'
import IndustriesPreview from '../../components/sections/home/IndustriesPreview'
import ApproachPreview from '../../components/sections/home/ApproachPreview'
import InsightsPreview from '../../components/sections/home/InsightsPreview'
import CtaBand from '../../components/sections/CtaBand'

/** Colour rhythm: ivory → white → deep green → beige → navy → white → sage → white → ivory → white → emerald → navy footer */
export default function Home() {
  return (
    <>
      <Seo />
      <HomeHero />
      <Intro />
      <SredSection />
      <FundingSection />
      <SoftwareSection />
      <IncentiveVsGrant />
      <WhyUs />
      <IndustriesPreview />
      <ApproachPreview />
      <InsightsPreview />
      <CtaBand />
    </>
  )
}
