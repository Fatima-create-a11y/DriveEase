
import './Footer.css'

function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2>
            Drive<span>Ease.</span>
          </h2>

          <p className="footer-slogan">
            DRIVE BEYOND LIMITS
          </p>

          <p className="footer-description">
            Discover extraordinary journeys with a premium
            car rental experience designed around comfort,
            convenience and freedom.
          </p>
        </div>

        {/* Quick links */}
        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#cars">Our Cars</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="#cars">Luxury Rentals</a>
          <a href="#cars">Sports Cars</a>
          <a href="#contact">Booking Assistance</a>
          <a href="#contact">Customer Support</a>
        </div>

        {/* Account */}
        <div className="footer-links">
          <h3>Your Account</h3>
          <a href="/login">Login</a>
          <a href="/register">Create Account</a>
          <a href="/login">My Bookings</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 DriveEase. All rights reserved.
        </p>

        <p className="footer-bottom-tagline">
          Designed for those who love the drive.
        </p>
      </div>

    </footer>
  )
}

export default Footer
