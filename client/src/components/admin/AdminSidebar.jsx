import driveEaseLogo from "../../assets/images/driveease-logo.png";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CarFront,
  Warehouse,
  CalendarDays,
  UserCog,
  ClipboardList,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import "./AdminSidebar.css";

const menuItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Customers", path: "/admin/customers", icon: Users },
  { label: "Employees", path: "/admin/employees", icon: UserCog },
  { label: "Vehicles", path: "/admin/vehicles", icon: CarFront },
  { label: "Vehicle Inventory", path: "/admin/inventory", icon: Warehouse },
  { label: "Bookings", path: "/admin/bookings", icon: CalendarDays },
  { label: "Operations", path: "/admin/operations", icon: ClipboardList },
  { label: "Messages", path: "/admin/messages", icon: MessageSquare },
  { label: "Reports", path: "/admin/reports", icon: BarChart3 },
];

function AdminSidebar() {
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
        <div className="sidebar-section-label">PREFERENCES</div>

        <NavLink to="/admin/settings" className="sidebar-link">
          <Settings size={19} strokeWidth={1.8} />
          <span>Settings</span>
        </NavLink>

        <div className="sidebar-admin-card">
          <div className="sidebar-admin-icon">
            <ShieldCheck size={20} />
          </div>
          <div>
            <strong>Administrator</strong>
            <span>Management access</span>
          </div>
        </div>

        <NavLink to="/login" className="sidebar-link logout-link">
          <LogOut size={19} />
          <span>Logout</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default AdminSidebar;
