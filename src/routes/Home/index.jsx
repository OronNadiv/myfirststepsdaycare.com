import { Link } from 'react-router-dom'
import { ArrowRight, HeartHandshake, Home, Images, Languages, Sparkles, Utensils } from 'lucide-react'
import testimonials from '../Testimonials/state'
import './home.scss'

const HIGHLIGHTS = [
  {
    icon: Home,
    tone: 'teal',
    title: 'Small Licensed Home',
    text: 'Licensed to serve up to eight children, of whom no more than three can be infants, for attentive personal care.'
  },
  {
    icon: Utensils,
    tone: 'sage',
    title: 'Homemade Organic Meals',
    text: 'Fresh homemade bread, daily hot lunches, and organic seasonal fruits prepared from scratch every day.'
  },
  {
    icon: Languages,
    tone: 'honey',
    title: 'Bilingual & Play-Based',
    text: 'Warm English and Spanish immersion with a large indoor play area, books, puzzles, and a spacious backyard.'
  },
  {
    icon: HeartHandshake,
    tone: 'teal',
    title: 'Extended Family Community',
    text: 'Festive birthday celebrations and an annual picnic reunion bringing together current and alumni families.'
  }
]

const HomePage = () => {
  return (
    <div className='home-page'>
      <section className='hero-section'>
        <div className='hero-copy'>
          <span className='badge'>
            <Sparkles size={14} aria-hidden='true' />
            Outer Sunset · San Francisco
          </span>
          <h1>Welcome to My First Steps Daycare</h1>
          <div className='hero-paragraphs'>
            <p>
              My First Steps is a licensed family daycare in the Outer Sunset neighborhood of San Francisco.
            </p>
            <p>
              My First Steps provides a tender, caring, and nurturing environment which enhances and stimulates
              children&apos;s physical, social, and emotional growth.
            </p>
            <p>
              Please feel free to <Link to='/contact'>contact me</Link> with any questions or suggestions.
            </p>
          </div>

          <div className='hero-actions'>
            <Link to='/contact' className='btn btn-primary'>
              Contact Me
              <ArrowRight size={17} aria-hidden='true' />
            </Link>
            <Link to='/gallery' className='btn btn-secondary'>
              <Images size={17} aria-hidden='true' />
              View Photo Gallery
            </Link>
          </div>
        </div>

        <div className='hero-media'>
          <Link
            to='/gallery'
            className='hero-photo-grid hero-photo-link'
            aria-label='View full photo gallery'
          >
            <figure className='hero-photo hero-photo--main'>
              <picture>
                <source srcSet='/gallery/3.webp' type='image/webp' />
                <img
                  src='/gallery/3.jpg'
                  alt='Children watching the aquarium together at My First Steps Daycare'
                  width={1280}
                  height={852}
                  decoding='async'
                />
              </picture>
            </figure>
            <figure className='hero-photo hero-photo--side'>
              <picture>
                <source srcSet='/gallery/2.webp' type='image/webp' />
                <img
                  src='/gallery/2.jpg'
                  alt='Kitchen and indoor play area at My First Steps Daycare'
                  width={850}
                  height={1280}
                  loading='lazy'
                  decoding='async'
                />
              </picture>
            </figure>
            <figure className='hero-photo hero-photo--side'>
              <picture>
                <source srcSet='/gallery/6.webp' type='image/webp' />
                <img
                  src='/gallery/6.jpg'
                  alt='Bilingual children books and toys shelf'
                  width={1280}
                  height={850}
                  loading='lazy'
                  decoding='async'
                />
              </picture>
            </figure>
          </Link>
        </div>
      </section>

      <section className='highlights-section' aria-labelledby='highlights-heading'>
        <div className='section-intro'>
          <h2 id='highlights-heading'>A Nurturing Home Away from Home</h2>
          <p>
            Designed for infants, toddlers, and young children to explore, eat well, and grow with confidence.
          </p>
        </div>

        <div className='highlights-grid'>
          {HIGHLIGHTS.map(({ icon: Icon, tone, title, text }) => (
            <article key={title} className='card highlight-card'>
              <div className={`highlight-icon highlight-icon--${tone}`} aria-hidden='true'>
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className='card quote-banner' aria-label='Parent testimonial highlight'>
        <blockquote>
          &ldquo;We’re writing to recommend the services of Zoila Chang and My First Steps Day Care. Our son has
          spent weekdays in Zoila’s care since December 2017, and we could not be happier with our decision to enroll
          him at My First Steps.&rdquo;
        </blockquote>
        <div className='quote-footer'>
          <span className='quote-author'>— Paul and Christina, Parents</span>
          <div className='quote-links'>
            <Link to='/testimonials' className='btn btn-secondary'>
              Read All {testimonials.length} Testimonials
            </Link>
            <Link to='/daycare' className='btn btn-primary'>
              Explore Daily Schedule &amp; Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
