import aiInnovateImg from '../assets/ai innovate.jpg'
import calendarImg from '../assets/calendar.jpg'
import kidsImg from '../assets/kids.jpg'
import moneyImg from '../assets/money.jpg'
import timeImg from '../assets/time.jpg'

const details = [
  {
    icon: '01',
    label: 'Age group',
    value: '8-14 yrs',
    note: 'Perfect for curious school students',
    image: kidsImg,
  },
  {
    icon: '02',
    label: 'Duration',
    value: '4 weeks',
    note: 'Live classes with guided projects',
    image: timeImg,
  },
  {
    icon: '03',
    label: 'Mode',
    value: 'Online',
    note: 'Learn comfortably from home',
    image: aiInnovateImg,
  },
  {
    icon: '04',
    label: 'Fee',
    value: 'Rs. 2,999',
    note: 'Includes project guidance',
    image: moneyImg,
  },
  {
    icon: '05',
    label: 'Start date',
    value: '15 July 2026',
    note: 'Summer batch enrollment open',
    image: calendarImg,
  },
]

function Details() {
  return (
    <section className="section details-section" id="details">
      <div className="section-heading">
        <p className="eyebrow">Workshop details</p>
        <h2>Everything parents need to know</h2>
      </div>

      <div className="details-grid">
        {details.map((item) => (
          <article className="detail-card" key={item.label}>
            <img src={item.image} alt="" />
            <div className="detail-card-content">
              <small>{item.icon}</small>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Details
