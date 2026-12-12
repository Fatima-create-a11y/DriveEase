
import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Wallet,
  Eye,
  CarFront,
  X,
  Headphones,
  Printer,

} from "lucide-react";

import "./CustomerBookings.css";

function formatDate(date) {
  if (!date) return "Not specified";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatPrice(amount) {
  return `PKR ${Number(amount || 0).toLocaleString("en-PK")}`;
}

function CustomerBookings({ bookings, onExploreCars }) {
  const [selectedBooking, setSelectedBooking] = useState(null);

  const activeBookings = bookings.filter((booking) =>
    ["Pending", "Reserved", "Confirmed", "Active"].includes(
      booking.bookingStatus
    )
  );
  const SUPPORT_EMAIL = "";

  const getStatusClass = (status) => {
    if (status === "Active") return "booking-status-active";
    if (status === "Confirmed") return "booking-status-confirmed";
    if (status === "Pending") return "booking-status-pending";
    return "booking-status-reserved";
  };
  const getBookingProgress = (status) => {
    const stages = ["Reserved", "Confirmed", "Active", "Completed"];
    const progressMap = {
      Pending: 0,
      Reserved: 0,
      Confirmed: 1,
      Active: 2,
      Completed: 3,
    };

    return {
      stages,
      currentStep: progressMap[status] ?? 0,
    };
  };

  return (
    <div className="customer-bookings">
      <div className="bookings-heading">
        <div>
          <p className="overview-eyebrow">YOUR RESERVATIONS</p>
          <h2>My Bookings</h2>
          <p>Manage and track your upcoming rental journeys.</p>
        </div>

        <span className="bookings-count">
          {activeBookings.length} Active
        </span>
      </div>

      {activeBookings.length === 0 ? (
        <div className="bookings-empty-state">
          <CarFront size={42} />
          <h3>No Active Bookings</h3>
          <p>
            You don't have any upcoming reservations.
            Explore our premium collection to plan your next journey.
          </p>

          <button type="button" onClick={onExploreCars}>
            Explore Cars
          </button>
        </div>
      ) : (
        <div className="bookings-list">
          {activeBookings.map((booking) => (
            <article
              className="booking-card"
              key={booking.bookingId}
            >
              <div className="booking-card-image">
                {booking.vehicle?.image ? (
                  <img
                    src={booking.vehicle.image}
                    alt={booking.vehicle.name}
                  />
                ) : (
                  <CarFront size={42} />
                )}
              </div>

              <div className="booking-card-content">
                <div className="booking-card-heading">
                  <div>
                    <span className="booking-reference">
                      {booking.bookingId}
                    </span>

                    <h3>
                      {booking.vehicle?.name ||
                        booking.vehicleName ||
                        "Reserved Vehicle"}
                    </h3>
                  </div>

                  <span
                    className={`booking-status ${getStatusClass(
                      booking.bookingStatus
                    )}`}
                  >
                    {booking.bookingStatus}
                  </span>
                </div>

                <div className="booking-card-info">
                  <div>
                    <CalendarDays size={16} />
                    <span>
                      {formatDate(booking.pickupDate)}
                    </span>
                  </div>

                  <div>
                    <Clock3 size={16} />
                    <span>
                      {booking.rentalDays || 0} Days
                    </span>
                  </div>

                  <div>
                    <Wallet size={16} />
                    <span>{formatPrice(booking.totalAmount)}</span>
                  </div>
                </div>

                <div className="booking-card-bottom">
                  <div className="booking-pickup-info">
                    <MapPin size={16} />

                    <span>
                      {booking.homeDelivery
                        ? "Home Delivery"
                        : booking.pickupLocation ||
                        "DriveEase Main Office"}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="booking-details-button"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedBooking && (
        <div
          className="booking-modal-overlay"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="booking-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
          >
            <div className="booking-modal-heading">
              <div>
                <p className="overview-eyebrow">BOOKING DETAILS</p>
                <h3 id="booking-modal-title">
                  {selectedBooking.bookingId}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close booking details"
                onClick={() => setSelectedBooking(null)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="booking-modal-body">
              <div className="booking-progress">
                <h4>Booking Progress</h4>

                {(() => {
                  const { stages, currentStep } = getBookingProgress(
                    selectedBooking.bookingStatus
                  );

                  return (
                    <div className="booking-progress-steps">
                      {stages.map((stage, index) => (
                        <div
                          className={`booking-progress-step ${index <= currentStep ? "completed" : ""
                            }`}
                          key={stage}
                        >
                          <div className="booking-progress-marker">
                            {index < currentStep ? "✓" : index + 1}
                          </div>

                          <span>{stage}</span>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
              <div className="booking-vehicle-overview">
                <div className="booking-vehicle-image">
                  {selectedBooking.vehicle?.image ? (
                    <img
                      src={selectedBooking.vehicle.image}
                      alt={selectedBooking.vehicle.name}
                    />
                  ) : (
                    <CarFront size={42} />
                  )}
                </div>

                <div className="booking-vehicle-info">
                  <h4>
                    {selectedBooking.vehicle?.name ||
                      selectedBooking.vehicleName ||
                      "Reserved Vehicle"}
                  </h4>

                  <p>
                    {selectedBooking.vehicle?.brand || "DriveEase"} ·{" "}
                    {selectedBooking.vehicle?.category || "Vehicle"}
                  </p>

                  <p>
                    Colour: {selectedBooking.color || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="booking-specifications">
                <div>
                  <span>Transmission</span>
                  <strong>
                    {selectedBooking.vehicle?.transmission || "N/A"}
                  </strong>
                </div>

                <div>
                  <span>Seats</span>
                  <strong>
                    {selectedBooking.vehicle?.seats
                      ? `${selectedBooking.vehicle.seats} Seats`
                      : "N/A"}
                  </strong>
                </div>

                <div>
                  <span>Fuel Type</span>
                  <strong>
                    {selectedBooking.vehicle?.fuel || "N/A"}
                  </strong>
                </div>

                <div>
                  <span>Category</span>
                  <strong>
                    {selectedBooking.vehicle?.category || "N/A"}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-row">
                <span>Pickup Date</span>
                <strong>{formatDate(selectedBooking.pickupDate)}</strong>
              </div>

              <div className="booking-detail-row">
                <span>Return Date</span>
                <strong>{formatDate(selectedBooking.returnDate)}</strong>
              </div>

              <div className="booking-detail-row">
                <span>Rental Duration</span>
                <strong>{selectedBooking.rentalDays} Days</strong>
              </div>

              <div className="booking-detail-row">
                <span>Payment Method</span>
                <strong>{selectedBooking.paymentMethod || "N/A"}</strong>
              </div>

              <div className="booking-detail-row">
                <span>Payment Status</span>
                <strong>{selectedBooking.paymentStatus || "Pending"}</strong>
              </div>

              <div className="booking-detail-row">
                <span>Base Rental Cost</span>
                <strong>{formatPrice(selectedBooking.baseRentalCost)}</strong>
              </div>

              {selectedBooking.homeDelivery && (
                <>
                  <div className="booking-detail-row">
                    <span>Delivery Address</span>
                    <strong>
                      {selectedBooking.deliveryAddress || "Not provided"}
                    </strong>
                  </div>

                  <div className="booking-detail-row">
                    <span>Delivery Charge</span>
                    <strong>
                      {formatPrice(selectedBooking.deliveryCharge)}
                    </strong>
                  </div>
                </>
              )}

              {selectedBooking.fuelService && (
                <div className="booking-detail-row">
                  <span>Fuel Service</span>
                  <strong>
                    {formatPrice(selectedBooking.fuelCharge)}
                  </strong>
                </div>
              )}

              <div className="booking-detail-total">
                <span>Total Amount</span>
                <strong>{formatPrice(selectedBooking.totalAmount)}</strong>
              </div>
              <div className="booking-actions">
                <button
                  type="button"
                  className="booking-print-button"
                  onClick={() => window.print()}
                >
                  <Printer size={17} />
                  Print Receipt
                </button>

                <button
                  type="button"
                  className="booking-support-button"
                  onClick={() => {
                    if (SUPPORT_EMAIL) {
                      window.location.href =
                        `mailto:${SUPPORT_EMAIL}?subject=Booking Support - ${selectedBooking.bookingId}`;
                    } else {
                      alert("Please contact the DriveEase team for assistance.");
                    }
                  }}
                >
                  <Headphones size={17} />
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerBookings;
