
import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  Wallet,
  History,
  CarFront,
  Eye,
  X,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import "./CustomerRentalHistory.css";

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

function CustomerRentalHistory({ bookings, onExploreCars }) {
  const [selectedBooking, setSelectedBooking] = useState(null);

  const pastBookings = bookings.filter((booking) =>
    ["Completed", "Cancelled"].includes(booking.bookingStatus)
  );

  return (
    <div className="customer-rental-history">
      <div className="history-heading">
        <div>
          <p className="overview-eyebrow">YOUR JOURNEY RECORD</p>
          <h2>Rental History</h2>
          <p>Look back at your previous DriveEase journeys.</p>
        </div>

        <span className="history-count">
          {pastBookings.length} Records
        </span>
      </div>

      {pastBookings.length === 0 ? (
        <div className="history-empty-state">
          <History size={44} />
          <h3>No Rental History Yet</h3>
          <p>
            Your completed and cancelled rentals will appear here.
            Start your first journey with DriveEase.
          </p>

          <button type="button" onClick={onExploreCars}>
            Explore Cars
          </button>
        </div>
      ) : (
        <div className="history-list">
          {pastBookings.map((booking) => (
            <article className="history-card" key={booking.bookingId}>
              <div className="history-card-image">
                {booking.vehicle?.image ? (
                  <img
                    src={booking.vehicle.image}
                    alt={booking.vehicle.name}
                  />
                ) : (
                  <CarFront size={42} />
                )}
              </div>

              <div className="history-card-content">
                <div className="history-card-top">
                  <div>
                    <span className="history-reference">
                      {booking.bookingId}
                    </span>

                    <h3>
                      {booking.vehicle?.name ||
                        booking.vehicleName ||
                        "Rental Vehicle"}
                    </h3>
                  </div>

                  <span
                    className={`history-status ${
                      booking.bookingStatus === "Completed"
                        ? "history-status-completed"
                        : "history-status-cancelled"
                    }`}
                  >
                    {booking.bookingStatus === "Completed" ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <XCircle size={14} />
                    )}
                    {booking.bookingStatus}
                  </span>
                </div>

                <div className="history-card-info">
                  <div>
                    <CalendarDays size={16} />
                    <span>{formatDate(booking.pickupDate)}</span>
                  </div>

                  <div>
                    <Clock3 size={16} />
                    <span>{booking.rentalDays || 0} Days</span>
                  </div>

                  <div>
                    <Wallet size={16} />
                    <span>{formatPrice(booking.totalAmount)}</span>
                  </div>
                </div>

                <div className="history-card-bottom">
                  <span>
                    Payment: {booking.paymentMethod || "N/A"}
                  </span>

                  <button
                    type="button"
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
          className="history-modal-overlay"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="history-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-modal-title"
          >
            <div className="history-modal-heading">
              <div>
                <p className="overview-eyebrow">RENTAL RECORD</p>
                <h3 id="history-modal-title">
                  {selectedBooking.bookingId}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close rental details"
                onClick={() => setSelectedBooking(null)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="history-modal-body">
              <h4>
                {selectedBooking.vehicle?.name ||
                  selectedBooking.vehicleName}
              </h4>

              <p>
                Vehicle Colour: {selectedBooking.color || "Not specified"}
              </p>

              <div className="history-detail-row">
                <span>Pickup Date</span>
                <strong>{formatDate(selectedBooking.pickupDate)}</strong>
              </div>

              <div className="history-detail-row">
                <span>Return Date</span>
                <strong>{formatDate(selectedBooking.returnDate)}</strong>
              </div>

              <div className="history-detail-row">
                <span>Rental Duration</span>
                <strong>{selectedBooking.rentalDays || 0} Days</strong>
              </div>

              <div className="history-detail-row">
                <span>Payment Method</span>
                <strong>{selectedBooking.paymentMethod || "N/A"}</strong>
              </div>

              <div className="history-detail-row">
                <span>Payment Status</span>
                <strong>{selectedBooking.paymentStatus || "N/A"}</strong>
              </div>

              <div className="history-detail-row">
                <span>Rental Cost</span>
                <strong>
                  {formatPrice(selectedBooking.baseRentalCost)}
                </strong>
              </div>

              {selectedBooking.homeDelivery && (
                <div className="history-detail-row">
                  <span>Delivery Charge</span>
                  <strong>
                    {formatPrice(selectedBooking.deliveryCharge)}
                  </strong>
                </div>
              )}

              {selectedBooking.returnCondition && (
                <div className="history-detail-row">
                  <span>Return Condition</span>
                  <strong>{selectedBooking.returnCondition}</strong>
                </div>
              )}

              {Number(selectedBooking.damageCharges) > 0 && (
                <div className="history-detail-row">
                  <span>Damage Charges</span>
                  <strong>
                    {formatPrice(selectedBooking.damageCharges)}
                  </strong>
                </div>
              )}

              <div className="history-detail-total">
                <span>Total Amount</span>
                <strong>
                  {formatPrice(selectedBooking.totalAmount)}
                </strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerRentalHistory;
