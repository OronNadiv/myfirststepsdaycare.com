import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react'
import './contact.scss'

const googleMapsUrl =
  'https://maps.google.com/maps?' +
  'f=q&source=embed&hl=en&geocode=' +
  '&q=1586+41st+Avenue,+San+Francisco,+CA&aq=0&oq=1586+41st+Avenue&sll=37.757257,-122.500329' +
  '&sspn=0.001221,0.002245&ie=UTF8&hq=' +
  '&hnear=1586+41st+Ave,+San+Francisco,+California+94122' +
  '&t=m&ll=37.757212,-122.500219&spn=0.020358,0.025749&z=14' +
  '&iwloc=A'

const googleMapsEmbedUrl =
  'https://maps.google.com/maps?' +
  'f=q&source=embed&hl=en&geocode=' +
  '&q=1586+41st+Avenue,+San+Francisco,+CA&aq=0&oq=1586+41st+Avenue&sll=37.757257,-122.500329' +
  '&sspn=0.001221,0.002245&ie=UTF8&hq=' +
  '&hnear=1586+41st+Ave,+San+Francisco,+California+94122' +
  '&t=m&ll=37.757212,-122.500219&spn=0.020358,0.041113&z=14' +
  '&iwloc=near&output=embed'

const ContactPage = () => {
  return (
    <div className='contact-page'>
      <header className='page-header'>
        <span className='badge'>Get in Touch</span>
        <h1>Contact Me</h1>
        <p className='page-subtitle'>
          Please feel free to reach out with any questions, availability inquiries, or to arrange a visit.
        </p>
      </header>

      <div className='contact-grid'>
        <div className='contact-cards'>
          <article className='card contact-card'>
            <div className='contact-card-icon' aria-hidden='true'>
              <Phone size={20} />
            </div>
            <div className='contact-card-body'>
              <h2>Phone</h2>
              <p>
                <a href='tel:415-564-7703' className='contact-link-large'>
                  (415) 564-7703
                </a>
              </p>
              <a href='tel:415-564-7703' className='btn btn-primary contact-cta'>
                <Phone size={16} aria-hidden='true' />
                Call Now
              </a>
            </div>
          </article>

          <article className='card contact-card'>
            <div className='contact-card-icon' aria-hidden='true'>
              <MapPin size={20} />
            </div>
            <div className='contact-card-body'>
              <h2>Address</h2>
              <p>
                <a target='_blank' rel='noopener noreferrer' href={googleMapsUrl}>
                  1586 41st Ave.
                  <br />
                  San Francisco, CA, 94122
                </a>
              </p>
              <a
                target='_blank'
                rel='noopener noreferrer'
                href={googleMapsUrl}
                className='btn btn-secondary contact-cta'
              >
                Open in Google Maps
                <ExternalLink size={15} aria-hidden='true' />
              </a>
            </div>
          </article>

          <article className='card contact-card'>
            <div className='contact-card-icon' aria-hidden='true'>
              <Clock size={20} />
            </div>
            <div className='contact-card-body'>
              <h2>Hours</h2>
              <p className='contact-hours'>Monday – Friday · 7:00 AM – 6:00 PM</p>
              <p className='contact-note'>Drop-off from 7:00–8:00 AM; Pick-up from 5:00–6:00 PM.</p>
            </div>
          </article>
        </div>

        <div className='card map-card'>
          <iframe
            title='My First Steps Daycare location map'
            src={googleMapsEmbedUrl}
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          />
        </div>
      </div>
    </div>
  )
}

export default ContactPage
