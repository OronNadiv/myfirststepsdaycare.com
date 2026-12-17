import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import './not-found.scss'

const NotFoundPage = () => {
  return (
    <div className='not-found-page'>
      <div className='card not-found-card'>
        <span className='badge badge--honey'>
          <Compass size={14} aria-hidden='true' />
          Page Not Found
        </span>
        <h1>We couldn&apos;t find that page</h1>
        <p>
          The page you&apos;re looking for may have moved or the link may be out of date.
        </p>
        <div className='not-found-actions'>
          <Link to='/' className='btn btn-primary'>
            <ArrowLeft size={17} aria-hidden='true' />
            Back to Home
          </Link>
          <Link to='/contact' className='btn btn-secondary'>
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
