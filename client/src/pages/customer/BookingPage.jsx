import { Link, useSearchParams } from "react-router-dom";
import BookingForm from "../../components/booking/BookingForm";
import { vehicles } from "../../data/vehicles";

/* ------------------------------------------------------------------
   TEMPORARY CUSTOMER, delete when Malaika's auth is merged.
   Replace with: const { user } = useAuth();
   and build the customer from user (id, name, email).
------------------------------------------------------------------- */
const TEMP_CUSTOMER = {
  id: "CUST-001",
  name: "Ali Ahmed",
  email: "ali@example.com",
};

function BookingPage() {
  const [searchParams] = useSearchParams();
  const vehicleId = searchParams.get("vehicleId");
  const requestedColor = searchParams.get("color");

  const vehicle = vehicles.find((v) => String(v.id) === vehicleId);

  if (!vehicle) {
    return (
      <div className="booking-page">
        <div className="booking-page-inner">
          <h1>Vehicle not found</h1>
          <p className="booking-page-sub">
            Please choose a vehicle first, then click Book This Car.
          </p>
          <Link to="/cars" className="booking-link-btn">
            Browse Cars
          </Link>
        </div>
      </div>
    );
  }

  // Colour comes from the URL sent by the vehicle details page
  const color = requestedColor || "Not specified";

  return (
    <div className="booking-page">
      <div className="booking-page-inner">
        <p className="booking-page-label">Book Your Drive</p>
        <h1>Complete Your Booking</h1>

        <div className="selected-vehicle-card">
          <img
            className="selected-vehicle-image"
            src={vehicle.image}
            alt={vehicle.name}
          />
          <div className="selected-vehicle-info">
            <h2>{vehicle.name}</h2>
            <p>{vehicle.brand}</p>
          </div>
          <ul>
            <li><span>Colour</span> {color}</li>
            <li><span>Daily price</span> PKR {vehicle.price.toLocaleString()}</li>
            <li><span>Transmission</span> {vehicle.transmission}</li>
            <li><span>Seats</span> {vehicle.seats}</li>
          </ul>
        </div>

        <BookingForm
          vehicle={{
            id: vehicle.id,
            name: vehicle.name,
            dailyPrice: vehicle.price,
          }}
          color={color}
          customer={TEMP_CUSTOMER}
        />
      </div>
    </div>
  );
}

export default BookingPage;