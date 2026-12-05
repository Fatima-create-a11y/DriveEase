import React from "react";
import { Search, Bell, UserCircle } from "lucide-react";
import "./AdminNavbar.css";

function AdminNavbar() {
  return (
    <header className="admin-navbar">
      <div className="navbar-search">
        <Search size={19} />
        <input
          type="search"
          placeholder="Search anything..."
          aria-label="Search anything"
        />
      </div>

      <div className="navbar-profile">
        <button
          type="button"
          className="notification-btn"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <div className="profile-info">
          <UserCircle size={35} />

          <div>
            <h4>Admin User</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminNavbar;
