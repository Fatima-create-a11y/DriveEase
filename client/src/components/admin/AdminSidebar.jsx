import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Car,
  CalendarDays,
  UserCog,
  LogOut,
  ClipboardList,
  MessageSquare,
  BarChart3,
} from "lucide-react";

import driveEaseLogo from "../../assets/driveease-logo.jpeg";
import "./AdminSidebar.css";

function AdminSidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Customers", path: "/admin/customers", icon: Users },
    { name: "Employees", path: "/admin/employees", icon: UserCog },
    { name: "Vehicles", path: "/admin/vehicles", icon: Car },
    { name: "Bookings", path: "/admin/bookings", icon: CalendarDays },
    { name: "Operations", path: "/admin/operations", icon: ClipboardList },
    { name: "Contact Messages", path: "/admin/messages", icon: MessageSquare },
    { name: "Reports", path: "/admin/reports", icon: BarChart3 },
  ];

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-logo">
        <img src={driveEaseLogo} alt="DriveEase Logo" />
        <p>Admin Panel</p>
      </div>

      <p className="sidebar-heading">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/admin" className="sidebar-link">
          <LogOut />
          <span>Back to Dashboard</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default AdminSidebar;
