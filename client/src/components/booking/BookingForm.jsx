import { useState } from "react";
import { Link } from "react-router-dom";
import PriceSummary from "./PriceSummary";
import {
  calculateRentalDays,
  calculatePricing,
  createBooking,
  PICKUP_LOCATION,
} from "../../services/bookingService";
import "./BookingForm.css";

// Local date as YYYY-MM-DD
const today = () => new Date().toLocaleDateString("en-CA");

function BookingForm({ vehicle, color, customer }) {
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [homeDelivery, setHomeDelivery] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [fuelService, setFuelService] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const rentalDays = calculateRentalDays(pickupDate, returnDate);

  const validate = () => {
    const newErrors = {};

    if (!vehicle) newErrors.vehicle = "Selected vehicle was not found.";

    if (!pickupDate) {
      newErrors.pickupDate = "Pickup date is required.";
    } else if (pickupDate < today()) {
      newErrors.pickupDate = "Pickup date cannot be in the past.";
    }

    if (!returnDate) {
      newErrors.returnDate = "Return date is required.";
    } else if (pickupDate && returnDate <= pickupDate) {
      newErrors.returnDate = "Return date must be after the pickup date.";
    }

    if (homeDelivery && !deliveryAddress.trim()) {
      newErrors.deliveryAddress = "Please enter a delivery address.";
    }

    if (paymentMethod !== "Cash" && paymentMethod !== "Online") {
      newErrors.paymentMethod = "Please select a payment method.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const pricing = calculatePricing({
      dailyPrice: vehicle.dailyPrice,
      rentalDays,
      homeDelivery,
      fuelService,
    });

    const booking = createBooking({
      customerId: customer.id,
      customerName: customer.name,
      customerEmail: customer.email,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      color,
      pickupDate,
      returnDate,
      rentalDays,
      pickupLocation: PICKUP_LOCATION,
      homeDelivery,
      deliveryAddress: homeDelivery ? deliveryAddress.trim() : "",
      deliveryCharge: pricing.deliveryCharge,
      fuelService,
      fuelCharge: pricing.fuelCharge,
      dailyPrice: vehicle.dailyPrice,
      baseRentalCost: pricing.baseRentalCost,
      totalAmount: pricing.totalAmount,
      paymentMethod,
      paymentStatus: "Pending",
      bookingStatus: "Reserved",
    });

    setConfirmedBooking(booking);
  };

  if (confirmedBooking) {
    return (
      <div className="booking-confirmation">
        <h2>Booking Confirmed (Demo)</h2>
        <p>
          Your demonstration booking <strong>{confirmedBooking.bookingId}</strong>{" "}
          has been saved.
        </p>
        <p>
          {confirmedBooking.vehicleName} ({confirmedBooking.color}) from{" "}
          {confirmedBooking.pickupDate} to {confirmedBooking.returnDate}
        </p>
        <p>
          Total: PKR {confirmedBooking.totalAmount.toLocaleString()} — pay by{" "}
          {confirmedBooking.paymentMethod === "Cash"
            ? "cash"
            : "online payment (demo)"}
        </p>
        <p className="booking-note">
          This is a frontend demonstration. No real reservation or payment has
          been made.
        </p>
        <Link to="/customer/dashboard" className="booking-link-btn">
          View My Bookings
        </Link>
      </div>
    );
  }

  return (
    <form className="booking-form-layout" onSubmit={handleSubmit} noValidate>
      <div className="booking-form-fields">
        {errors.vehicle && <p className="field-error">{errors.vehicle}</p>}

        <h3>Rental Dates</h3>
        <div className="booking-date-grid">
          <div className="form-group">
            <label htmlFor="pickupDate">Pickup date</label>
            <input
              id="pickupDate"
              type="date"
              min={today()}
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
            />
            {errors.pickupDate && (
              <span className="field-error">{errors.pickupDate}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="returnDate">Return date</label>
            <input
              id="returnDate"
              type="date"
              min={pickupDate || today()}
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
            />
            {errors.returnDate && (
              <span className="field-error">{errors.returnDate}</span>
            )}
          </div>
        </div>
        <p className="rental-days-note">
          Rental days: <strong>{rentalDays}</strong>
        </p>
        <p className="availability-note">
          Availability check: sample result only. The real check will be
          connected later.
        </p>

        <h3>Pickup and Return Location</h3>
        <p className="location-box">{PICKUP_LOCATION}</p>

        <h3>Optional Services</h3>
        <label className="check-row">
          <input
            type="checkbox"
            checked={homeDelivery}
            onChange={(e) => setHomeDelivery(e.target.checked)}
          />
          Home delivery (extra charge)
        </label>
        {homeDelivery && (
          <div className="form-group">
            <label htmlFor="deliveryAddress">Delivery address</label>
            <textarea
              id="deliveryAddress"
              rows="3"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Enter your delivery address"
            />
            {errors.deliveryAddress && (
              <span className="field-error">{errors.deliveryAddress}</span>
            )}
          </div>
        )}
        <label className="check-row">
          <input
            type="checkbox"
            checked={fuelService}
            onChange={(e) => setFuelService(e.target.checked)}
          />
          Fuel filling service (extra charge)
        </label>

        <h3>Payment Method</h3>
        <label className="check-row">
          <input
            type="radio"
            name="paymentMethod"
            value="Cash"
            checked={paymentMethod === "Cash"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Cash
        </label>
        <label className="check-row">
          <input
            type="radio"
            name="paymentMethod"
            value="Online"
            checked={paymentMethod === "Online"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Online Payment (Demo)
        </label>
        {paymentMethod === "Online" && (
          <p className="booking-note">
            Demo only: no card details are collected and no real payment is
            processed.
          </p>
        )}
        {errors.paymentMethod && (
          <span className="field-error">{errors.paymentMethod}</span>
        )}
      </div>

      <div className="booking-form-side">
        <PriceSummary
          dailyPrice={vehicle?.dailyPrice}
          rentalDays={rentalDays}
          homeDelivery={homeDelivery}
          fuelService={fuelService}
        />
        <button type="submit" className="confirm-booking-btn">
          Confirm Booking
        </button>
      </div>
    </form>
  );
}

export default BookingForm;