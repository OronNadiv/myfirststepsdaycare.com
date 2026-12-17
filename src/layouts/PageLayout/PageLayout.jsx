import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { MapPin, Menu, Phone, X } from 'lucide-react'
import classNames from 'classnames'
import './PageLayout.scss'

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/zoila', label: 'About Zoila' },
  { to: '/daycare', label: 'The Daycare' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Me' }
]

const GOOGLE_MAPS_URL =
  'https://maps.google.com/maps?q=1586+41st+Avenue,+San+Francisco,+CA+94122'

function BrandLogo () {
  return (
    <Link to='/' className='brand-link' aria-label='My First Steps Daycare home'>
      <span className='brand-emblem' aria-hidden='true'>
        <svg viewBox='0 0 40 40' width='36' height='36' fill='none'>
          <circle cx='20' cy='20' r='20' fill='#E6F4F6' />
          <path
            d='M13 24.5c0-5.2 4.2-9.5 9.5-9.5 3.6 0 6.8 2 8.4 5-1.9.7-3.4 2.3-4.1 4.2-1.4 3.7-4.9 6.3-9 6.3-2.7 0-4.8-2.2-4.8-6z'
            fill='#D94E41'
          />
          <path
            d='M18.5 22.5c2.2-2.2 5.6-2.4 8.1-.5-1.4 2.7-4.1 4.4-7.1 4.4-1.3 0-2.1-.9-1.9-2.1.1-.7.4-1.3.9-1.8z'
            fill='#5A8A45'
          />
          <circle cx='25.5' cy='18.5' r='1.2' fill='#FFFFFF' />
          <path d='M30.6 19.5l3.2 1.1-3 1.5z' fill='#D6892B' />
        </svg>
      </span>
      <span className='brand-text'>
        <span className='brand-title'>My First Steps</span>
        <span className='brand-subtitle'>Family Daycare · Outer Sunset</span>
      </span>
    </Link>
  )
}

export function PageLayout () {
  const { pathname } = useLocation()
  const [openPathname, setOpenPathname] = useState(null)
  const headerRef = useRef(null)
  const menuOpen = openPathname === pathname

  const closeMenu = () => setOpenPathname(null)
  const toggleMenu = () => setOpenPathname((prev) => (prev === pathname ? null : pathname))

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPathname(null)
      }
    }
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenPathname(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

  return (
    <div className='site-shell'>
      <a href='#main-content' className='skip-link'>
        Skip to main content
      </a>

      {menuOpen && (
        <div
          className='mobile-nav-backdrop'
          aria-hidden='true'
          onClick={closeMenu}
        />
      )}

      <header ref={headerRef} className='site-header'>
        <div className='container header-inner'>
          <BrandLogo />

          <nav className='desktop-nav' aria-label='Main navigation'>
            <ul>
              {NAV_ITEMS.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      classNames('nav-link', { 'is-active': isActive })
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className='header-actions'>
            <span className='header-phone-info'>
              <Phone size={15} aria-hidden='true' />
              <span>(415) 564-7703</span>
            </span>

            <button
              type='button'
              className='mobile-menu-btn'
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls='mobile-nav'
              onClick={toggleMenu}
            >
              {menuOpen ? <X size={22} aria-hidden='true' /> : <Menu size={22} aria-hidden='true' />}
            </button>
          </div>
        </div>

        <nav
          id='mobile-nav'
          className={classNames('mobile-nav', { 'is-open': menuOpen })}
          aria-label='Mobile navigation'
          hidden={!menuOpen}
        >
          <div className='container mobile-nav-inner'>
            <ul>
              {NAV_ITEMS.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      classNames('mobile-nav-link', { 'is-active': isActive })
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <p className='mobile-phone-info'>
              <Phone size={16} aria-hidden='true' />
              <span>(415) 564-7703</span>
            </p>
          </div>
        </nav>
      </header>

      <main id='main-content' className='site-main'>
        <div className='container'>
          <Outlet />
        </div>
      </main>

      <footer className='site-footer'>
        <div className='footer-wave' aria-hidden='true'>
          <svg viewBox='0 0 1440 56' preserveAspectRatio='none'>
            <path
              d='M0,28 C240,56 480,0 720,24 C960,48 1200,8 1440,28 L1440,56 L0,56 Z'
              fill='#EBF4E6'
            />
            <path
              d='M0,38 C320,16 640,54 960,34 C1180,20 1320,38 1440,34 L1440,56 L0,56 Z'
              fill='#DCECD3'
            />
          </svg>
        </div>

        <div className='footer-body'>
          <div className='container footer-grid'>
            <div className='footer-brand'>
              <p className='footer-heading'>My First Steps Daycare</p>
              <p className='footer-copy'>
                Exceptional care in a warm, bilingual family setting in San Francisco&apos;s Outer Sunset neighborhood.
              </p>
            </div>

            <div className='footer-links'>
              <p className='footer-heading'>Explore</p>
              <ul>
                {NAV_ITEMS.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className='footer-contact'>
              <p className='footer-heading'>Visit &amp; Call</p>
              <p>
                <span className='footer-contact-row'>
                  <Phone size={15} aria-hidden='true' />
                  (415) 564-7703
                </span>
              </p>
              <p>
                <a
                  href={GOOGLE_MAPS_URL}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='footer-contact-row'
                >
                  <MapPin size={15} aria-hidden='true' />
                  1586 41st Ave., San Francisco, CA 94122
                </a>
              </p>
            </div>
          </div>

          <div className='container footer-bottom'>
            <p>
              Made by{' '}
              <a
                target='_blank'
                rel='noopener noreferrer'
                href='https://oronnadiv.com/'
              >
                Oron Nadiv
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default PageLayout
