
import {
  Users,
  CarFront,
  CalendarDays,
  Wallet,
} from 'lucide-react';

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
} from 'recharts';

import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminNavbar from '../../components/admin/AdminNavbar';
import StatCard from '../../components/admin/StatCard';
import RecentBookings from '../../components/admin/RecentBookings';

import './AdminDashboard.css';

const bookingData = [
  { month: 'Jan', bookings: 120 },
  { month: 'Feb', bookings: 145 },
  { month: 'Mar', bookings: 180 },
  { month: 'Apr', bookings: 160 },
  { month: 'May', bookings: 210 },
  { month: 'Jun', bookings: 240 },
  { month: 'Jul', bookings: 220 },
  { month: 'Aug', bookings: 280 },
  { month: 'Sep', bookings: 260 },
  { month: 'Oct', bookings: 310 },
  { month: 'Nov', bookings: 340 },
  { month: 'Dec', bookings: 390 },
];

const vehicleData = [
  { name: 'Available', value: 185 },
  { name: 'Rented', value: 110 },
  { name: 'Maintenance', value: 25 },
];

const chartColors = ['#91c8e4', '#557d96', '#a9b3bc'];

function AdminDashboard() {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="dashboard-content">

          {/* CINEMATIC WELCOME BANNER */}
          <section className="dashboard-hero">

            <img
              src="/images/admin-car-banner.png"
              alt="DriveEase luxury Mercedes-Benz"
              className="dashboard-hero-bg"
            />

            <div className="dashboard-hero-overlay"></div>

            <div className="dashboard-hero-content">

              <span className="welcome-label">
                DRIVEEASE ADMINISTRATION
              </span>

              <h1>
                Welcome Back,
                <br />
                <span>DriveEase Admin.</span>
              </h1>

              <p>
                Every great journey begins with a perfectly managed fleet.
                Take control, track performance and keep your business moving.
              </p>

              <div className="welcome-date">
                <CalendarDays size={17} />
                <span>December 2026</span>
              </div>

            </div>
          </section>

          {/* SAMPLE DATA NOTICE */}
          <div className="dashboard-sample-note">
            Dashboard overview · Sample demonstration data
          </div>

          {/* STATISTICS */}
          <section className="stats-grid">

            <StatCard
              title="Total Vehicles"
              value="320"
              icon={CarFront}
              change="+12.5%"
            />

            <StatCard
              title="Total Bookings"
              value="2,480"
              icon={CalendarDays}
              change="+8.2%"
            />

            <StatCard
              title="Total Customers"
              value="1,250"
              icon={Users}
              change="+10.4%"
            />

            <StatCard
              title="Total Revenue"
              value="PKR 8.5M"
              icon={Wallet}
              change="+15.8%"
            />

          </section>

          {/* CHARTS */}
          <section className="dashboard-charts">

            <div className="chart-card">
              <div className="chart-heading">
                <div>
                  <h3>Booking Overview</h3>
                  <p>Monthly booking performance</p>
                </div>
                <span className="chart-period">2026</span>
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
                          stopColor="#91c8e4"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#91c8e4"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#30414e"
                    />

                    <XAxis
                      dataKey="month"
                      stroke="#8fa0ad"
                      tick={{ fontSize: 10 }}
                    />

                    <YAxis
                      stroke="#8fa0ad"
                      tick={{ fontSize: 10 }}
                    />

                    <Tooltip
                      contentStyle={{
                        background: '#192733',
                        border: '1px solid #405464',
                        borderRadius: '8px',
                        color: '#fff',
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="bookings"
                      stroke="#91c8e4"
                      strokeWidth={2}
                      fill="url(#bookingGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-heading">
                <div>
                  <h3>Vehicle Availability</h3>
                  <p>Current fleet distribution</p>
                </div>
              </div>

              <div className="vehicle-chart-container">
                <ResponsiveContainer width="100%" height={210}>
                  <PieChart>
                    <Pie
                      data={vehicleData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={82}
                      paddingAngle={4}
                    >
                      {vehicleData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={chartColors[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      contentStyle={{
                        background: '#192733',
                        border: '1px solid #405464',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="vehicle-legend">
                  {vehicleData.map((item, index) => (
                    <div className="legend-item" key={item.name}>
                      <span
                        className="legend-dot"
                        style={{ background: chartColors[index] }}
                      ></span>
                      <span>{item.name}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </section>

          {/* RECENT BOOKINGS */}
          <RecentBookings />

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
