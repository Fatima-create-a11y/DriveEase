
import './WhyChooseUs.css'

const features = [
  {
    number: '01',
    title: 'Premium Fleet',
    description:
      'Explore a carefully selected collection of luxury, sports and everyday vehicles for every journey.',
    tag: 'QUALITY YOU CAN FEEL',
  },
  {
    number: '02',
    title: 'Transparent Pricing',
    description:
      'Know what you are paying for with clear rental rates and upfront service charges.',
    tag: 'NO HIDDEN SURPRISES',
  },
  {
    number: '03',
    title: 'Easy Booking',
    description:
      'Choose your vehicle, select your rental dates and complete your booking through a simple process.',
    tag: 'BOOK WITH EASE',
  },
  {
    number: '04',
    title: 'Customer Support',
    description:
      'Get assistance with your rental journey, from booking questions to return arrangements.',
    tag: 'HERE WHEN YOU NEED US',
  },
]

function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">

        <div className="why-heading">
          <p className="why-label">THE DRIVE EASE ADVANTAGE</p>

          <h2>
            Why Choose <span>DriveEase?</span>
          </h2>

          <p>
            More than a rental. An experience designed around
            comfort, convenience and the freedom to drive.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature) => (
            <article className="why-card" key={feature.number}>
              <div className="why-card-top">
                <span className="why-number">{feature.number}</span>
                <span className="why-arrow">↗</span>
              </div>

              <div className="why-card-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>

              <div className="why-card-bottom">
                <span>{feature.tag}</span>
                <div className="why-line"></div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
