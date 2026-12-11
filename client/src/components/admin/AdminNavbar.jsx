
import { Search, Bell, ChevronDown, UserCircle } from 'lucide-react';
import './AdminNavbar.css';

function AdminNavbar() {
  return (
    <header className="admin-navbar">
      <div className="navbar-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search anything..."
          aria-label="Search dashboard"
        />
      </div>

      <div className="navbar-actions">
        <button
          type="button"
          className="navbar-icon-button"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="navbar-divider"></div>

        <div className="navbar-profile">
          <div className="profile-avatar">
            <UserCircle size={23} />
          </div>

          <div className="profile-details">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={16} className="profile-chevron" />
        </div>
      </div>
    </header>
  );
}

export default AdminNavbar;
