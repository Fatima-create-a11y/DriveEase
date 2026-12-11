
import {
  LayoutDashboard,
  CarFront,
  CalendarDays,
  History,
  Star,
  UserRound,
  LogOut,
} from "lucide-react";

import logo from "../../assets/images/driveease-logo.png";
import "./CustomerSidebar.css";

const navigationItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "explore", label: "Explore Cars", icon: CarFront },
  { id: "bookings", label: "My Bookings", icon: CalendarDays },
  { id: "history", label: "Rental History", icon: History },
  { id: "reviews", label: "My Reviews", icon: Star },
  { id: "profile", label: "My Profile", icon: UserRound },
];

function CustomerSidebar({
  activeSection,
  onNavigate,
  onLogout,
}) {
  return (
    <aside className="customer-sidebar">
      <div className="customer-sidebar-logo">
        <img src={logo} alt="DriveEase" />
      </div>

      <nav className="customer-sidebar-nav">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              className={`customer-nav-item ${
                activeSection === item.id ? "active" : ""
              }`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={21} strokeWidth={1.9} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="customer-sidebar-bottom">
        <button
          type="button"
          className="customer-nav-item customer-logout"
          onClick={onLogout}
        >
          <LogOut size={21} strokeWidth={1.9} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default CustomerSidebar;
