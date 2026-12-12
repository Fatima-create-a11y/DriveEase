import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Search } from "lucide-react";

import { getAllBookings } from "../../services/bookingService";
import { vehicles } from "../../data/vehicles";

import CustomerSidebar from "../../components/customer/CustomerSidebar";
import { logoutUser } from "../../services/authService";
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
import CustomerExploreCars from "./CustomerExploreCars";

function CustomerDashboard() {
    const navigate = useNavigate();

    const [activeSection, setActiveSection] = useState("overview");

    const currentUser = JSON.parse(
        localStorage.getItem("driveeaseDemoUser") || "null"
    );

    const customerName = currentUser?.name || "Customer";

    const customerEmail = currentUser?.email?.trim().toLowerCase();

    const customerBookings = customerEmail
        ? getAllBookings().filter(
            (booking) =>
                booking.customerEmail?.trim().toLowerCase() === customerEmail
        )
        : [];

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

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

    const sectionTitles = {
        overview: "Dashboard Overview",
        explore: "Explore Cars",
        bookings: "My Bookings",
        history: "Rental History",
        reviews: "My Reviews",
        profile: "My Profile",
    };

    return (
        <div className="customer-dashboard">
            <CustomerSidebar
                activeSection={activeSection}
                onNavigate={setActiveSection}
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
                        <button
                            type="button"
                            className="customer-header-icon"
                            aria-label="Search"
                        >
                            <Search size={19} />
                        </button>

                        <button
                            type="button"
                            className="customer-header-icon"
                            aria-label="Notifications"
                        >
                            <Bell size={19} />
                            <span className="notification-dot" />
                        </button>

                        <div className="customer-header-avatar">
                            {customerName.charAt(0).toUpperCase()}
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
                        <CustomerExploreCars />
                    )}


                    {!["overview", "explore", "bookings", "history", "reviews", "profile"].includes(activeSection) && (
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
