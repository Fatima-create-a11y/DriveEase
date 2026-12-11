
import {
  CalendarDays,
  Clock3,
  MapPin,
  ArrowRight,
  CarFront,
  Wallet,
  CheckCircle2,
} from "lucide-react";

import "./CustomerOverview.css";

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

function CustomerOverview({
  customerName,
  totalTrips,
  totalRentalDays,
  activeBookings,
  upcomingTrip,
  onViewBookings,
}) {
  const stats = [
    {
      label: "Total Trips",
      value: totalTrips,
      icon: CarFront,
      description: "All your bookings",
    },
    {
      label: "Rental Days",
      value: totalRentalDays,
      icon: CalendarDays,
      description: "Total days rented",
    },
    {
      label: "Active Bookings",
      value: activeBookings.length,
      icon: Clock3,
      description: "Current reservations",
    },
  ];

  return (
    <div className="customer-overview">
      <div className="overview-welcome">
        <div>
          <p className="overview-eyebrow">WELCOME BACK</p>
          <h2>Hello, {customerName}!</h2>
          <p className="overview-subtitle">
            Your next extraordinary journey starts with DriveEase.
          </p>
        </div>
      </div>

      <div className="overview-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="overview-stat-card" key={stat.label}>
              <div className="overview-stat-top">
                <span>{stat.label}</span>
                <div className="overview-stat-icon">
                  <Icon size={21} />
                </div>
              </div>

              <h3>{stat.value}</h3>
              <p>{stat.description}</p>
            </div>
          );
        })}
      </div>

      <div className="overview-section-heading">
        <div>
          <p className="overview-eyebrow">YOUR JOURNEY</p>
          <h3>Upcoming Trip</h3>
        </div>

        <button
          type="button"
          className="overview-text-button"
          onClick={onViewBookings}
        >
          View All Bookings <ArrowRight size={16} />
        </button>
      </div>

      {upcomingTrip ? (
        <article className="upcoming-trip-card">
          <div className="upcoming-trip-image">
            {upcomingTrip.vehicle?.image ? (
              <img
                src={upcomingTrip.vehicle.image}
                alt={upcomingTrip.vehicle.name}
              />
            ) : (
              <div className="upcoming-image-fallback">
                <CarFront size={55} />
              </div>
            )}

            <span className="upcoming-image-label">
              YOUR NEXT RIDE
            </span>
          </div>

          <div className="upcoming-trip-details">
            <div className="upcoming-trip-top">
              <div>
                <p className="overview-eyebrow">
                  {upcomingTrip.vehicle?.brand || "DRIVEEASE"}
                </p>

                <h3>
                  {upcomingTrip.vehicle?.name ||
                    upcomingTrip.vehicleName ||
                    "Your Reserved Vehicle"}
                </h3>

                <p className="upcoming-booking-id">
                  Booking ID: {upcomingTrip.bookingId}
                </p>
              </div>

              <span className="upcoming-status">
                {upcomingTrip.bookingStatus}
              </span>
            </div>

            <div className="upcoming-trip-info">
              <div className="upcoming-info-item">
                <CalendarDays size={18} />
                <div>
                  <span>Pickup Date</span>
                  <strong>{formatDate(upcomingTrip.pickupDate)}</strong>
                </div>
              </div>

              <div className="upcoming-info-item">
                <CalendarDays size={18} />
                <div>
                  <span>Return Date</span>
                  <strong>{formatDate(upcomingTrip.returnDate)}</strong>
                </div>
              </div>

              <div className="upcoming-info-item">
                <Clock3 size={18} />
                <div>
                  <span>Duration</span>
                  <strong>
                    {upcomingTrip.rentalDays || 0} Days
                  </strong>
                </div>
              </div>

              <div className="upcoming-info-item">
                <Wallet size={18} />
                <div>
                  <span>Total Amount</span>
                  <strong>
                    {formatPrice(upcomingTrip.totalAmount)}
                  </strong>
                </div>
              </div>
            </div>

            <div className="upcoming-pickup">
              <MapPin size={19} />

              <div>
                <span>
                  {upcomingTrip.homeDelivery
                    ? "Home Delivery Address"
                    : "Pickup Location"}
                </span>

                <strong>
                  {upcomingTrip.homeDelivery
                    ? upcomingTrip.deliveryAddress || "Address not provided"
                    : upcomingTrip.pickupLocation || "DriveEase Main Office"}
                </strong>
              </div>

              {upcomingTrip.homeDelivery && (
                <span className="delivery-tag">Home Delivery</span>
              )}
            </div>

            <div className="upcoming-trip-footer">
              <div className="upcoming-payment">
                <CheckCircle2 size={17} />
                <span>
                  Payment: {upcomingTrip.paymentStatus || "Pending"}
                </span>
              </div>

              <button
                type="button"
                className="upcoming-view-button"
                onClick={onViewBookings}
              >
                View Booking <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </article>
      ) : (
        <div className="overview-empty-state">
          <div className="overview-empty-icon">
            <CarFront size={34} />
          </div>

          <h3>No Upcoming Trips</h3>

          <p>
            You don't have any active bookings yet.
            Explore our collection and plan your next journey.
          </p>

          <button
            type="button"
            className="upcoming-view-button"
            onClick={onViewBookings}
          >
            Explore Your Bookings <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default CustomerOverview;
