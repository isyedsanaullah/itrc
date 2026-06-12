import HeroSection from '../components/sections/home/HeroSection'
import IntroSection from '../components/sections/home/IntroSection'
import ProductsPreview from '../components/sections/home/ProductsPreview'
import FacilitiesPreview from '../components/sections/home/FacilitiesPreview'
import CorporateHighlights from '../components/sections/home/CorporateHighlights'
import WhyChooseUs from '../components/sections/home/WhyChooseUs'
import CtaSection from '../components/sections/home/CtaSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ProductsPreview />
      <FacilitiesPreview />
      <CorporateHighlights />
      <WhyChooseUs />
      <CtaSection bgImage="/images/about-cta.png" />
    </>
  )
}
