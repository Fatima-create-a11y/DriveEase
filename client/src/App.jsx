import Navbar from './components/layout/Navbar'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import FeaturedCars from './components/home/FeaturedCars'
import WhyChooseUs from './components/home/WhyChooseUs'
import AboutSection from './components/home/AboutSection'
import ContactSection from './components/home/ContactSection'
import Footer from './components/layout/Footer'
import BookingPage from "./pages/customer/BookingPage";
import VehicleManagement from "./pages/admin/vehicles/VehicleManagement";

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
          <div className="hero-bottom">
            <span>EXPERIENCE THE EXTRAORDINARY</span>
            <span>01 / 04</span>
          </div>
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

function AppContent() {
  const location = useLocation();

  return (
    <>
      {location.pathname !== "/booking" && !location.pathname.startsWith("/admin") && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/admin/vehicles" element={<VehicleManagement />} />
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

export default App;