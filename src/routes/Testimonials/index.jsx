import { useState } from 'react'
import { MessageSquareQuote } from 'lucide-react'
import testimonials from './state'
import './testimonials.scss'

const TestimonialsPage = () => {
  const [expandedSet, setExpandedSet] = useState(() => new Set())

  const expand = (index) => {
    setExpandedSet((prev) => {
      const next = new Set(prev)
      next.add(index)
      return next
    })
  }

  const collapse = (index) => {
    setExpandedSet((prev) => {
      const next = new Set(prev)
      next.delete(index)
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
          const isExpanded = expandedSet.has(index) && typeof testimonial.long === 'function'

          return (
            <article className='card testimonial-card' key={testimonial.author}>
              <div className='testimonial-quote-mark' aria-hidden='true'>
                &ldquo;
              </div>

              <div className='testimonial-body'>
                {isExpanded
                  ? testimonial.long()
                  : testimonial.short(() => expand(index))}

                {isExpanded && (
                  <div className='testimonial-collapse'>
                    <button
                      type='button'
                      className='testimonial-toggle'
                      onClick={() => collapse(index)}
                    >
                      Show Less
                    </button>
                  </div>
                )}
              </div>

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
