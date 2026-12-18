
import driveEaseLogo from "../../assets/images/driveease-logo.png";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Warehouse,
  CalendarDays,
  ClipboardList,
  MessageSquare,
  BarChart3,
  LogOut,
  ShieldCheck,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import "./AdminSidebar.css";

const menuItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Customers", path: "/admin/customers", icon: Users },
  { label: "Vehicle Inventory", path: "/admin/inventory", icon: Warehouse },
  { label: "Bookings", path: "/admin/bookings", icon: CalendarDays },
  { label: "Operations", path: "/admin/operations", icon: ClipboardList },
  { label: "Messages", path: "/admin/messages", icon: MessageSquare },
  { label: "Reports", path: "/admin/reports", icon: BarChart3 },
];

function AdminSidebar() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-brand">
        <img
          src={driveEaseLogo}
          alt="DriveEase Logo"
          className="admin-sidebar-logo"
        />
      </div>

      <div className="sidebar-section-label">MAIN MENU</div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-admin-card">
          <div className="sidebar-admin-icon">
            <ShieldCheck size={20} />
          </div>

          <div>
            <strong>Administrator</strong>
            <span>Management access</span>
          </div>
        </div>

        <button
          type="button"
          className="sidebar-link logout-link"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
