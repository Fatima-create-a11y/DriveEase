import { useEffect, useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  Download,
  CarFront,
  DollarSign,
  Clock3,
  Eye,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";
import { getAllBookings, saveBookings } from "../../services/bookingService";

import "./BookingManagement.css";

function BookingManagement() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    setBookings(getAllBookings());
  }, []);

  // Update booking status and save it in localStorage
  const updateStatus = (bookingId, newStatus) => {
    const updatedBookings = bookings.map((booking) =>
      booking.bookingId === bookingId
        ? { ...booking, bookingStatus: newStatus }
        : booking,
    );

    setBookings(updatedBookings);
    saveBookings(updatedBookings);
  };

  // Summary calculations
  const totalBookings = bookings.length;

  const activeBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Active",
  ).length;

  const totalRevenue = bookings.reduce((total, booking) => {
    const payment = String(booking.paymentStatus || "").toLowerCase();

    if (payment.includes("paid")) {
      return total + Number(booking.totalAmount || 0);
    }

    return total;
  }, 0);

  const pendingPayments = bookings.filter((booking) => {
    const payment = String(booking.paymentStatus || "").toLowerCase();

    return payment.includes("pending") || payment.includes("unpaid");
  }).length;

  // Search and status filtering
  const filteredBookings = bookings.filter((booking) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      booking.bookingId?.toLowerCase().includes(searchValue) ||
      booking.customerName?.toLowerCase().includes(searchValue) ||
      booking.vehicleName?.toLowerCase().includes(searchValue);

    const matchesFilter = filter === "All" || booking.bookingStatus === filter;

    return matchesSearch && matchesFilter;
  });

  // Rental timeline dates
  const timelineDates = useMemo(() => {
    const validDates = bookings
      .map((booking) => new Date(booking.pickupDate + "T00:00:00"))
      .filter((date) => !Number.isNaN(date.getTime()));

    const startDate = validDates.length
      ? new Date(Math.min(...validDates.map((date) => date.getTime())))
      : new Date();

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(startDate);
      date.setDate(date.getDate() + index);
      return date;
    });
  }, [bookings]);

  const getTimelinePosition = (booking) => {
    const pickup = new Date(booking.pickupDate + "T00:00:00");
    const returnDate = new Date(booking.returnDate + "T00:00:00");
    const timelineStart = timelineDates[0];

    if (Number.isNaN(pickup.getTime()) || Number.isNaN(returnDate.getTime())) {
      return null;
    }

    const millisecondsPerDay = 24 * 60 * 60 * 1000;

    const startIndex = Math.floor(
      (pickup - timelineStart) / millisecondsPerDay,
    );

    const endIndex = Math.ceil(
      (returnDate - timelineStart) / millisecondsPerDay,
    );

    const visibleStart = Math.max(0, startIndex);
    const visibleEnd = Math.min(7, Math.max(visibleStart + 1, endIndex));

    if (visibleStart >= 7 || endIndex <= 0) {
      return null;
    }

    return {
      gridColumn: `${visibleStart + 2} / ${visibleEnd + 2}`,
    };
  };

  // Format date for display
  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date + "T00:00:00");

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  // Export actual booking records to CSV
  const exportBookings = () => {
    const headings = [
      "Booking ID",
      "Customer",
      "Email",
      "Vehicle",
      "Pickup Date",
      "Return Date",
      "Amount",
      "Payment Status",
      "Booking Status",
    ];

    const rows = filteredBookings.map((booking) => [
      booking.bookingId,
      booking.customerName,
      booking.customerEmail,
      booking.vehicleName,
      booking.pickupDate,
      booking.returnDate,
      booking.totalAmount,
      booking.paymentStatus,
      booking.bookingStatus,
    ]);

    const csvContent = [headings, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "DriveEase-Bookings.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const filterOptions = ["All", "Active", "Reserved", "Completed", "Cancelled"];

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="booking-management">
          {/* Page heading */}
          <div className="booking-page-heading">
            <div>
              <h1>Booking Management</h1>
              <p>Manage and monitor all vehicle bookings.</p>
            </div>

            <button className="booking-export-btn" onClick={exportBookings}>
              <Download size={18} />
              Export Bookings
            </button>
          </div>

          {/* Summary cards */}
          <section className="booking-summary">
            <div className="summary-card summary-total">
              <div className="summary-icon">
                <CalendarDays size={28} />
              </div>

              <div className="summary-content">
                <span>Total Bookings</span>
                <strong>{totalBookings}</strong>
                <small>All rental bookings</small>
              </div>
            </div>

            <div className="summary-card summary-active">
              <div className="summary-icon">
                <CarFront size={28} />
              </div>

              <div className="summary-content">
                <span>Active Rentals</span>
                <strong>{activeBookings}</strong>
                <small>Currently active</small>
              </div>
            </div>

            <div className="summary-card summary-revenue">
              <div className="summary-icon">
                <DollarSign size={28} />
              </div>

              <div className="summary-content">
                <span>Total Revenue</span>
                <strong>PKR {totalRevenue.toLocaleString("en-PK")}</strong>
                <small>Paid bookings only</small>
              </div>
            </div>

            <div className="summary-card summary-pending">
              <div className="summary-icon">
                <Clock3 size={28} />
              </div>

              <div className="summary-content">
                <span>Pending Payments</span>
                <strong>{pendingPayments}</strong>
                <small>Awaiting payment</small>
              </div>
            </div>
          </section>

          {/* Rental Timeline */}
          <section className="rental-timeline-section">
            <div className="section-heading">
              <div>
                <h2>
                  <CalendarDays size={21} />
                  Rental Timeline
                </h2>
                <p>View vehicle rental schedules.</p>
              </div>

              <div className="timeline-legend">
                <span>
                  <i className="legend-active"></i> Active
                </span>
                <span>
                  <i className="legend-completed"></i> Completed
                </span>
                <span>
                  <i className="legend-reserved"></i> Reserved
                </span>
              </div>
            </div>

            <div className="timeline-scroll">
              <div className="timeline-grid">
                <div className="timeline-vehicle-heading">Vehicle</div>

                {timelineDates.map((date, index) => (
                  <div className="timeline-date" key={index}>
                    {date.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                ))}

                {bookings.map((booking) => {
                  const position = getTimelinePosition(booking);

                  if (!position) return null;

                  return (
                    <div
                      className="timeline-booking-row"
                      key={booking.bookingId}
                    >
                      <div className="timeline-vehicle">
                        {booking.vehicleName}
                      </div>

                      <div className="timeline-track">
                        <div
                          className={`timeline-bar ${booking.bookingStatus?.toLowerCase()}`}
                          style={position}
                          title={`${booking.customerName}: ${formatDate(
                            booking.pickupDate,
                          )} - ${formatDate(booking.returnDate)}`}
                        >
                          {booking.customerName}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {bookings.length === 0 && (
                  <div className="timeline-empty">
                    No rental schedules available.
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Booking Records */}
          <section className="booking-records-section">
            <div className="section-heading">
              <div>
                <h2>
                  <CalendarDays size={21} />
                  Booking Records
                </h2>
                <p>View and manage all booking records.</p>
              </div>

              <span className="booking-record-count">
                {filteredBookings.length} Records
              </span>
            </div>

            {/* Search and filters */}
            <div className="booking-tools">
              <div className="booking-search">
                <Search size={19} />

                <input
                  type="text"
                  placeholder="Search booking, customer or vehicle..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="booking-filter-buttons">
                {filterOptions.map((option) => (
                  <button
                    key={option}
                    className={filter === option ? "filter-active" : ""}
                    onClick={() => setFilter(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Records table */}
            <div className="booking-table-wrapper">
              <table className="management-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Vehicle</th>
                    <th>Rental Period</th>
                    <th>Payment</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr key={booking.bookingId}>
                      <td className="booking-id-cell">{booking.bookingId}</td>

                      <td className="booking-customer-cell">
                        <strong>{booking.customerName}</strong>
                        <small>{booking.customerEmail}</small>
                      </td>

                      <td>{booking.vehicleName}</td>

                      <td>
                        <strong>
                          {formatDate(booking.pickupDate)} -{" "}
                          {formatDate(booking.returnDate)}
                        </strong>
                        <small>{booking.rentalDays || "—"} days</small>
                      </td>

                      <td>
                        <span
                          className={`payment-status ${String(
                            booking.paymentStatus || "",
                          )
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {booking.paymentStatus || "Unknown"}
                        </span>
                      </td>

                      <td className="booking-amount">
                        PKR{" "}
                        {Number(booking.totalAmount || 0).toLocaleString(
                          "en-PK",
                        )}
                      </td>

                      <td>
                        <span
                          className={`management-status ${booking.bookingStatus?.toLowerCase()}`}
                        >
                          {booking.bookingStatus}
                        </span>
                      </td>

                      <td>
                        <div className="booking-action-cell">
                          <Eye size={16} />

                          <select
                            aria-label={`Update status for ${booking.bookingId}`}
                            value={booking.bookingStatus}
                            onChange={(e) =>
                              updateStatus(booking.bookingId, e.target.value)
                            }
                          >
                            <option value="Active">Active</option>
                            <option value="Reserved">Reserved</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredBookings.length === 0 && (
                    <tr>
                      <td colSpan="8" className="no-bookings">
                        No bookings found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default BookingManagement;
