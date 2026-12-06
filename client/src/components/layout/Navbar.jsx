
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
import logo from '../../assets/images/driveease-logo.png'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Brand Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="DriveEase - Drive Beyond Limits" />
        </Link>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/#cars" onClick={closeMenu}>Cars</a>
          <a href="/#about" onClick={closeMenu}>About</a>
          <a href="/#contact" onClick={closeMenu}>Contact</a>

          <div className="mobile-auth">
            <Link to="/login" className="nav-login" onClick={closeMenu}>
              Login
            </Link>

            <Link to="/register" className="nav-register" onClick={closeMenu}>
              Get Started
            </Link>
          </div>
        </nav>

        {/* Desktop Authentication */}
        <div className="nav-actions">
          <Link to="/login" className="nav-login">
            Login
          </Link>

          <Link to="/register" className="nav-register">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  )
}

export default Navbar
