import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { trackPageView } from '../analytics'
import PageLayout from '../layouts/PageLayout/PageLayout'
import Home from './Home'
import About from './About'
import Daycare from './Daycare'
import Testimonials from './Testimonials'
import Gallery from './Gallery'
import Contact from './Contact'
import NotFound from './NotFound'

const ROUTE_TITLES = {
  '/': 'My First Steps Daycare — Licensed Family Daycare in San Francisco',
  '/zoila': 'About Zoila | My First Steps Daycare',
  '/daycare': 'The Daycare — Meals & Schedule | My First Steps Daycare',
  '/testimonials': 'Parent Testimonials | My First Steps Daycare',
  '/gallery': 'Photo Gallery | My First Steps Daycare',
  '/contact': 'Contact Me | My First Steps Daycare'
}

function RouteEffects () {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = ROUTE_TITLES[pathname] || 'Page Not Found | My First Steps Daycare'
    trackPageView(pathname)
  }, [pathname])

  return null
}

function AppRoutes () {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Home />} />
          <Route path="zoila" element={<About />} />
          <Route path="daycare" element={<Daycare />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default AppRoutes
