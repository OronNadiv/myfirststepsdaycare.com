import { CheckCircle2, Clock, MapPin, PartyPopper, Trees, Utensils } from 'lucide-react'
import './daycare.scss'

const googleMapsUrl =
  'https://maps.google.com/maps?' +
  'f=q&source=embed&hl=en&geocode=&q=1586+41st+Avenue,+San+Francisco,+CA&aq=0' +
  '&oq=1586+41st+Avenue&sll=37.757257,-122.500329&sspn=0.001221,0.002245&ie=UTF8' +
  '&hq=&hnear=1586+41st+Ave,+San+Francisco,+California+94122&t=m&ll=37.757212,-122.500219' +
  '&spn=0.020358,0.025749&z=14&iwloc=A'

const BREAKFAST_ITEMS = [
  'Homemade bread (freshly made every other day) using organic wheat flour, organic flax seed powder, organic chia seed, and/or organic wheat germ',
  'Seasonal organic fruit',
  'Milk'
]

const LUNCH_ITEMS = [
  'Homemade hot meals daily',
  'Brown rice, organic meats (i.e., chicken, ground turkey, beef), organic vegetables',
  'Grains (i.e., quinoa, amaranth, millets)',
  'Seasonal organic fruit',
  'Milk'
]

const SNACK_ITEMS = [
  'Organic yogurt and cottage cheese or wheat crackers and milk'
]

const SCHEDULE_ITEMS = [
  { time: '7:00-8:00 AM', activity: 'Children Arrive' },
  { time: '8:00 AM', activity: 'Breakfast' },
  { time: '8:45 AM', activity: 'Hygiene' },
  { time: '9:00 AM', activity: 'Reading, puzzles/Nap time' },
  { time: '10:00 AM', activity: 'Play time indoors or in backyard (depending on weather)' },
  { time: '12:00 PM', activity: 'Lunch' },
  { time: '12:45 PM', activity: 'Hygiene' },
  { time: '1:00 PM', activity: 'Relax/Music time' },
  { time: '2:00 PM', activity: 'Nap time' },
  { time: '4:00 PM', activity: 'Afternoon snack' },
  { time: '5:00-6:00 PM', activity: 'Pick-Up Time' }
]

const SPACE_TAGS = ['Large Play Area', 'Small Kitchen', 'Spacious Backyard', 'Separate Nap Room']

const DaycarePage = () => {
  return (
    <div className='daycare-page'>
      <header className='page-header'>
        <span className='badge badge--sage'>
          <Trees size={14} aria-hidden='true' />
          Home, Nutrition &amp; Routine
        </span>
        <h1>The Daycare</h1>
        <p className='page-subtitle'>
          A warm, structured home environment with organic homemade meals and dedicated indoor &amp; outdoor spaces.
        </p>
      </header>

      <section className='card daycare-overview'>
        <div className='overview-copy'>
          <p>
            My First Steps daycare is located at{' '}
            <a target='_blank' rel='noopener noreferrer' href={googleMapsUrl}>
              1586 41st Ave., San Francisco, CA
            </a>
            . It is licensed to serve up to eight children, of whom no more than three can be infants. Zoila runs My
            First Steps daycare in her home. The entire lower level is devoted to My First Steps Daycare, and houses a
            large play area, a small kitchen, a spacious backyard, and a separate nap room.
          </p>
          <div className='space-tags'>
            {SPACE_TAGS.map((tag) => (
              <span key={tag} className='space-tag'>
                <MapPin size={14} aria-hidden='true' />
                {tag}
              </span>
            ))}
          </div>
        </div>
        <figure className='overview-photo'>
          <picture>
            <source srcSet='/gallery/5.webp' type='image/webp' />
            <img
              src='/gallery/5.jpg'
              alt='Separate quiet nap room at My First Steps Daycare'
              width={1280}
              height={850}
              loading='lazy'
              decoding='async'
            />
          </picture>
        </figure>
      </section>

      <section className='daycare-section' aria-labelledby='nutrition-heading'>
        <div className='section-heading'>
          <span className='section-icon section-icon--sage' aria-hidden='true'>
            <Utensils size={20} />
          </span>
          <div>
            <h2 id='nutrition-heading'>Nutrition</h2>
            <p>
              My First Steps Daycare provides fresh, homemade, balanced healthy meals using organic ingredients. Meals
              include breakfast, a morning snack, lunch, and an afternoon snack.
            </p>
          </div>
        </div>

        <div className='meal-grid'>
          <article className='card meal-card'>
            <h3>Breakfast</h3>
            <ul className='tick-list'>
              {BREAKFAST_ITEMS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden='true' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className='card meal-card'>
            <h3>Lunch</h3>
            <ul className='tick-list'>
              {LUNCH_ITEMS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden='true' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className='card meal-card'>
            <h3>Snack</h3>
            <ul className='tick-list'>
              {SNACK_ITEMS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden='true' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className='daycare-section' aria-labelledby='schedule-heading'>
        <div className='section-heading'>
          <span className='section-icon section-icon--teal' aria-hidden='true'>
            <Clock size={20} />
          </span>
          <div>
            <h2 id='schedule-heading'>Activities and Daily Schedule</h2>
            <p>
              A consistent, comforting rhythm of nourishment, active play, learning, and rest.
            </p>
          </div>
        </div>

        <div className='card schedule-card'>
          <ul className='schedule-list'>
            {SCHEDULE_ITEMS.map(({ time, activity }) => (
              <li key={`${time}-${activity}`} className='schedule-row'>
                <span className='schedule-time'>{time}</span>
                <span className='schedule-activity'>{activity}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className='card reunion-card' aria-labelledby='reunions-heading'>
        <div className='section-icon section-icon--honey' aria-hidden='true'>
          <PartyPopper size={22} />
        </div>
        <div>
          <h2 id='reunions-heading'>Annual Reunions</h2>
          <p>
            When children attend My First Steps Daycare, they truly become a part of Zoila&#39;s extended family.
            Zoila and her family organize an annual picnic for all current and past attendees and their families.
          </p>
        </div>
      </section>
    </div>
  )
}

export default DaycarePage
