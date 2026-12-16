
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from 'react-router-dom';

import './App.css';

import FeaturedCars from './components/home/FeaturedCars';
import WhyChooseUs from './components/home/WhyChooseUs';
import AboutSection from './components/home/AboutSection';
import ContactSection from './components/home/ContactSection';
import Footer from './components/layout/Footer';

import BookingPage from './pages/customer/BookingPage';
import CustomerDashboard from './pages/customer/CustomerDashboard';

import VehicleCatalogue from './pages/vehicles/VehicleCatalogue';
import VehicleDetails from './pages/vehicles/VehicleDetails';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import AdminDashboard from './pages/admin/AdminDashboard';
import VehicleInventory from './pages/admin/VehicleInventory';
import Customers from './pages/admin/Customers';
import Messages from './pages/admin/Messages';
import Operations from './pages/admin/Operations';
import BookingManagement from './pages/admin/BookingManagement';
import ReportsAnalytics from './pages/admin/ReportsAnalytics';

import ProtectedRoute from './components/auth/ProtectedRoute';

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

function AuthPage({ mode }) {
  return (
    <main className="auth-page">
      <section className="auth-welcome">
        <p className="hero-tagline">THE DRIVE BEGINS HERE</p>

        <h1>
          YOUR JOURNEY.
          <span> YOUR DRIVE.</span>
        </h1>

        <p>
          Experience premium car rentals with comfort,
          confidence, and convenience.
        </p>
      </section>

      <section className="auth-section">
        {mode === 'register' ? <Register /> : <Login />}
      </section>
    </main>
  );
}

function AppContent() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith('/admin');
  const isCustomerPage = location.pathname.startsWith('/customer');
  const isBookingPage = location.pathname === '/booking';

  const isVehiclePage =
    location.pathname === '/cars' ||
    location.pathname === '/vehicles' ||
    location.pathname.startsWith('/vehicles/');

  const hideNavbar =
    isAdminPage ||
    isCustomerPage ||
    isBookingPage ||
    isVehiclePage;

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />

        <Route path="/cars" element={<VehicleCatalogue />} />
        <Route path="/vehicles" element={<VehicleCatalogue />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />

        {/* Customer protected pages */}
        <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
          <Route path="/customer" element={<CustomerDashboard />} />
          <Route path="/booking" element={<BookingPage />} />
        </Route>

        {/* Admin protected pages */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/inventory" element={<VehicleInventory />} />
          <Route path="/admin/customers" element={<Customers />} />
          <Route path="/admin/bookings" element={<BookingManagement />} />
          <Route path="/admin/messages" element={<Messages />} />
          <Route path="/admin/operations" element={<Operations />} />
          <Route path="/admin/reports" element={<ReportsAnalytics />} />

          {/* Redirect the old duplicate vehicle manager */}
          <Route
            path="/admin/vehicles"
            element={<Navigate to="/admin/inventory" replace />}
          />
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
