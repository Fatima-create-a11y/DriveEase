
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'

import Navbar from './components/layout/Navbar'
import Navbar from './components/layout/Navbar'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import FeaturedCars from './components/home/FeaturedCars'
import WhyChooseUs from './components/home/WhyChooseUs'
import AboutSection from './components/home/AboutSection'
import ContactSection from './components/home/ContactSection'
import Footer from './components/layout/Footer'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

import './App.css'

import BookingPage from "./pages/customer/BookingPage";
function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="hero-tagline">
            PREMIUM CAR RENTAL EXPERIENCE
          </p>

          <h1>
            DRIVE BEYOND
            <span> LIMITS.</span>
          </h1>

          <p className="hero-description">
            Discover extraordinary journeys with exceptional cars.
            Your next adventure starts with DriveEase.
          </p>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() =>
                document.getElementById('cars')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
            >
              Explore Cars
            </button>

            <button
              className="btn-outline"
              onClick={() =>
                document.getElementById('about')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
            >
              Discover More
            </button>
          </div>
        </div>

        <div className="hero-bottom">
          <span>EXPERIENCE THE EXTRAORDINARY</span>
          <span>01 / 04</span>
        </div>
      </section>

      <FeaturedCars />
      <WhyChooseUs />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

function AuthPage({ mode }) {
  const navigate = useNavigate()

  return (
    <main className="auth-page">
      <div className="auth-welcome">
        <p className="hero-tagline">THE DRIVE BEGINS HERE</p>

        <h1>
          YOUR JOURNEY.
          <span> YOUR DRIVE.</span>
        </h1>

        <p>
          Experience premium car rentals with comfort, confidence,
          and convenience.
        </p>
      </div>

      <div className="auth-section">
        {mode === 'register' ? (
          <Register onLogin={() => navigate('/login')} />
        ) : (
          <Login onRegister={() => navigate('/register')} />
        )}
      </div>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="*" element={<Navigate to="/" replace />} />

function AppContent() {
  const location = useLocation();

  return (
    <>
      {location.pathname !== "/booking" && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<BookingPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App
