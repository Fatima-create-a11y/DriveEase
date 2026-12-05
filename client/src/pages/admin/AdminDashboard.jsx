import {
  Users,
  Car,
  CheckCircle,
  Key,
  CalendarDays,
  TrendingUp,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";
import StatCard from "../../components/admin/StatCard";
import RecentBookings from "../../components/admin/RecentBookings";

import "./AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="dashboard-content">
          <div className="dashboard-heading">
            <div>
              <h1>Dashboard Overview</h1>
              <p>Welcome back! Here is your rental business overview.</p>
            </div>

            <span className="dashboard-date">December 2026</span>
          </div>

          <p className="dashboard-sample-note">
            Demo Dashboard - All figures shown below are sample data.
          </p>

          <div className="stats-grid">
            <StatCard
              title="Total Customers"
              value="1,250"
              icon={Users}
              color="#38bdf8"
              change="+12% from last month"
            />

            <StatCard
              title="Total Vehicles"
              value="320"
              icon={Car}
              color="#a78bfa"
              change="+8% from last month"
            />

            <StatCard
              title="Available Vehicles"
              value="185"
              icon={CheckCircle}
              color="#4ade80"
              change="Currently available"
            />

            <StatCard
              title="Rented Vehicles"
              value="135"
              icon={Key}
              color="#fbbf24"
              change="Currently rented"
            />

            <StatCard
              title="Total Bookings"
              value="2,480"
              icon={CalendarDays}
              color="#fb7185"
              change="+15% from last month"
            />
          </div>

          <div className="dashboard-charts">
            <div className="chart-card">
              <h2>Revenue Overview</h2>
              <p>Monthly revenue performance (sample data)</p>

              <div className="revenue-chart">
                {[45, 65, 50, 80, 60, 90, 70, 100, 75, 85, 60, 95].map(
                  (height, index) => (
                    <div className="chart-column" key={index}>
                      <div
                        className="chart-bar"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ),
                )}
              </div>

              <div className="chart-labels">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul</span>
                <span>Sep</span>
                <span>Nov</span>
              </div>
            </div>

            <div className="chart-card vehicle-chart-card">
              <h2>Vehicle Status</h2>
              <p>Current fleet distribution (sample data)</p>

              <div className="vehicle-chart">
                <div className="vehicle-donut">
                  <div>
                    <strong>320</strong>
                    <span>Vehicles</span>
                  </div>
                </div>
              </div>

              <div className="vehicle-legend">
                <span>
                  <i className="legend-available" />
                  Available (185)
                </span>

                <span>
                  <i className="legend-rented" />
                  Rented (135)
                </span>
              </div>
            </div>
          </div>

          <div className="dashboard-bottom">
            <div className="bottom-title">
              <h2>Booking Management</h2>
              <TrendingUp size={20} />
            </div>

            <RecentBookings />
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
