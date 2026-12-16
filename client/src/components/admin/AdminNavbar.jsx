
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  ChevronDown,
  UserCircle,
  LogOut,
  X,
  Users,
  CarFront,
  CalendarDays,
  MessageSquare,
  LayoutDashboard,
  Warehouse,
  ClipboardList,
  BarChart3,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import { getAllBookings } from "../../services/bookingService";
import { getVehicles } from "../../services/vehicleInventoryService";

import "./AdminNavbar.css";

const ADMIN_SECTIONS = [
  {
    title: "Dashboard",
    description: "Admin overview and performance",
    path: "/admin",
    type: "section",
    icon: LayoutDashboard,
  },
  {
    title: "Customers",
    description: "Customer accounts and profiles",
    path: "/admin/customers",
    type: "section",
    icon: Users,
  },
  {
    title: "Vehicle Inventory",
    description: "Manage cars and availability",
    path: "/admin/inventory",
    type: "section",
    icon: Warehouse,
  },
  {
    title: "Bookings",
    description: "Manage customer reservations",
    path: "/admin/bookings",
    type: "section",
    icon: CalendarDays,
  },
  {
    title: "Operations",
    description: "Rental operations",
    path: "/admin/operations",
    type: "section",
    icon: ClipboardList,
  },
  {
    title: "Messages",
    description: "Customer contact messages",
    path: "/admin/messages",
    type: "section",
    icon: MessageSquare,
  },
  {
    title: "Reports",
    description: "Reports and analytics",
    path: "/admin/reports",
    type: "section",
    icon: BarChart3,
  },
];

function readMessages() {
  try {
    return JSON.parse(localStorage.getItem("driveeaseMessages") || "[]");
  } catch {
    return [];
  }
}

function readRegisteredCustomers() {
  try {
    return JSON.parse(localStorage.getItem("driveeaseDemoUsers") || "[]")
      .filter((user) => user.role !== "admin");
  } catch {
    return [];
  }
}

function AdminNavbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return [];

    const results = [];

    // Search admin sections.
    ADMIN_SECTIONS.forEach((section) => {
      if (
        section.title.toLowerCase().includes(query) ||
        section.description.toLowerCase().includes(query)
      ) {
        results.push(section);
      }
    });

    // Search registered customer accounts.
    readRegisteredCustomers().forEach((customer) => {
      const searchable = `${customer.name} ${customer.email} ${customer.phone || ""}`;

      if (searchable.toLowerCase().includes(query)) {
        results.push({
          title: customer.name,
          description: customer.email,
          path: "/admin/customers",
          type: "customer",
          searchValue: customer.email,
          icon: Users,
        });
      }
    });

    // Search vehicles.
    try {
      getVehicles().forEach((vehicle) => {
        const searchable = `${vehicle.name} ${vehicle.brand} ${vehicle.category} ${vehicle.id}`;

        if (searchable.toLowerCase().includes(query)) {
          results.push({
            title: vehicle.name,
            description: `${vehicle.brand || ""} · ${vehicle.category || "Vehicle"}`,
            path: "/admin/inventory",
            type: "vehicle",
            searchValue: vehicle.name,
            icon: CarFront,
          });
        }
      });
    } catch (error) {
      console.error("Vehicle search failed:", error);
    }

    // Search bookings.
    try {
      getAllBookings().forEach((booking) => {
        const searchable = `${booking.bookingId} ${booking.customerName} ${booking.customerEmail} ${booking.vehicleName} ${booking.bookingStatus}`;

        if (searchable.toLowerCase().includes(query)) {
          results.push({
            title: booking.bookingId,
            description: `${booking.customerName} · ${booking.vehicleName}`,
            path: "/admin/bookings",
            type: "booking",
            searchValue: booking.bookingId,
            icon: CalendarDays,
          });
        }
      });
    } catch (error) {
      console.error("Booking search failed:", error);
    }

    // Search customer messages.
    readMessages().forEach((message) => {
      const searchable = `${message.name} ${message.email} ${message.subject} ${message.message}`;

      if (searchable.toLowerCase().includes(query)) {
        results.push({
          title: message.subject || "Customer Message",
          description: `${message.name} · ${message.email}`,
          path: "/admin/messages",
          type: "message",
          searchValue: message.subject || message.email,
          icon: MessageSquare,
        });
      }
    });

    return results.slice(0, 12);
  }, [searchTerm]);

  const notifications = useMemo(() => {
    const unreadMessages = readMessages()
      .filter((message) => !message.read)
      .map((message) => ({
        id: `message-${message.id}`,
        title: "New customer message",
        description: `${message.name || "Customer"} · ${message.subject || "No subject"}`,
        path: "/admin/messages",
        searchValue: message.subject || message.email,
        type: "message",
      }));

    let recentBookings = [];

    try {
      recentBookings = [...getAllBookings()]
        .sort(
          (a, b) =>
            new Date(b.createdAt || b.pickupDate || 0) -
            new Date(a.createdAt || a.pickupDate || 0)
        )
        .slice(0, 5)
        .map((booking) => ({
          id: `booking-${booking.bookingId}`,
          title: `Booking ${booking.bookingId}`,
          description: `${booking.customerName} · ${booking.vehicleName}`,
          path: "/admin/bookings",
          searchValue: booking.bookingId,
          type: "booking",
        }));
    } catch (error) {
      console.error("Could not load booking notifications:", error);
    }

    return [...unreadMessages, ...recentBookings].slice(0, 8);
  }, [notificationsOpen]);

  const unreadCount = readMessages().filter(
    (message) => !message.read
  ).length;

  const openResult = (result) => {
    setSearchOpen(false);
    setSearchTerm("");
    setNotificationsOpen(false);
    setProfileOpen(false);

    navigate(result.path, {
      state: result.searchValue
        ? {
            adminSearch: result.searchValue,
            adminSearchType: result.type,
          }
        : null,
    });
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const closeOtherMenus = (menu) => {
    setSearchOpen(menu === "search");
    setNotificationsOpen(menu === "notifications");
    setProfileOpen(menu === "profile");
  };

  const AdminResultIcon = ({ result }) => {
    const Icon = result.icon || Search;

    return <Icon size={17} />;
  };

  return (
    <header className="admin-navbar">
      <div className="navbar-search-wrap">
        <div className="navbar-search">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search customers, cars, bookings..."
            aria-label="Search admin dashboard"
            value={searchTerm}
            onFocus={() => closeOtherMenus("search")}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setSearchOpen(true);
            }}
          />

          {searchTerm && (
            <button
              type="button"
              className="search-clear-button"
              aria-label="Clear search"
              onClick={() => setSearchTerm("")}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {searchOpen && searchTerm.trim() && (
          <div className="admin-search-dropdown">
            <div className="admin-dropdown-heading">
              Search Results
            </div>

            {searchResults.length > 0 ? (
              searchResults.map((result, index) => (
                <button
                  type="button"
                  className="admin-search-result"
                  key={`${result.type}-${result.title}-${index}`}
                  onClick={() => openResult(result)}
                >
                  <span className="admin-result-icon">
                    <AdminResultIcon result={result} />
                  </span>

                  <span className="admin-result-text">
                    <strong>{result.title}</strong>
                    <small>{result.description}</small>
                  </span>

                  <span className="admin-result-type">
                    {result.type}
                  </span>
                </button>
              ))
            ) : (
              <p className="admin-empty-result">
                No matching records found.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="navbar-actions">
        <div className="navbar-menu-anchor">
          <button
            type="button"
            className="navbar-icon-button"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            onClick={() =>
              closeOtherMenus(
                notificationsOpen ? "" : "notifications"
              )
            }
          >
            <Bell size={19} />

            {unreadCount > 0 && (
              <span className="notification-dot" />
            )}
          </button>

          {notificationsOpen && (
            <div className="admin-navbar-dropdown notification-dropdown">
              <div className="admin-dropdown-title-row">
                <div>
                  <strong>Notifications</strong>
                  <small>
                    {unreadCount} unread message{unreadCount === 1 ? "" : "s"}
                  </small>
                </div>

                <button
                  type="button"
                  className="dropdown-close-button"
                  onClick={() => setNotificationsOpen(false)}
                  aria-label="Close notifications"
                >
                  <X size={16} />
                </button>
              </div>

              {notifications.length > 0 ? (
                notifications.map((item) => (
                  <button
                    type="button"
                    className="admin-notification-item"
                    key={item.id}
                    onClick={() => openResult(item)}
                  >
                    <span className="notification-item-icon">
                      {item.type === "message" ? (
                        <MessageSquare size={17} />
                      ) : (
                        <CalendarDays size={17} />
                      )}
                    </span>

                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </span>
                  </button>
                ))
              ) : (
                <p className="admin-empty-result">
                  No notifications right now.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="navbar-divider" />

        <div className="navbar-menu-anchor">
          <button
            type="button"
            className="navbar-profile"
            aria-expanded={profileOpen}
            onClick={() =>
              closeOtherMenus(profileOpen ? "" : "profile")
            }
          >
            <span className="profile-avatar">
              <UserCircle size={23} />
            </span>

            <span className="profile-details">
              <strong>{user?.name || "Administrator"}</strong>
              <span>{user?.email || "Admin account"}</span>
            </span>

            <ChevronDown
              size={16}
              className={`profile-chevron ${profileOpen ? "rotated" : ""}`}
            />
          </button>

          {profileOpen && (
            <div className="admin-navbar-dropdown profile-dropdown">
              <div className="profile-dropdown-heading">
                <div className="profile-avatar">
                  <UserCircle size={23} />
                </div>

                <div>
                  <strong>{user?.name || "Administrator"}</strong>
                  <small>{user?.email || "Admin account"}</small>
                </div>
              </div>

              <div className="profile-role-label">
                <span>Administrator access</span>
              </div>

              <button
                type="button"
                className="profile-logout-button"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {(searchOpen || notificationsOpen || profileOpen) && (
        <button
          type="button"
          className="admin-navbar-dismiss"
          aria-label="Close open navbar menu"
          onClick={() => {
            setSearchOpen(false);
            setNotificationsOpen(false);
            setProfileOpen(false);
          }}
        />
      )}
    </header>
  );
}

export default AdminNavbar;
