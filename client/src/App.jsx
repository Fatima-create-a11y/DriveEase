
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from 'react-router-dom';

import './App.css';

import FeaturedCars from './components/home/FeaturedCars';
import WhyChooseUs from './components/home/WhyChooseUs';
import AboutSection from './components/home/AboutSection';
import ContactSection from './components/home/ContactSection';
import Footer from './components/layout/Footer';

import BookingPage from './pages/customer/BookingPage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import AdminDashboard from './pages/admin/AdminDashboard';
import Customers from './pages/admin/Customers';
import Messages from './pages/admin/Messages';
import Operations from './pages/admin/Operations';

import { getCurrentUser } from './services/authService';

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
  const navigate = useNavigate();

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
        {mode === 'register' ? (
          <Register />
        ) : (
          <Login />
        )}
      </section>
    </main>
  );
}


function ProtectedBookingRoute() {
  const location = useLocation();
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname + location.search,
        }}
      />
    );
  }

  if (currentUser.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

  return <BookingPage />;
}


function AppContent() {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith('/admin');

  const hideNavbar =
    isAdminPage || location.pathname === '/booking';

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/booking" element={<ProtectedBookingRoute />} />

        <Route path="/login" element={<AuthPage mode="login" />} />

        <Route path="/register" element={<AuthPage mode="register" />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/customers" element={<Customers />} />
        <Route path="/admin/messages" element={<Messages />} />
        <Route path="/admin/operations" element={<Operations />} />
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
