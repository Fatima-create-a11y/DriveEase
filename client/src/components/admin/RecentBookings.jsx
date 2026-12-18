
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getAllBookings } from "../../services/bookingService";
import "./RecentBookings.css";

const formatDate = (dateString) => {
  if (!dateString) return "—";

  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (amount) =>
  `PKR ${Number(amount || 0).toLocaleString("en-PK")}`;

function RecentBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const loadBookings = () => {
      const allBookings = getAllBookings();

      const latestBookings = [...allBookings]
        .sort((a, b) => {
          const dateA = new Date(a.createdAt || a.pickupDate || 0);
          const dateB = new Date(b.createdAt || b.pickupDate || 0);
          return dateB - dateA;
        })
        .slice(0, 4);

      setBookings(latestBookings);
    };

    loadBookings();

    window.addEventListener("storage", loadBookings);
    window.addEventListener("driveeaseBookingsUpdated", loadBookings);

    return () => {
      window.removeEventListener("storage", loadBookings);
      window.removeEventListener("driveeaseBookingsUpdated", loadBookings);
    };
  }, []);

  return (
    <section className="recent-bookings-card">
      <div className="recent-bookings-header">
        <div>
          <h3>Recent Bookings</h3>
          <p>Latest rental activity across DriveEase</p>
        </div>

        <Link to="/admin/bookings" className="view-bookings-button">
          View all <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="bookings-table-wrapper">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Pickup Date</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length > 0 ? (
              bookings.map((booking) => {
                const status = booking.bookingStatus || "Reserved";

                return (
                  <tr key={booking.bookingId}>
                    <td className="booking-id">
                      {booking.bookingId}
                    </td>

                    <td>{booking.customerName || "Unknown"}</td>

                    <td>{booking.vehicleName || "Unknown vehicle"}</td>

                    <td>{formatDate(booking.pickupDate)}</td>

                    <td>
                      <span
                        className={`booking-status ${status.toLowerCase()}`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="booking-amount">
                      {formatAmount(booking.totalAmount)}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6">No bookings available yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentBookings;
