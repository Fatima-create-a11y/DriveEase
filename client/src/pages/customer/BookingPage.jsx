import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { RefreshCw, Users, Settings, Fuel, Palette } from "lucide-react";
import BookingForm from "../../components/booking/BookingForm";
import { getVehicles } from "../../services/vehicleInventoryService";
import logo from "../../assets/images/driveease-logo.png";
import "./BookingPage.css";
import useAuth from "../../hooks/useAuth";

function BookingPage() {
  const { user } = useAuth();

  const currentCustomer = user
    ? {
        id: user.email,
        name: user.name,
        email: user.email,
        phone: user.phone,
      }
    : null;
  const [searchParams] = useSearchParams();

  const vehicleId = searchParams.get("vehicleId");
  const requestedColor = searchParams.get("color");

  const [vehicles, setVehicles] = useState(() => getVehicles());
  const [bookingCompleted, setBookingCompleted] = useState(false);

  useEffect(() => {
    const refreshVehicles = () => {
      setVehicles(getVehicles());
    };

    window.addEventListener("driveeaseInventoryUpdated", refreshVehicles);
    window.addEventListener("storage", refreshVehicles);

    return () => {
      window.removeEventListener("driveeaseInventoryUpdated", refreshVehicles);
      window.removeEventListener("storage", refreshVehicles);
    };
  }, []);

  const vehicle = vehicles.find(
    (item) => String(item.id) === String(vehicleId)
  );

  const [selectedColor, setSelectedColor] = useState(
    requestedColor || "Black"
  );

  useEffect(() => {
    setSelectedColor(requestedColor || "Black");
  }, [requestedColor, vehicleId]);

  if (!vehicle) {
    return (
      <div className="booking-page">
        <div className="booking-content-panel">
          <main className="booking-main-content">
            <div className="booking-confirmation">
              <h2>Vehicle not found</h2>
              <p>
                Please select a vehicle from our catalogue before
                starting your booking.
              </p>
              <Link to="/vehicles" className="booking-link-btn">
                Browse all cars
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const selectedColorUnavailable = (
    vehicle.unavailableColors || []
  ).includes(selectedColor);

  if (
    !bookingCompleted &&
    (
      vehicle.availability !== "Available" ||
      selectedColorUnavailable
    )
  ) {
    return (
      <div className="booking-page">
        <div className="booking-content-panel">
          <main className="booking-main-content">
            <div className="booking-confirmation">
              <h2>Selected color currently unavailable</h2>
              <p>
                The {selectedColor} color of this vehicle is already booked.
                Please choose another available color.
              </p>
              <Link to="/vehicles" className="booking-link-btn">
                Browse available cars
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const formattedPrice = Number(vehicle.price || 0).toLocaleString("en-PK");

  const bookingVehicle = {
    ...vehicle,
    dailyPrice: Number(vehicle.price || 0),
  };

  return (
    <div className="booking-page">

      {/* LEFT PANEL: SELECTED VEHICLE */}
      <aside className="booking-vehicle-panel">

        <img
          className="booking-page-hero-image"
          src={
            vehicle.colors?.find(
              (item) => item.name === selectedColor
            )?.image || vehicle.image
          }
          alt={`${vehicle.name} - ${selectedColor}`}
        />

        <div className="booking-vehicle-overlay" />

        <div className="booking-brand-row">
          <Link to="/" aria-label="DriveEase home">
            <img
              src={logo}
              alt="DriveEase"
              className="booking-brand-logo"
            />
          </Link>

          <Link to="/vehicles" className="booking-change-car">
            <span className="booking-change-icon">
              <RefreshCw size={15} />
            </span>
            Change car
          </Link>
        </div>

        <div className="booking-vehicle-details">
          <p className="booking-vehicle-brand">{vehicle.brand}</p>

          <h1>{vehicle.name}</h1>

          <p className="booking-vehicle-price">
            PKR {formattedPrice}
            <span> / day</span>
          </p>

          <div className="booking-vehicle-specs">
            <div className="booking-spec">
              <span className="booking-spec-icon">
                <Users size={17} />
              </span>
              <span>{vehicle.seats || "N/A"} Seats</span>
            </div>

            <div className="booking-spec">
              <span className="booking-spec-icon">
                <Settings size={17} />
              </span>
              <span>{vehicle.transmission || "N/A"}</span>
            </div>

            <div className="booking-spec">
              <span className="booking-spec-icon">
                <Fuel size={17} />
              </span>
              <span>{vehicle.fuel || "N/A"}</span>
            </div>

            <div className="booking-color-options">
              {(vehicle.colors || []).map((item) => {
                const unavailable = (vehicle.unavailableColors || []).includes(item.name);

                return (
                  <button
                    key={item.name}
                    type="button"
                    title={`${item.name}${unavailable ? " - Booked" : ""}`}
                    aria-label={`Select ${item.name} colour`}
                    aria-pressed={selectedColor === item.name}
                    disabled={unavailable}
                    className={`booking-color-swatch ${
                      selectedColor === item.name ? "active" : ""
                    }`}
                    style={{ backgroundColor: item.code }}
                    onClick={() => setSelectedColor(item.name)}
                  />
                );
              })}
            </div>
          </div>

          <p className="booking-step-note">
            Selected colour: {selectedColor}
          </p>
        </div>
      </aside>

      {/* RIGHT PANEL: BOOKING FORM */}
      <section className="booking-content-panel">

        <header className="booking-topbar">
          <Link to="/">Home</Link>

          <span className="booking-topbar-divider" />

          <Link to="/vehicles">Discover Cars</Link>

          <span className="booking-topbar-divider" />

          <a href="/#contact">Contact</a>

          <Link to="/login" className="booking-login-link">
            <span>
              <Palette size={16} />
            </span>
            Login
          </Link>
        </header>

        <main className="booking-main-content">
          <BookingForm
            vehicle={bookingVehicle}
            color={selectedColor}
            customer={currentCustomer}
            onBookingComplete={() => setBookingCompleted(true)}
          />
        </main>
      </section>
    </div>
  );
}

export default BookingPage;
