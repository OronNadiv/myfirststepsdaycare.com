import { useState } from 'react'
import { MessageSquareQuote } from 'lucide-react'
import testimonials from './state'
import './testimonials.scss'

const TestimonialsPage = () => {
  const [expandedSet, setExpandedSet] = useState(() => new Set())

  const toggle = (index) => {
    setExpandedSet((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <div className='testimonials-page'>
      <header className='page-header'>
        <span className='badge'>
          <MessageSquareQuote size={14} aria-hidden='true' />
          {testimonials.length} Family Stories
        </span>
        <h1>Parent Testimonials</h1>
        <p className='page-subtitle'>
          Hear from families who have trusted Zoila Chang and My First Steps Daycare with their children over the years.
        </p>
      </header>

      <div className='testimonials-list'>
        {testimonials.map((testimonial, index) => {
          const hasLong = typeof testimonial.long === 'function'
          const isExpanded = expandedSet.has(index) && hasLong

          return (
            <article className='card testimonial-card' key={testimonial.author}>
              <div className='testimonial-quote-mark' aria-hidden='true'>
                &ldquo;
              </div>

              <div className='testimonial-body' id={`testimonial-body-${index}`}>
                {isExpanded ? testimonial.long() : testimonial.short()}
              </div>

              {hasLong && (
                <div className='testimonial-actions'>
                  <button
                    type='button'
                    className='testimonial-toggle'
                    aria-expanded={isExpanded}
                    aria-controls={`testimonial-body-${index}`}
                    onClick={() => toggle(index)}
                  >
                    {isExpanded ? 'Show Less' : 'Read Full Testimonial'}
                  </button>
                </div>
              )}

              <footer className='testimonial-bottom'>
                — {testimonial.author}
              </footer>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default TestimonialsPage
