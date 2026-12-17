import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import PageLayout from '../layouts/PageLayout/PageLayout'
import Home from './Home'
import About from './About'
import Daycare from './Daycare'
import Testimonials from './Testimonials'
import Gallery from './Gallery'
import Contact from './Contact'

function ScrollToTop () {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function AppRoutes () {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Home />} />
          <Route path="zoila" element={<About />} />
          <Route path="daycare" element={<Daycare />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}

export default AppRoutes
