import FacilitiesHero from '../components/sections/facilities/FacilitiesHero'
import GLTProcessTimeline from '../components/sections/facilities/GLTProcessTimeline'
import TobaccoCropTabs from '../components/sections/facilities/TobaccoCropTabs'
import ProductionFeatures from '../components/sections/facilities/ProductionFeatures'
import SeedToShipTimeline from '../components/sections/facilities/SeedToShipTimeline'
import FacilitiesGallery from '../components/sections/facilities/FacilitiesGallery'
import CtaSection from '../components/sections/home/CtaSection'

export default function Facilities() {
  return (
    <>
      <FacilitiesHero />
      <GLTProcessTimeline />
      <TobaccoCropTabs />
      <ProductionFeatures />
      <SeedToShipTimeline />
      <FacilitiesGallery />
      <CtaSection bgImage="/images/about-cta.png" />
    </>
  )
}
