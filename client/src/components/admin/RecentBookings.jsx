
import { ArrowUpRight } from 'lucide-react';
import './RecentBookings.css';

const bookings = [
  {
    id: 'BK-001',
    customer: 'Ali Ahmed',
    vehicle: 'Mercedes-Benz C-Class',
    date: '06 Dec 2026',
    status: 'Active',
    amount: 'PKR 75,000',
  },
  {
    id: 'BK-002',
    customer: 'Sara Khan',
    vehicle: 'Range Rover Sport',
    date: '05 Dec 2026',
    status: 'Reserved',
    amount: 'PKR 150,000',
  },
  {
    id: 'BK-003',
    customer: 'Hamza Malik',
    vehicle: 'BMW 5 Series',
    date: '04 Dec 2026',
    status: 'Active',
    amount: 'PKR 105,000',
  },
  {
    id: 'BK-004',
    customer: 'Ayesha Noor',
    vehicle: 'Toyota Corolla',
    date: '02 Dec 2026',
    status: 'Completed',
    amount: 'PKR 36,000',
  },
];

function RecentBookings() {
  return (
    <section className="recent-bookings-card">
      <div className="recent-bookings-header">
        <div>
          <h3>Recent Bookings</h3>
          <p>Latest rental activity across DriveEase</p>
        </div>

        <button type="button" className="view-bookings-button">
          View all <ArrowUpRight size={15} />
        </button>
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
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="booking-id">{booking.id}</td>
                <td>{booking.customer}</td>
                <td>{booking.vehicle}</td>
                <td>{booking.date}</td>
                <td>
                  <span
                    className={`booking-status ${booking.status.toLowerCase()}`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="booking-amount">{booking.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentBookings;
