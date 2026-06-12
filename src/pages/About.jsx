import AboutHero from '../components/sections/about/AboutHero'
import CompanyProfile from '../components/sections/about/CompanyProfile'
import WhatSetsUsApart from '../components/sections/about/WhatSetsUsApart'
import LeadershipSection from '../components/sections/about/LeadershipSection'
import GLTSection from '../components/sections/about/GLTSection'
import MissionVision from '../components/sections/about/MissionVision'
import CoreStrengths from '../components/sections/about/CoreStrengths'
import RecognitionGallery from '../components/sections/about/RecognitionGallery'
import CtaSection from '../components/sections/home/CtaSection'

export default function About() {
  return (
    <>
      <AboutHero />
      <CompanyProfile />
      <WhatSetsUsApart />
      <LeadershipSection />
      <GLTSection />
      <MissionVision />
      <CoreStrengths />
      <RecognitionGallery />
      <CtaSection bgImage="/images/about-cta.png" />
    </>
  )
}
