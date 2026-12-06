
import {
  Users,
  CarFront,
  CalendarDays,
  Wallet,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";
import StatCard from "../../components/admin/StatCard";
import RecentBookings from "../../components/admin/RecentBookings";

import "./AdminDashboard.css";

const bookingData = [
  { month: "Jan", bookings: 35 },
  { month: "Feb", bookings: 48 },
  { month: "Mar", bookings: 42 },
  { month: "Apr", bookings: 65 },
  { month: "May", bookings: 55 },
  { month: "Jun", bookings: 78 },
  { month: "Jul", bookings: 68 },
  { month: "Aug", bookings: 90 },
  { month: "Sep", bookings: 75 },
  { month: "Oct", bookings: 105 },
  { month: "Nov", bookings: 95 },
  { month: "Dec", bookings: 120 },
];

const vehicleData = [
  { name: "Available", value: 185, color: "#6697c8" },
  { name: "Rented", value: 110, color: "#91a6b8" },
  { name: "Maintenance", value: 25, color: "#c5a77b" },
];

function AdminDashboard() {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="dashboard-content">

          <section className="dashboard-welcome">
            <div>
              <span className="welcome-label">DRIVEEASE ADMINISTRATION</span>
              <h1>Welcome back, Admin</h1>
              <p>
                Here's what's happening with your rental business today.
              </p>
            </div>

            <div className="welcome-date">
              <CalendarDays size={17} />
              <span>December 2026</span>
            </div>
          </section>

          <div className="dashboard-sample-note">
            Dashboard overview · Sample demonstration data
          </div>

          <section className="stats-grid">
            <StatCard
              title="Total Vehicles"
              value="320"
              icon={CarFront}
              change="Registered fleet"
            />

            <StatCard
              title="Total Bookings"
              value="2,480"
              icon={CalendarDays}
              change="Across all rentals"
            />

            <StatCard
              title="Total Customers"
              value="1,250"
              icon={Users}
              change="Registered customers"
            />

            <StatCard
              title="Total Revenue"
              value="PKR 8.5M"
              icon={Wallet}
              change="Sample revenue"
            />
          </section>

          <section className="dashboard-charts">

            <div className="chart-card booking-chart-card">
              <div className="chart-heading">
                <div>
                  <h2>Booking Overview</h2>
                  <p>Monthly booking activity</p>
                </div>
                <span className="chart-period">Yearly</span>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={bookingData}>
                    <defs>
                      <linearGradient
                        id="bookingGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#6697c8"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="100%"
                          stopColor="#6697c8"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#293747"
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="month"
                      stroke="#8998a8"
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      stroke="#8998a8"
                      tickLine={false}
                      axisLine={false}
                    />

                    <Tooltip
                      contentStyle={{
                        background: "#202d3a",
                        border: "1px solid #394b5c",
                        borderRadius: "8px",
                        color: "#ffffff",
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="bookings"
                      stroke="#6697c8"
                      strokeWidth={2.5}
                      fill="url(#bookingGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-card vehicle-chart-card">
              <div className="chart-heading">
                <div>
                  <h2>Vehicle Status</h2>
                  <p>Current fleet availability</p>
                </div>
              </div>

              <div className="vehicle-chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={vehicleData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={88}
                      paddingAngle={3}
                    >
                      {vehicleData.map((item) => (
                        <Cell
                          key={item.name}
                          fill={item.color}
                          stroke="none"
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      contentStyle={{
                        background: "#202d3a",
                        border: "1px solid #394b5c",
                        borderRadius: "8px",
                        color: "#ffffff",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="vehicle-chart-center">
                  <strong>320</strong>
                  <span>Total Vehicles</span>
                </div>
              </div>

              <div className="vehicle-legend">
                {vehicleData.map((item) => (
                  <div className="legend-item" key={item.name}>
                    <span
                      className="legend-dot"
                      style={{ background: item.color }}
                    />
                    <span>{item.name}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>

          </section>

          <section className="dashboard-bottom">
            <RecentBookings />
          </section>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
