
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Search,
  UserRound,
  LogOut,
  CarFront,
  CalendarDays,
  X,
} from "lucide-react";

import { getAllBookings } from "../../services/bookingService";
import { vehicles } from "../../data/vehicles";
import useAuth from "../../hooks/useAuth";

import CustomerSidebar from "../../components/customer/CustomerSidebar";

import "./CustomerDashboard.css";
import "./CustomerOverview.css";
import "./CustomerBookings.css";
import "./CustomerRentalHistory.css";
import "./CustomerReviews.css";
import "./CustomerProfile.css";
import "./CustomerExploreCars.css";

import CustomerOverview from "./CustomerOverview";
import CustomerBookings from "./CustomerBookings";
import CustomerRentalHistory from "./CustomerRentalHistory";
import CustomerReviews from "./CustomerReviews";
import CustomerProfile from "./CustomerProfile";

import VehicleCatalogue from "../vehicles/VehicleCatalogue";
import VehicleDetails from "../vehicles/VehicleDetails";

import "../vehicles/VehicleCatalogue.css";
import "../vehicles/VehicleDetails.css";

function CustomerDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [activeSection, setActiveSection] = useState("overview");
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [bookingRefresh, setBookingRefresh] = useState(0);

  const customerName = user?.name || "Customer";
  const customerEmail = user?.email?.trim().toLowerCase() || "";

  // Refresh customer bookings when a booking or payment changes.
  useEffect(() => {
    const refreshBookings = () => {
      setBookingRefresh((previous) => previous + 1);
    };

    window.addEventListener("driveeaseBookingsUpdated", refreshBookings);
    window.addEventListener("storage", refreshBookings);

    return () => {
      window.removeEventListener(
        "driveeaseBookingsUpdated",
        refreshBookings
      );
      window.removeEventListener("storage", refreshBookings);
    };
  }, []);

  // Only show bookings belonging to the logged-in customer.
  const customerBookings = useMemo(() => {
    if (!customerEmail) return [];

    return getAllBookings().filter(
      (booking) =>
        booking.customerEmail?.trim().toLowerCase() === customerEmail
    );
  }, [customerEmail, bookingRefresh]);

  const bookingsWithVehicles = customerBookings.map((booking) => {
    const vehicle = vehicles.find(
      (item) => item.id === Number(booking.vehicleId)
    );

    return {
      ...booking,
      vehicle,
    };
  });

  const totalTrips = customerBookings.length;

  const totalRentalDays = customerBookings.reduce(
    (total, booking) => total + Number(booking.rentalDays || 0),
    0
  );

  const activeBookings = customerBookings.filter((booking) =>
    ["Pending", "Reserved", "Confirmed", "Active"].includes(
      booking.bookingStatus
    )
  );

  const upcomingTrip = [...activeBookings].sort(
    (a, b) => new Date(a.pickupDate) - new Date(b.pickupDate)
  )[0];

  const upcomingTripWithVehicle = bookingsWithVehicles.find(
    (booking) => booking.bookingId === upcomingTrip?.bookingId
  );

  // Latest booking and payment information for this customer.
  const notifications = [...customerBookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.pickupDate || 0) -
        new Date(a.createdAt || a.pickupDate || 0)
    )
    .slice(0, 8);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleSearch = (event) => {
    event.preventDefault();

    setSelectedVehicleId(null);
    setActiveSection("explore");
    setNotificationsOpen(false);
    setProfileOpen(false);
    setSearchOpen(false);
  };

  const openProfile = () => {
    setActiveSection("profile");
    setSelectedVehicleId(null);
    setProfileOpen(false);
    setNotificationsOpen(false);
  };

  const sectionTitles = {
    overview: "Dashboard Overview",
    explore: selectedVehicleId ? "Vehicle Details" : "Explore Cars",
    bookings: "My Bookings",
    history: "Rental History",
    reviews: "My Reviews",
    profile: "My Profile",
  };

  return (
    <div className="customer-dashboard">
      <CustomerSidebar
        activeSection={activeSection}
        onNavigate={(section) => {
          setActiveSection(section);
          setSearchTerm("");

          if (section !== "explore") {
            setSelectedVehicleId(null);
          }

          setNotificationsOpen(false);
          setProfileOpen(false);
        }}
        onLogout={handleLogout}
      />

      <main className="customer-dashboard-main">
        <header className="customer-dashboard-header">
          <div>
            <p className="customer-header-eyebrow">
              DRIVE EASE / CUSTOMER PORTAL
            </p>

            <h1>{sectionTitles[activeSection]}</h1>
          </div>

          <div className="customer-header-actions">
            {searchOpen && (
              <form
                className="customer-header-search"
                onSubmit={handleSearch}
              >
                <input
                  type="search"
                  placeholder="Search cars or brands..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  autoFocus
                />

                <button type="submit" aria-label="Submit search">
                  <Search size={17} />
                </button>

                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchTerm("");
                  }}
                >
                  <X size={17} />
                </button>
              </form>
            )}

            <button
              type="button"
              className="customer-header-icon"
              aria-label="Search cars"
              title="Search cars"
              onClick={() => {
                setSearchOpen((previous) => !previous);
                setNotificationsOpen(false);
                setProfileOpen(false);
              }}
            >
              <Search size={19} />
            </button>

            <div className="customer-header-menu-wrapper">
              <button
                type="button"
                className="customer-header-icon"
                aria-label="Notifications"
                title="Notifications"
                onClick={() => {
                  setNotificationsOpen((previous) => !previous);
                  setProfileOpen(false);
                  setSearchOpen(false);
                }}
              >
                <Bell size={19} />

                {notifications.length > 0 && (
                  <span className="notification-dot" />
                )}
              </button>

              {notificationsOpen && (
                <div className="customer-header-dropdown customer-notifications-dropdown">
                  <div className="customer-dropdown-heading">
                    <div>
                      <strong>My Notifications</strong>
                      <small>
                        {notifications.length} recent booking
                        {notifications.length === 1 ? "" : "s"}
                      </small>
                    </div>

                    <button
                      type="button"
                      aria-label="Close notifications"
                      onClick={() => setNotificationsOpen(false)}
                    >
                      <X size={17} />
                    </button>
                  </div>

                  {notifications.length > 0 ? (
                    notifications.map((booking) => (
                      <div
                        className="customer-notification-item"
                        key={booking.bookingId}
                      >
                        <span className="customer-notification-icon">
                          <CarFront size={18} />
                        </span>

                        <div>
                          <strong>
                            Booking {booking.bookingId}
                          </strong>

                          <p>
                            {booking.vehicleName || "Vehicle"} ·{" "}
                            {booking.bookingStatus || "Pending"}
                          </p>

                          <small>
                            <CalendarDays size={13} />{" "}
                            {booking.pickupDate || "Date not available"}
                          </small>

                          <small className="customer-notification-payment">
                            Payment: {booking.paymentStatus || "Pending"}
                          </small>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="customer-dropdown-empty">
                      You don't have any booking notifications yet.
                    </p>
                  )}

                  <button
                    type="button"
                    className="customer-dropdown-footer"
                    onClick={() => {
                      setActiveSection("bookings");
                      setNotificationsOpen(false);
                    }}
                  >
                    View My Bookings
                  </button>
                </div>
              )}
            </div>

            <div className="customer-header-menu-wrapper">
              <button
                type="button"
                className="customer-header-avatar"
                aria-label="Open customer profile menu"
                title="Account menu"
                onClick={() => {
                  setProfileOpen((previous) => !previous);
                  setNotificationsOpen(false);
                  setSearchOpen(false);
                }}
              >
                {customerName.charAt(0).toUpperCase()}
              </button>

              {profileOpen && (
                <div className="customer-header-dropdown customer-profile-dropdown">
                  <div className="customer-profile-menu-user">
                    <span className="customer-profile-menu-avatar">
                      {customerName.charAt(0).toUpperCase()}
                    </span>

                    <div>
                      <strong>{customerName}</strong>
                      <small>{customerEmail}</small>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={openProfile}
                  >
                    <UserRound size={17} />
                    My Profile
                  </button>

                  <button
                    type="button"
                    className="customer-menu-logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <section className="customer-dashboard-content">
          {activeSection === "overview" && (
            <CustomerOverview
              customerName={customerName}
              totalTrips={totalTrips}
              totalRentalDays={totalRentalDays}
              activeBookings={activeBookings}
              upcomingTrip={upcomingTripWithVehicle}
              onViewBookings={() => setActiveSection("bookings")}
            />
          )}

          {activeSection === "bookings" && (
            <CustomerBookings
              bookings={bookingsWithVehicles}
              onExploreCars={() => setActiveSection("explore")}
            />
          )}

          {activeSection === "history" && (
            <CustomerRentalHistory
              bookings={bookingsWithVehicles}
              onExploreCars={() => setActiveSection("explore")}
            />
          )}

          {activeSection === "reviews" && (
            <CustomerReviews bookings={bookingsWithVehicles} />
          )}

          {activeSection === "profile" && (
            <CustomerProfile />
          )}

          {activeSection === "explore" && (
            selectedVehicleId ? (
              <VehicleDetails
                embedded
                vehicleId={selectedVehicleId}
                onBack={() => setSelectedVehicleId(null)}
              />
            ) : (
              <VehicleCatalogue
                embedded
                initialSearch={searchTerm}
                onSelectVehicle={(id) => setSelectedVehicleId(id)}
              />
            )
          )}

          {![
            "overview",
            "explore",
            "bookings",
            "history",
            "reviews",
            "profile",
          ].includes(activeSection) && (
            <div className="customer-section-placeholder">
              <h3>{sectionTitles[activeSection]}</h3>

              <p>
                This section is being prepared. Your dashboard features
                will appear here.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default CustomerDashboard;
