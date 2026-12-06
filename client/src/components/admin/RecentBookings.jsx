import React from "react";
import "./RecentBookings.css";

const bookings = [
  {
    id: "#BK001",
    customer: "Ali Ahmed",
    vehicle: "Toyota Corolla",
    date: "05 Dec 2026",
    amount: "$120",
    status: "Completed",
  },
  {
    id: "#BK002",
    customer: "Sara Khan",
    vehicle: "Honda Civic",
    date: "04 Dec 2026",
    amount: "$150",
    status: "Pending",
  },
  {
    id: "#BK003",
    customer: "Usman Malik",
    vehicle: "Suzuki Swift",
    date: "03 Dec 2026",
    amount: "$90",
    status: "Active",
  },
  {
    id: "#BK004",
    customer: "Ayesha Noor",
    vehicle: "Kia Sportage",
    date: "02 Dec 2026",
    amount: "$200",
    status: "Completed",
  },
];

function RecentBookings() {
  return (
    <div className="recent-bookings">
      <div className="bookings-heading">
        <div>
          <h2>Recent Bookings</h2>
          <p>Latest rental transactions</p>
        </div>

        <button type="button" aria-label="View all bookings">
          View All
        </button>
      </div>

      <div className="bookings-table-wrapper">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.customer}</td>
                <td>{booking.vehicle}</td>
                <td>{booking.date}</td>
                <td>{booking.amount}</td>
                <td>
                  <span
                    className={`booking-status ${booking.status.toLowerCase()}`}
                  >
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="sample-data-note">
        Note: This is sample booking data for dashboard demonstration.
      </p>
    </div>
  );
}

export default RecentBookings;
