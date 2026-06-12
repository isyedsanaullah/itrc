import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import PageWrapper from '../components/layout/PageWrapper'
import Home       from '../pages/Home'
import About      from '../pages/About'
import Products   from '../pages/Products'
import Facilities from '../pages/Facilities'
import Contact    from '../pages/Contact'

function ScrollToTop() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    // Only scroll to top if there is no hash anchor, as those scroll to element IDs
    if (!window.location.hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, search])

  return null
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageWrapper>
        <Routes>
          <Route path="/"           element={<Home />}       />
          <Route path="/about"      element={<About />}      />
          <Route path="/products"   element={<Products />}   />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/contact"    element={<Contact />}    />
        </Routes>
      </PageWrapper>
    </BrowserRouter>
  )
}
