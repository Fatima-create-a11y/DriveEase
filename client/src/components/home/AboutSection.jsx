
import './AboutSection.css'

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Left side: Automotive image */}
        <div className="about-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1100&auto=format&fit=crop&q=85"
            alt="Luxury sports car"
            className="about-image"
          />

          <div className="about-image-overlay"></div>

          <div className="about-image-caption">
            <span>DRIVE BEYOND LIMITS</span>
            <p>Every journey deserves an extraordinary drive.</p>
          </div>

          <div className="about-image-number">
            01 / DRIVE EASE
          </div>
        </div>

        {/* Right side: Company information */}
        <div className="about-content">

          <div className="about-heading">
            <p className="about-label">GET TO KNOW US</p>

            <h2>
              Redefining the Way
              <span>You Drive.</span>
            </h2>

            <div className="about-heading-line"></div>
          </div>

          <p className="about-intro">
            Welcome to DriveEase, where finding your perfect
            rental car becomes a simple and enjoyable experience.
          </p>

          <p className="about-description">
            We bring together a diverse collection of vehicles
            and a convenient booking experience to help you
            travel with comfort, confidence and freedom.
            Whether it is a business trip, a special occasion
            or an everyday journey, DriveEase helps you find
            the right car for the road ahead.
          </p>

          {/* Mission and commitment cards */}
          <div className="about-points">

            <div className="about-point">
              <div className="about-point-icon">
                <span>01</span>
              </div>

              <div className="about-point-text">
                <h3>Our Mission</h3>
                <p>
                  To make car rentals convenient, accessible
                  and reliable for every customer.
                </p>
              </div>

              <span className="about-point-arrow">↗</span>
            </div>

            <div className="about-point">
              <div className="about-point-icon">
                <span>02</span>
              </div>

              <div className="about-point-text">
                <h3>Our Commitment</h3>
                <p>
                  To provide a smooth rental experience
                  through quality vehicles and customer care.
                </p>
              </div>

              <span className="about-point-arrow">↗</span>
            </div>

          </div>

          {/* Feature highlights */}
          <div className="about-highlights">

            <div className="about-highlight">
              <span className="highlight-symbol">✦</span>
              <span>Premium Vehicles</span>
            </div>

            <div className="about-highlight">
              <span className="highlight-symbol">◈</span>
              <span>Easy Booking</span>
            </div>

            <div className="about-highlight">
              <span className="highlight-symbol">✓</span>
              <span>Customer Focus</span>
            </div>

          </div>

          {/* Explore fleet button */}
          <a href="#cars" className="about-button">
            Explore Our Fleet
            <span>↗</span>
          </a>

        </div>
      </div>
    </section>
  )
}

export default AboutSection
