
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  getVehicles,
  isVehicleColorAvailable,
  reserveVehicleColor,
} from "../../services/vehicleInventoryService";
import {
  calculateRentalDays,
  calculatePricing,
  createBooking,
  PICKUP_LOCATION,
} from "../../services/bookingService";
import "./BookingForm.css";

const steps = ["Dates", "Pickup", "Services", "Payment"];

const today = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDate = (dateString) => {
  if (!dateString) return "";

  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatPKR = (amount) =>
  `PKR ${Number(amount || 0).toLocaleString("en-PK")}`;

function BookingForm({ vehicle, color, customer, onBookingComplete}) {
  const [currentStep, setCurrentStep] = useState(0);

  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const [homeDelivery, setHomeDelivery] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const [fuelService, setFuelService] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const rentalDays = calculateRentalDays(pickupDate, returnDate);

  const pricing = calculatePricing({
    dailyPrice: vehicle.dailyPrice,
    rentalDays,
    homeDelivery,
    fuelService,
  });

  // STEP 1 VALIDATION
  const validateDates = () => {
    const newErrors = {};

    if (!pickupDate) {
      newErrors.pickupDate = "Please select your pickup date.";
    } else if (pickupDate < today()) {
      newErrors.pickupDate = "Pickup date cannot be in the past.";
    }

    if (!returnDate) {
      newErrors.returnDate = "Please select your return date.";
    } else if (pickupDate && returnDate <= pickupDate) {
      newErrors.returnDate = "Return date must be after pickup date.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // STEP 2 VALIDATION
  const validatePickup = () => {
    const newErrors = {};

    if (homeDelivery && !deliveryAddress.trim()) {
      newErrors.deliveryAddress = "Please enter your delivery address.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // MOVE TO NEXT STEP
  const goNext = () => {
    if (currentStep === 0 && !validateDates()) return;
    if (currentStep === 1 && !validatePickup()) return;

    setErrors({});

    setCurrentStep((previous) => Math.min(previous + 1, 3));
  };

  // MOVE TO PREVIOUS STEP
  const goBack = () => {
    setErrors({});
    setCurrentStep((previous) => Math.max(previous - 1, 0));
  };

  // FINAL BOOKING SUBMISSION
  const handleSubmit = () => {
    // Booking is allowed ONLY on the Payment step.
    if (currentStep !== 3) {
      console.warn("Booking blocked: Payment step not reached.");
      return;
    }

    if (!validateDates()) {
      setCurrentStep(0);
      return;
    }

    if (!validatePickup()) {
      setCurrentStep(1);
      return;
    }

    if (!vehicle || !customer) {
      setErrors({ general: "Booking information is incomplete." });
      return;
    }

    // Recheck the latest vehicle and colour availability.
    const latestVehicle = getVehicles().find(
      (item) => String(item.id) === String(vehicle.id)
    );

    if (!latestVehicle || !isVehicleColorAvailable(latestVehicle, color)) {
      setErrors({
        general:
          "Sorry, this vehicle colour is no longer available. Please select another colour.",
      });
      return;
    }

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

    // Reserve only the selected colour.
    reserveVehicleColor(vehicle.id, color);

    onBookingComplete?.();
    setConfirmedBooking(booking);
  };


  // BOOKING CONFIRMATION
  if (confirmedBooking) {
    return (
      <div className="booking-confirmation">
        <h2>Booking Confirmed!</h2>

        <p>
          Your DriveEase demonstration booking has been saved.
        </p>

        <p>
          Booking ID: <strong>{confirmedBooking.bookingId}</strong>
        </p>

        <p>
          Vehicle: {confirmedBooking.vehicleName} ({confirmedBooking.color})
        </p>

        <p>
          Rental period: {formatDate(confirmedBooking.pickupDate)} –{" "}
          {formatDate(confirmedBooking.returnDate)}
        </p>

        <p>
          Total amount:{" "}
          <strong>{formatPKR(confirmedBooking.totalAmount)}</strong>
        </p>

        <p>
          Payment method: {confirmedBooking.paymentMethod}
        </p>

        <p className="booking-step-note">
          Demo booking only. No real reservation or payment has been processed.
        </p>

        <Link to="/" className="booking-link-btn">
          Return to Home
        </Link>
      </div>
    );
  }

  const stepHeadings = [
    {
      title: "When would you like your drive?",
      subtitle: "Select your preferred pickup and return dates.",
    },
    {
      title: "How would you like to receive your car?",
      subtitle: "Choose your preferred pickup option.",
    },
    {
      title: "Make your journey even better.",
      subtitle: "Choose any additional services you need.",
    },
    {
      title: "Choose your payment method.",
      subtitle: "Select how you would like to pay for your booking.",
    },
  ];

  return (
    <div className="booking-form-layout">
      {/* STEP PROGRESS */}
      <div className="booking-stepper">
        {steps.map((step, index) => (
          <div className="booking-step-group" key={step}>
            <div
              className={`booking-step ${
                currentStep === index
                  ? "active"
                  : currentStep > index
                  ? "completed"
                  : ""
              }`}
            >
              <span className="booking-step-number">
                {currentStep > index ? "✓" : index + 1}
              </span>

              <span className="booking-step-label">{step}</span>
            </div>

            {index < steps.length - 1 && (
              <span
                className={`booking-step-line ${
                  currentStep > index ? "completed" : ""
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* STEP HEADING */}
      <div className="booking-heading">
        <h2>{stepHeadings[currentStep].title}</h2>
        <p>{stepHeadings[currentStep].subtitle}</p>
      </div>

      {/* STEP 1: DATES */}
      {currentStep === 0 && (
        <div className="booking-step-content">
          <div className="booking-date-fields">
            <div className="booking-input-group">
              <label htmlFor="pickupDate">Pickup date</label>

              <input
                id="pickupDate"
                type="date"
                value={pickupDate}
                min={today()}
                onClick={(e) => e.currentTarget.showPicker?.()}
                onChange={(e) => {
                  setPickupDate(e.target.value);
                  setErrors((prev) => ({ ...prev, pickupDate: "" }));
                }}
              />

              {errors.pickupDate && (
                <span className="booking-field-error">
                  {errors.pickupDate}
                </span>
              )}
            </div>

            <div className="booking-input-group">
              <label htmlFor="returnDate">Return date</label>

              <input
                id="returnDate"
                type="date"
                value={returnDate}
                min={pickupDate || today()}
                onClick={(e) => e.currentTarget.showPicker?.()}
                onChange={(e) => {
                  setReturnDate(e.target.value);
                  setErrors((prev) => ({ ...prev, returnDate: "" }));
                }}
              />

              {errors.returnDate && (
                <span className="booking-field-error">
                  {errors.returnDate}
                </span>
              )}
            </div>
          </div>

          <div className="booking-date-summary">
            <span className="booking-date-summary-icon">▦</span>

            {pickupDate && returnDate && rentalDays > 0 ? (
              <span>
                {formatDate(pickupDate)} to {formatDate(returnDate)}
                {" · "}
                {rentalDays} {rentalDays === 1 ? "day" : "days"}
              </span>
            ) : (
              <span>Select your dates to see the rental duration.</span>
            )}
          </div>

          <p className="booking-step-note">
            Your rental price is calculated automatically based on the
            number of days selected.
          </p>
        </div>
      )}

      {/* STEP 2: PICKUP */}
      {currentStep === 1 && (
        <div className="booking-step-content">
          <button
            type="button"
            className={`booking-option-card ${
              !homeDelivery ? "selected" : ""
            }`}
            onClick={() => {
              setHomeDelivery(false);
              setDeliveryAddress("");
              setErrors({});
            }}
          >
            <span className="booking-option-icon">📍</span>

            <span className="booking-option-copy">
              <strong>Pick up from our office</strong>
              <small>{PICKUP_LOCATION}</small>
            </span>

            <span className="booking-option-price free">Free</span>

            <span className="booking-option-check">
              {!homeDelivery ? "●" : "○"}
            </span>
          </button>

          <button
            type="button"
            className={`booking-option-card ${
              homeDelivery ? "selected" : ""
            }`}
            onClick={() => {
              setHomeDelivery(true);
              setErrors({});
            }}
          >
            <span className="booking-option-icon">⌂</span>

            <span className="booking-option-copy">
              <strong>Deliver to my home</strong>
              <small>We'll deliver your car to your address.</small>
            </span>

            <span className="booking-option-price">
              + PKR 3,000
            </span>

            <span className="booking-option-check">
              {homeDelivery ? "●" : "○"}
            </span>
          </button>

          {homeDelivery && (
            <div className="booking-input-group booking-address-field">
              <label htmlFor="deliveryAddress">Delivery address</label>

              <textarea
                id="deliveryAddress"
                rows="3"
                placeholder="Enter your complete delivery address"
                value={deliveryAddress}
                onChange={(event) => {
                  setDeliveryAddress(event.target.value);
                  setErrors({});
                }}
              />

              {errors.deliveryAddress && (
                <span className="booking-field-error">
                  {errors.deliveryAddress}
                </span>
              )}
            </div>
          )}

          <div className="booking-date-summary">
            <span className="booking-date-summary-icon">▦</span>
            <span>
              {formatDate(pickupDate)} to {formatDate(returnDate)}
              {" · "}
              {rentalDays} {rentalDays === 1 ? "day" : "days"}
            </span>
          </div>
        </div>
      )}

      {/* STEP 3: OPTIONAL SERVICES */}
      {currentStep === 2 && (
        <div className="booking-step-content">
          <button
            type="button"
            className={`booking-option-card ${
              fuelService ? "selected" : ""
            }`}
            onClick={() => setFuelService((previous) => !previous)}
          >
            <span className="booking-option-icon">⛽</span>

            <span className="booking-option-copy">
              <strong>Fuel filling service</strong>
              <small>
                Request fuel filling before your vehicle handover.
              </small>
            </span>

            <span className="booking-option-price">
              + PKR 4,000
            </span>

            <span className="booking-option-check">
              {fuelService ? "●" : "○"}
            </span>
          </button>

          <p className="booking-step-note">
            This service is optional. You can continue without selecting it.
          </p>

          <div className="booking-date-summary">
            <span className="booking-date-summary-icon">▦</span>
            <span>
              {formatDate(pickupDate)} to {formatDate(returnDate)}
              {" · "}
              {rentalDays} {rentalDays === 1 ? "day" : "days"}
            </span>
          </div>
        </div>
      )}

      {/* STEP 4: PAYMENT */}
      {currentStep === 3 && (
        <div className="booking-step-content">
          <button
            type="button"
            className={`booking-option-card ${
              paymentMethod === "Cash" ? "selected" : ""
            }`}
            onClick={() => setPaymentMethod("Cash")}
          >
            <span className="booking-option-icon">💵</span>

            <span className="booking-option-copy">
              <strong>Cash payment</strong>
              <small>Pay when you receive your vehicle.</small>
            </span>

            <span className="booking-option-check">
              {paymentMethod === "Cash" ? "●" : "○"}
            </span>
          </button>

          <button
            type="button"
            className={`booking-option-card ${
              paymentMethod === "Online" ? "selected" : ""
            }`}
            onClick={() => setPaymentMethod("Online")}
          >
            <span className="booking-option-icon">▣</span>

            <span className="booking-option-copy">
              <strong>Online payment</strong>
              <small>Demo option. No real payment will be processed.</small>
            </span>

            <span className="booking-option-check">
              {paymentMethod === "Online" ? "●" : "○"}
            </span>
          </button>

          <div className="booking-date-summary">
            <span className="booking-date-summary-icon">▦</span>
            <span>
              {formatDate(pickupDate)} to {formatDate(returnDate)}
              {" · "}
              {rentalDays} {rentalDays === 1 ? "day" : "days"}
            </span>
          </div>
        </div>
      )}

      {errors.general && (
        <p className="booking-field-error">{errors.general}</p>
      )}

      {/* PRICE BAR AND NAVIGATION */}
      <div className="booking-bottom-area">
        <div className="booking-bottom-bar">
          <div className="booking-total">
            <span className="booking-total-label">Total</span>

            <strong className="booking-total-amount">
              {formatPKR(pricing.totalAmount)}
            </strong>

            <span className="booking-total-note">
              Updates as you choose
            </span>
          </div>

          <div className="booking-bottom-divider" />

          <button
            type="button"
            className="booking-back-button"
            onClick={goBack}
            disabled={currentStep === 0}
          >
            Back
          </button>

          {currentStep < 3 ? (
            <button
              type="button"
              className="booking-continue-button"
              onClick={goNext}
            >
              Continue <span>→</span>
            </button>
          ) : (
            <button
              type="button"
              className="booking-continue-button"
              onClick={handleSubmit}
            >
              Confirm Booking <span>✓</span>
            </button>
          )}
        </div>

        <p className="booking-secure-note">
          <span>♢</span>
          Secure demo booking. No hidden charges.
        </p>
      </div>
    </div>
  );
}

export default BookingForm;
