import React from "react";
import {
  LayoutDashboard,
  Users,
  Car,
  CalendarDays,
  UserCog,
  Settings,
  LogOut,
} from "lucide-react";
import "./AdminSidebar.css";

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-logo">
        <Car size={30} />
        <h2>DriveEase</h2>
      </div>

      <p className="sidebar-heading">MAIN MENU</p>

      <nav className="sidebar-menu">
        <a href="#dashboard" className="sidebar-link active">
          <LayoutDashboard />
          <span>Dashboard</span>
        </a>

        <a href="#customers" className="sidebar-link">
          <Users />
          <span>Customers</span>
        </a>

        <a href="#vehicles" className="sidebar-link">
          <Car />
          <span>Vehicles</span>
        </a>

        <a href="#bookings" className="sidebar-link">
          <CalendarDays />
          <span>Bookings</span>
        </a>

        <a href="#employees" className="sidebar-link">
          <UserCog />
          <span>Employees</span>
        </a>

        <a href="#settings" className="sidebar-link">
          <Settings />
          <span>Settings</span>
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a href="#logout" className="sidebar-link">
          <LogOut />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}

export default AdminSidebar;
