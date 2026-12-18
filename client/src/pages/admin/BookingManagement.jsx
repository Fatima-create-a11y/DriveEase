import { useEffect, useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  Download,
  CarFront,
  DollarSign,
  Clock3,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";
import { getAllBookings, saveBookings } from "../../services/bookingService";
import {
  releaseVehicleColor,
  reserveVehicleColor,
} from "../../services/vehicleInventoryService";

import "./BookingManagement.css";

function BookingManagement() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [timelineOffset, setTimelineOffset] = useState(0);

  useEffect(() => {
    setBookings(getAllBookings());
  }, []);

  const updateStatus = (bookingId, newStatus) => {
    const updatedBookings = bookings.map((booking) =>
      booking.bookingId === bookingId
        ? { ...booking, bookingStatus: newStatus }
        : booking
    );

    const selectedBooking = updatedBookings.find(
      (booking) => booking.bookingId === bookingId
    );

    if (selectedBooking) {
      const status = String(newStatus).toLowerCase();

      const blockingStatuses = [
        "pending",
        "reserved",
        "confirmed",
        "active",
      ];

      if (status === "completed" || status === "cancelled") {
        // Check whether another active booking uses this same vehicle colour.
        const anotherActiveBooking = updatedBookings.some((booking) => {
          if (booking.bookingId === bookingId) {
            return false;
          }

          const sameVehicle =
            String(booking.vehicleId) ===
            String(selectedBooking.vehicleId);

          const sameColor =
            String(booking.color || "").trim().toLowerCase() ===
            String(selectedBooking.color || "").trim().toLowerCase();

          const otherStatus = String(
            booking.bookingStatus || ""
          ).toLowerCase();

          return (
            sameVehicle &&
            sameColor &&
            blockingStatuses.includes(otherStatus)
          );
        });

        // Release the colour only when no other active booking needs it.
        if (!anotherActiveBooking) {
          releaseVehicleColor(
            selectedBooking.vehicleId,
            selectedBooking.color
          );
        }
      } else if (blockingStatuses.includes(status)) {
        // If an admin reopens a booking, reserve its colour again.
        reserveVehicleColor(
          selectedBooking.vehicleId,
          selectedBooking.color
        );
      }
    }

    setBookings(updatedBookings);
    saveBookings(updatedBookings);
  };

  const totalBookings = bookings.length;

  const activeBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Active"
  ).length;

  const totalRevenue = bookings.reduce((total, booking) => {
    const payment = String(booking.paymentStatus || "").toLowerCase();

    return payment.includes("paid")
      ? total + Number(booking.totalAmount || 0)
      : total;
  }, 0);

  const pendingPayments = bookings.filter((booking) => {
    const payment = String(booking.paymentStatus || "").toLowerCase();
    return payment.includes("pending") || payment.includes("unpaid");
  }).length;

  const filteredBookings = bookings.filter((booking) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      booking.bookingId?.toLowerCase().includes(searchValue) ||
      booking.customerName?.toLowerCase().includes(searchValue) ||
      booking.vehicleName?.toLowerCase().includes(searchValue);

    const matchesFilter =
      filter === "All" || booking.bookingStatus === filter;

    return matchesSearch && matchesFilter;
  });

  // Build a seven-day timeline covering every booking.
  const timelineDates = useMemo(() => {
    const validDates = bookings.flatMap((booking) =>
      [booking.pickupDate, booking.returnDate]
        .filter(Boolean)
        .map((value) => new Date(value + "T00:00:00"))
        .filter((date) => !Number.isNaN(date.getTime()))
    );

    if (!validDates.length) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() + index);
        return date;
      });
    }

    const earliest = new Date(
      Math.min(...validDates.map((date) => date.getTime()))
    );

    earliest.setDate(earliest.getDate() + timelineOffset * 7);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(earliest);
      date.setDate(earliest.getDate() + index);
      return date;
    });
  }, [bookings, timelineOffset]);

  const getTimelinePosition = (booking) => {
    if (!booking.pickupDate || !booking.returnDate) return null;

    const pickup = new Date(booking.pickupDate + "T00:00:00");
    const returnDate = new Date(booking.returnDate + "T00:00:00");
    const timelineStart = timelineDates[0];

    if (
      Number.isNaN(pickup.getTime()) ||
      Number.isNaN(returnDate.getTime()) ||
      returnDate < pickup
    ) {
      return null;
    }

    const day = 24 * 60 * 60 * 1000;

    const startIndex = Math.floor(
      (pickup.getTime() - timelineStart.getTime()) / day
    );

    // Add one day so the return date is included.
    const endIndex = Math.floor(
      (returnDate.getTime() - timelineStart.getTime()) / day
    ) + 1;

    const visibleStart = Math.max(0, startIndex);
    const visibleEnd = Math.min(7, endIndex);

    if (visibleStart >= visibleEnd) return null;

    return {
      gridColumn: `${visibleStart + 2} / ${visibleEnd + 2}`,
    };
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsed = new Date(date + "T00:00:00");

    if (Number.isNaN(parsed.getTime())) return date;

    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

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
          .join(",")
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

  const filterOptions = [
    "All",
    "Active",
    "Reserved",
    "Completed",
    "Cancelled",
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="booking-management">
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

          <section className="booking-summary">
            <div className="summary-card summary-total">
              <div className="summary-icon"><CalendarDays size={28} /></div>
              <div className="summary-content">
                <span>Total Bookings</span>
                <strong>{totalBookings}</strong>
                <small>All rental bookings</small>
              </div>
            </div>

            <div className="summary-card summary-active">
              <div className="summary-icon"><CarFront size={28} /></div>
              <div className="summary-content">
                <span>Active Rentals</span>
                <strong>{activeBookings}</strong>
                <small>Currently active</small>
              </div>
            </div>

            <div className="summary-card summary-revenue">
              <div className="summary-icon"><DollarSign size={28} /></div>
              <div className="summary-content">
                <span>Total Revenue</span>
                <strong>PKR {totalRevenue.toLocaleString("en-PK")}</strong>
                <small>Paid bookings only</small>
              </div>
            </div>

            <div className="summary-card summary-pending">
              <div className="summary-icon"><Clock3 size={28} /></div>
              <div className="summary-content">
                <span>Pending Payments</span>
                <strong>{pendingPayments}</strong>
                <small>Awaiting payment</small>
              </div>
            </div>
          </section>

          <section className="rental-timeline-section">
            <div className="section-heading">
              <div>
                <h2><CalendarDays size={21} /> Rental Timeline</h2>
                <p>View every customer's vehicle rental schedule.</p>
              </div>

              <div className="timeline-legend">
                <span><i className="legend-active"></i> Active</span>
                <span><i className="legend-completed"></i> Completed</span>
                <span><i className="legend-reserved"></i> Reserved</span>
              </div>
            </div>

            <div className="timeline-navigation">
              <button
                type="button"
                onClick={() => setTimelineOffset((value) => value - 1)}
              >
                <ChevronLeft size={17} />
                Previous 7 days
              </button>

              <strong>
                {formatDate(timelineDates[0].toISOString().slice(0, 10))}
                {" — "}
                {formatDate(timelineDates[6].toISOString().slice(0, 10))}
              </strong>

              <button
                type="button"
                onClick={() => setTimelineOffset((value) => value + 1)}
              >
                Next 7 days
                <ChevronRight size={17} />
              </button>

              <button
                type="button"
                className="timeline-today-button"
                onClick={() => setTimelineOffset(0)}
              >
                First week
              </button>
            </div>

            <div className="timeline-scroll">
              <div className="timeline-grid">
                <div className="timeline-vehicle-heading">Vehicle / Customer</div>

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
                        <strong>{booking.vehicleName || "Vehicle"}</strong>
                        <small>{booking.customerName || "Customer"}</small>
                      </div>

                      <div className="timeline-track">
                        <div
                          className={`timeline-bar ${String(
                            booking.bookingStatus || ""
                          ).toLowerCase()}`}
                          style={position}
                          title={`${booking.customerName} — ${booking.vehicleName}: ${formatDate(booking.pickupDate)} to ${formatDate(booking.returnDate)}`}
                        >
                          {booking.customerName || booking.bookingId}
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

          <section className="booking-records-section">
            <div className="section-heading">
              <div>
                <h2><CalendarDays size={21} /> Booking Records</h2>
                <p>View and manage all booking records.</p>
              </div>

              <span className="booking-record-count">
                {filteredBookings.length} Records
              </span>
            </div>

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
                          {formatDate(booking.pickupDate)} - {formatDate(booking.returnDate)}
                        </strong>
                        <small>{booking.rentalDays || "—"} days</small>
                      </td>

                      <td>
                        <span
                          className={`payment-status ${String(
                            booking.paymentStatus || ""
                          ).toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          {booking.paymentStatus || "Unknown"}
                        </span>
                      </td>

                      <td className="booking-amount">
                        PKR {Number(booking.totalAmount || 0).toLocaleString("en-PK")}
                      </td>

                      <td>
                        <span
                          className={`management-status ${String(
                            booking.bookingStatus || ""
                          ).toLowerCase()}`}
                        >
                          {booking.bookingStatus}
                        </span>
                      </td>

                      <td>
                        <div className="booking-action-cell">
                          <Eye size={16} />
                          <select
                            aria-label={`Update status for ${booking.bookingId}`}
                            value={booking.bookingStatus || ""}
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