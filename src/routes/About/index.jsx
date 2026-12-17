import { Link } from 'react-router-dom'
import { Award, Globe, Heart, MapPin } from 'lucide-react'
import './about.scss'

const AboutPage = () => {
  return (
    <div className='about-page'>
      <header className='page-header'>
        <span className='badge badge--honey'>Meet the Caregiver</span>
        <h1>About Zoila</h1>
        <p className='page-subtitle'>
          The heart and soul of My First Steps Daycare in San Francisco&apos;s Outer Sunset.
        </p>
      </header>

      <div className='about-layout'>
        <article className='card about-story'>
          <p>
            Zoila Chang is the heart and soul of My First Steps Daycare. For over twenty years, Zoila has been
            caring for infants, toddlers, and children in her home.
          </p>
          <p>
            Zoila is originally from Lima, Peru. She met her now husband when she was thirteen years old, shortly
            after his family emigrated from China. Zoila and her husband moved to San Francisco and raised their
            three children here.
          </p>

          <div className='about-facts'>
            <div className='about-fact'>
              <Globe size={18} aria-hidden='true' />
              <span>Bilingual English &amp; Spanish environment</span>
            </div>
            <div className='about-fact'>
              <Heart size={18} aria-hidden='true' />
              <span>Warm family setting with Chi &amp; Zoila</span>
            </div>
            <div className='about-fact'>
              <Award size={18} aria-hidden='true' />
              <span>Licensed home daycare in San Francisco</span>
            </div>
            <div className='about-fact'>
              <MapPin size={18} aria-hidden='true' />
              <span>Outer Sunset neighborhood</span>
            </div>
          </div>

          <div className='about-actions'>
            <Link to='/testimonials' className='btn btn-primary'>
              Read Parent Testimonials
            </Link>
            <Link to='/contact' className='btn btn-secondary'>
              Schedule a Visit
            </Link>
          </div>
        </article>

        <aside className='about-aside'>
          <figure className='card about-photo-card'>
            <picture>
              <source srcSet='/gallery/6.webp' type='image/webp' />
              <img
                src='/gallery/6.jpg'
                alt='Children books and educational toys at My First Steps Daycare'
                width={1280}
                height={850}
                loading='lazy'
                decoding='async'
              />
            </picture>
            <figcaption>
              Thoughtfully curated bilingual books, puzzles, and developmental toys for every age.
            </figcaption>
          </figure>
        </aside>
      </div>
    </div>
  )
}

export default AboutPage
