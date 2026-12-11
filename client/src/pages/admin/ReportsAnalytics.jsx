import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import {
  CalendarDays,
  Wallet,
  CarFront,
  CheckCircle2,
  TrendingUp,
  ChartNoAxesCombined,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";

import { getAllBookings } from "../../services/bookingService";

import "./ReportsAnalytics.css";

function ReportsAnalytics() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(getAllBookings());
  }, []);

  // =====================================
  // SUMMARY CALCULATIONS
  // =====================================

  const totalBookings = bookings.length;

  const totalRevenue = bookings
    .filter((booking) => booking.paymentStatus === "Paid")
    .reduce((total, booking) => total + Number(booking.totalAmount || 0), 0);

  const activeBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Active",
  ).length;

  const completedBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Completed",
  ).length;

  const reservedBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Reserved",
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Cancelled",
  ).length;

  // =====================================
  // PAYMENT CALCULATIONS
  // =====================================

  const pendingRevenue = bookings
    .filter((booking) => booking.paymentStatus === "Pending")
    .reduce((total, booking) => total + Number(booking.totalAmount || 0), 0);

  const paidBookings = bookings.filter(
    (booking) => booking.paymentStatus === "Paid",
  ).length;

  const pendingPayments = bookings.filter(
    (booking) => booking.paymentStatus === "Pending",
  ).length;

  // =====================================
  // BOOKING STATUS CHART DATA
  // =====================================

  const statusData = [
    { name: "Active", value: activeBookings },
    { name: "Reserved", value: reservedBookings },
    { name: "Completed", value: completedBookings },
    { name: "Cancelled", value: cancelledBookings },
  ].filter((item) => item.value > 0);

  const COLORS = ["#1E90FF", "#F5B942", "#00D69A", "#FF5C75"];

  // =====================================
  // REVENUE CHART DATA
  // =====================================

  const revenueData = [
    {
      name: "Paid Revenue",
      amount: totalRevenue,
    },
    {
      name: "Pending Revenue",
      amount: pendingRevenue,
    },
  ];

  // =====================================
  // CURRENCY FORMAT
  // =====================================

  const formatCurrency = (amount) => {
    return `PKR ${Number(amount).toLocaleString("en-PK")}`;
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="reports-page">
          {/* PAGE HEADING */}

          <div className="reports-heading">
            <div>
              <span className="reports-eyebrow">DRIVE EASE ADMINISTRATION</span>

              <h1>Reports & Analytics</h1>

              <p>Monitor booking performance, revenue and business activity.</p>
            </div>

            <div className="reports-heading-icon">
              <ChartNoAxesCombined size={27} />
            </div>
          </div>

          {/* SUMMARY CARDS */}

          <div className="reports-summary">
            <div className="report-card report-total">
              <div className="report-card-icon">
                <CalendarDays size={25} />
              </div>

              <div className="report-card-content">
                <span>Total Bookings</span>
                <h2>{totalBookings}</h2>
                <small>All recorded bookings</small>
              </div>
            </div>

            <div className="report-card report-revenue">
              <div className="report-card-icon">
                <Wallet size={25} />
              </div>

              <div className="report-card-content">
                <span>Paid Revenue</span>
                <h2>{formatCurrency(totalRevenue)}</h2>
                <small>From paid bookings only</small>
              </div>
            </div>

            <div className="report-card report-active">
              <div className="report-card-icon">
                <CarFront size={25} />
              </div>

              <div className="report-card-content">
                <span>Active Bookings</span>
                <h2>{activeBookings}</h2>
                <small>Currently active rentals</small>
              </div>
            </div>

            <div className="report-card report-completed">
              <div className="report-card-icon">
                <CheckCircle2 size={25} />
              </div>

              <div className="report-card-content">
                <span>Completed Bookings</span>
                <h2>{completedBookings}</h2>
                <small>Successfully completed</small>
              </div>
            </div>
          </div>

          {/* CHARTS */}

          <div className="reports-charts">
            {/* REVENUE OVERVIEW */}

            <div className="report-chart-card">
              <div className="chart-heading">
                <div>
                  <h3>
                    <TrendingUp size={19} />
                    Revenue Overview
                  </h3>

                  <p>Paid and pending booking revenue</p>
                </div>

                <span className="chart-tag">PKR</span>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={revenueData}
                    margin={{
                      top: 15,
                      right: 15,
                      left: 10,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#253B5C"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="name"
                      stroke="#9BAECC"
                      tick={{ fill: "#B7C8DF", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      stroke="#9BAECC"
                      tick={{ fill: "#B7C8DF", fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#102344",
                        border: "1px solid #1E90FF",
                        borderRadius: "10px",
                        color: "#FFFFFF",
                      }}
                      formatter={(value) => [formatCurrency(value), "Revenue"]}
                    />

                    <Bar
                      dataKey="amount"
                      fill="#1E90FF"
                      radius={[8, 8, 0, 0]}
                      maxBarSize={85}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="revenue-bottom">
                <div>
                  <span>Paid Revenue</span>
                  <strong>{formatCurrency(totalRevenue)}</strong>
                </div>

                <div>
                  <span>Pending Revenue</span>
                  <strong>{formatCurrency(pendingRevenue)}</strong>
                </div>
              </div>
            </div>

            {/* BOOKING STATUS */}

            <div className="report-chart-card">
              <div className="chart-heading">
                <div>
                  <h3>
                    <ChartNoAxesCombined size={19} />
                    Booking Status
                  </h3>

                  <p>Distribution of all bookings</p>
                </div>

                <span className="chart-tag">LIVE DATA</span>
              </div>

              {statusData.length > 0 ? (
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={statusData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        innerRadius={65}
                        outerRadius={100}
                        paddingAngle={4}
                        stroke="none"
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={entry.name} fill={COLORS[index]} />
                        ))}
                      </Pie>

                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#102344",
                          border: "1px solid #1E90FF",
                          borderRadius: "10px",
                          color: "#FFFFFF",
                        }}
                      />

                      <Legend
                        verticalAlign="bottom"
                        iconType="circle"
                        wrapperStyle={{
                          color: "#C8D7EC",
                          fontSize: "11px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="no-report-data">No booking data available.</p>
              )}
            </div>
          </div>

          {/* PAYMENT OVERVIEW */}

          <div className="payment-overview">
            <div className="payment-overview-heading">
              <div>
                <h3>Payment Overview</h3>
                <p>Summary of recorded booking payments</p>
              </div>

              <Wallet size={23} />
            </div>

            <div className="payment-overview-grid">
              <div className="payment-overview-item">
                <span className="payment-dot paid-dot"></span>
                <div>
                  <small>Paid Bookings</small>
                  <strong>{paidBookings}</strong>
                  <p>{formatCurrency(totalRevenue)}</p>
                </div>
              </div>

              <div className="payment-overview-item">
                <span className="payment-dot pending-dot"></span>
                <div>
                  <small>Pending Payments</small>
                  <strong>{pendingPayments}</strong>
                  <p>{formatCurrency(pendingRevenue)}</p>
                </div>
              </div>

              <div className="payment-overview-item">
                <span className="payment-dot total-dot"></span>
                <div>
                  <small>Total Bookings</small>
                  <strong>{totalBookings}</strong>
                  <p>All booking records</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ReportsAnalytics;
