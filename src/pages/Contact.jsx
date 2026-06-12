import ContactHero from '../components/sections/contact/ContactHero'
import GlobalLocations from '../components/sections/contact/GlobalLocations'
import DirectContact from '../components/sections/contact/DirectContact'
import ContactMap from '../components/sections/contact/ContactMap'
// import ContactInfo from '../components/sections/contact/ContactInfo'
import CtaSection from '../components/sections/home/CtaSection'


export default function Contact() {
  return (
    <>
      <ContactHero />
      <GlobalLocations />
      <DirectContact />
      {/* <ContactInfo /> */}
      <ContactMap />
      <CtaSection bgImage="/images/about-cta.png" />
    </>
  )
}
