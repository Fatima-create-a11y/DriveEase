
import Navbar from './components/layout/Navbar';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';

import FeaturedCars from './components/home/FeaturedCars';
import WhyChooseUs from './components/home/WhyChooseUs';
import AboutSection from './components/home/AboutSection';
import ContactSection from './components/home/ContactSection';
import Footer from './components/layout/Footer';

import BookingPage from './pages/customer/BookingPage';
import VehicleCatalogue from './pages/vehicles/VehicleCatalogue';
import VehicleDetails from './pages/vehicles/VehicleDetails';
import AdminDashboard from './pages/admin/AdminDashboard';
import VehicleInventory from './pages/admin/VehicleInventory';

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
  );
}

function AppContent() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith('/admin');
  const isBookingPage = location.pathname === '/booking';
  const isVehiclePage =
  location.pathname === '/cars' ||
  location.pathname === '/vehicles' ||
  location.pathname.startsWith('/vehicles/');

  return (
    <>
      {!isAdminPage && !isBookingPage && !isVehiclePage && <Navbar />}

      <Routes>
        {/* Customer pages */}
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/cars" element={<VehicleCatalogue />} />
        <Route path="/vehicles" element={<VehicleCatalogue />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />

        {/* Admin pages */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/inventory" element={<VehicleInventory />} />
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
