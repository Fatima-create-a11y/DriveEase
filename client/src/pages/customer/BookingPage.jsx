
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import BookingForm from "../../components/booking/BookingForm";
import { vehicles } from "../../data/vehicles";
import logo from "../../assets/images/driveease-logo.png";
import "./BookingPage.css";

const TEMP_CUSTOMER = {
  id: "CUST-001",
  name: "Ali Ahmed",
  email: "ali@example.com",
};

const vehicleColors = [
  { name: "Black", value: "#07111f" },
  { name: "Blue", value: "#1265d8" },
  { name: "Red", value: "#bd2939" },
  { name: "Silver", value: "#9ba8b8" },
];

function BookingPage() {
  const [searchParams] = useSearchParams();

  const vehicleId = searchParams.get("vehicleId");
  const requestedColor = searchParams.get("color");

  const vehicle = vehicles.find(
    (item) => String(item.id) === String(vehicleId)
  );

  const [selectedColor, setSelectedColor] = useState(
    requestedColor || "Black"
  );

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
              <Link to="/#cars" className="booking-link-btn">
                Browse all cars
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const formattedPrice = Number(vehicle.price).toLocaleString("en-PK");

  const bookingVehicle = {
    ...vehicle,
    dailyPrice: Number(vehicle.price),
  };

  return (
    <div className="booking-page">

      {/* LEFT PANEL: SELECTED VEHICLE */}
      <aside className="booking-vehicle-panel">

        <img
          className="booking-vehicle-image"
          src={vehicle.image}
          alt={vehicle.name}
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

          <Link to="/#cars" className="booking-change-car">
            <span className="booking-change-icon">⟳</span>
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
              <span className="booking-spec-icon">♟</span>
              <span>{vehicle.seats} Seats</span>
            </div>

            <div className="booking-spec">
              <span className="booking-spec-icon">⚙</span>
              <span>{vehicle.transmission}</span>
            </div>

            <div className="booking-spec">
              <span className="booking-spec-icon">⛽</span>
              <span>{vehicle.fuel}</span>
            </div>

            <div className="booking-color-options">
              {vehicleColors.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  title={item.name}
                  aria-label={`Select ${item.name} colour`}
                  aria-pressed={selectedColor === item.name}
                  className={`booking-color-swatch ${
                    selectedColor === item.name ? "active" : ""
                  }`}
                  style={{ backgroundColor: item.value }}
                  onClick={() => setSelectedColor(item.name)}
                />
              ))}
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

          <a href="/#cars">Discover Cars</a>

          <span className="booking-topbar-divider" />

          <a href="/#contact">Contact</a>

          <Link to="/login" className="booking-login-link">
            <span>♙</span>
            Login
          </Link>
        </header>

        <main className="booking-main-content">
          <BookingForm
            vehicle={bookingVehicle}
            color={selectedColor}
            customer={TEMP_CUSTOMER}
          />
        </main>
      </section>
    </div>
  );
}

export default BookingPage;
