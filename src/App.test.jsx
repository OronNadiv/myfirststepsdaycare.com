import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import AppRoutes from './routes'
import galleryImages from './routes/Gallery/images.json'
import testimonials from './routes/Testimonials/state'

function renderRoute (initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>
  )
}

describe('My First Steps Daycare App', () => {
  it('renders App without crashing', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /Welcome to My First Steps Daycare/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: new RegExp(`Read All ${testimonials.length} Testimonials`, 'i') })
    ).toBeInTheDocument()
  })

  it('renders all 6 routes cleanly', () => {
    const routes = [
      { path: '/', heading: /Welcome to My First Steps Daycare/i },
      { path: '/zoila', heading: /About Zoila/i },
      { path: '/daycare', heading: /The Daycare/i },
      { path: '/testimonials', heading: /Parent Testimonials/i },
      { path: '/gallery', heading: /Photo Gallery/i },
      { path: '/contact', heading: /Contact Me/i }
    ]

    for (const { path, heading } of routes) {
      const { unmount } = renderRoute(path)
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
      unmount()
    }
  })

  it('toggles mobile navigation menu and updates aria-expanded', async () => {
    const user = userEvent.setup()
    renderRoute('/')

    const toggleButton = screen.getByRole('button', { name: /Open navigation menu/i })
    const mobileNav = document.getElementById('mobile-nav')

    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    expect(mobileNav).toHaveAttribute('hidden')

    await user.click(toggleButton)

    expect(toggleButton).toHaveAttribute('aria-expanded', 'true')
    expect(mobileNav).not.toHaveAttribute('hidden')

    await user.click(screen.getByRole('button', { name: /Close navigation menu/i }))

    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    expect(mobileNav).toHaveAttribute('hidden')
  })

  it('expands and collapses a testimonial on the Testimonials page while preserving focus', async () => {
    const user = userEvent.setup()
    renderRoute('/testimonials')

    expect(screen.getByText(/Family Stories/i)).toBeInTheDocument()
    const readButtons = screen.getAllByRole('button', { name: /Read Full Testimonial/i })
    expect(readButtons.length).toBeGreaterThan(0)

    const toggleButton = readButtons[0]
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    expect(toggleButton).toHaveAttribute('aria-controls', 'testimonial-body-0')

    await user.click(toggleButton)

    expect(toggleButton).toHaveAttribute('aria-expanded', 'true')
    expect(toggleButton).toHaveAccessibleName('Show Less')
    expect(toggleButton).toHaveFocus()
    expect(screen.getByText(/Our son is thriving - his naps are great/i)).toBeInTheDocument()

    await user.click(toggleButton)

    expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    expect(toggleButton).toHaveAccessibleName('Read Full Testimonial')
    expect(toggleButton).toHaveFocus()
    expect(screen.queryByText(/Our son is thriving - his naps are great/i)).not.toBeInTheDocument()
  })

  it('renders gallery photos from images.json', () => {
    renderRoute('/gallery')
    const firstAlt = galleryImages[0].description
    expect(screen.getAllByAltText(firstAlt).length).toBeGreaterThan(0)
  })

  it('renders Contact page with phone number, address link, and map iframe without tel: links', () => {
    const { container } = renderRoute('/contact')

    expect(screen.getAllByText('(415) 564-7703').length).toBeGreaterThan(0)
    expect(container.querySelectorAll('a[href^="tel:"]')).toHaveLength(0)

    const addressLinks = screen.getAllByRole('link', { name: /1586 41st Ave\./i })
    expect(addressLinks.length).toBeGreaterThan(0)
    expect(addressLinks[0]).toHaveAttribute('href', expect.stringContaining('maps.google.com'))

    const mapIframe = screen.getByTitle(/My First Steps Daycare location map/i)
    expect(mapIframe).toBeInTheDocument()
    expect(mapIframe).toHaveAttribute(
      'sandbox',
      'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox'
    )

    const authorLink = screen.getByRole('link', { name: /Oron Nadiv/i })
    expect(authorLink).toHaveAttribute('href', 'https://oronnadiv.com/')
  })
})
