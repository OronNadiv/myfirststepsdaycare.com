import { Fragment, useState } from 'react'
import { ChevronDown, ChevronUp, MessageSquareQuote } from 'lucide-react'
import classNames from 'classnames'
import testimonials from './state'
import './testimonials.scss'

const TOPICS = ['All', 'Infants', 'Organic Meals', 'Bilingual', 'Community']
const PAGE_SIZE = 8

function renderParagraph (paragraph, idx) {
  const lines = paragraph.split('\n')
  return (
    <p key={idx}>
      {lines.map((line, lineIdx) => (
        <Fragment key={lineIdx}>
          {lineIdx > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </p>
  )
}

const TestimonialsPage = () => {
  const [selectedTopic, setSelectedTopic] = useState('All')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [expandedAuthors, setExpandedAuthors] = useState(() => new Set())

  const filtered = selectedTopic === 'All'
    ? testimonials
    : testimonials.filter((item) => item.topics.includes(selectedTopic))

  const visibleTestimonials = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const expandableVisible = visibleTestimonials.filter((item) => Array.isArray(item.long))
  const allVisibleExpanded =
    expandableVisible.length > 0 &&
    expandableVisible.every((item) => expandedAuthors.has(item.author))

  const selectTopic = (topic) => {
    setSelectedTopic(topic)
    setVisibleCount(PAGE_SIZE)
  }

  const toggleOne = (author) => {
    setExpandedAuthors((prev) => {
      const next = new Set(prev)
      if (next.has(author)) {
        next.delete(author)
      } else {
        next.add(author)
      }
      return next
    })
  }

  const toggleAllVisible = () => {
    setExpandedAuthors((prev) => {
      const next = new Set(prev)
      if (allVisibleExpanded) {
        for (const item of expandableVisible) {
          next.delete(item.author)
        }
      } else {
        for (const item of expandableVisible) {
          next.add(item.author)
        }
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

      <div className='testimonials-toolbar'>
        <div className='topic-filters' role='group' aria-label='Filter testimonials by topic'>
          {TOPICS.map((topic) => {
            const count = topic === 'All'
              ? testimonials.length
              : testimonials.filter((item) => item.topics.includes(topic)).length

            return (
              <button
                key={topic}
                type='button'
                className={classNames('topic-chip', { 'is-active': selectedTopic === topic })}
                aria-pressed={selectedTopic === topic}
                onClick={() => selectTopic(topic)}
              >
                {topic}
                <span className='topic-count'>{count}</span>
              </button>
            )
          })}
        </div>

        {expandableVisible.length > 0 && (
          <button
            type='button'
            className='btn btn-secondary expand-all-btn'
            onClick={toggleAllVisible}
          >
            {allVisibleExpanded
              ? (
                <>
                  <ChevronUp size={16} aria-hidden='true' />
                  Collapse All
                </>
                )
              : (
                <>
                  <ChevronDown size={16} aria-hidden='true' />
                  Expand All
                </>
                )}
          </button>
        )}
      </div>

      <div className='testimonials-list'>
        {visibleTestimonials.map((testimonial, index) => {
          const hasLong = Array.isArray(testimonial.long)
          const isExpanded = expandedAuthors.has(testimonial.author) && hasLong
          const paragraphs = isExpanded ? testimonial.long : testimonial.short

          return (
            <article className='card testimonial-card' key={testimonial.author}>
              <div className='testimonial-quote-mark' aria-hidden='true'>
                &ldquo;
              </div>

              <div className='testimonial-body' id={`testimonial-body-${index}`}>
                {paragraphs.map(renderParagraph)}
              </div>

              {hasLong && (
                <div className='testimonial-actions'>
                  <button
                    type='button'
                    className='testimonial-toggle'
                    aria-expanded={isExpanded}
                    aria-controls={`testimonial-body-${index}`}
                    onClick={() => toggleOne(testimonial.author)}
                  >
                    {isExpanded ? 'Show Less' : 'Read Full Testimonial'}
                  </button>
                </div>
              )}

              <footer className='testimonial-bottom'>
                <span>— {testimonial.author}</span>
                {testimonial.topics.length > 0 && (
                  <div className='testimonial-tags'>
                    {testimonial.topics.map((tag) => (
                      <span key={tag} className='testimonial-tag'>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </footer>
            </article>
          )
        })}
      </div>

      <div className='testimonials-pagination'>
        <p className='pagination-status'>
          Showing {visibleTestimonials.length} of {filtered.length} testimonials
        </p>
        {hasMore && (
          <button
            type='button'
            className='btn btn-primary'
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            Load More Testimonials
          </button>
        )}
      </div>
    </div>
  )
}

export default TestimonialsPage
