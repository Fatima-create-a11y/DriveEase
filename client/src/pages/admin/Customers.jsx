import { getAllBookings } from "../../services/bookingService";
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserRound,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Wallet,
  Eye,
  Pencil,
  X,
  Clock,
  CheckCircle2,
  AlertCircle,
  CarFront,
  CreditCard,
  Save,
  ChevronRight,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";
import "./Customers.css";

const initialCustomers = [
  {
    id: 1,
    name: "Ali Ahmed",
    email: "ali.ahmed@gmail.com",
    phone: "+92 300 1234567",
    location: "Islamabad, Pakistan",
    bookings: 8,
    spent: 285000,
    status: "Active",
    joined: "12 Jan 2026",
    bookingHistory: [
      { car: "Porsche 911 Carrera", date: "10 Dec 2026", days: 3, amount: 135000, status: "Completed" },
      { car: "BMW 5 Series", date: "18 Nov 2026", days: 2, amount: 70000, status: "Completed" },
      { car: "Mercedes C-Class", date: "02 Oct 2026", days: 2, amount: 50000, status: "Completed" },
    ],
    paymentHistory: [
      { method: "Online Payment", date: "10 Dec 2026", amount: 135000, status: "Paid" },
      { method: "Cash", date: "18 Nov 2026", amount: 70000, status: "Paid" },
    ],
  },
  {
    id: 2,
    name: "Sara Khan",
    email: "sara.khan@gmail.com",
    phone: "+92 321 7654321",
    location: "Rawalpindi, Pakistan",
    bookings: 5,
    spent: 142000,
    status: "Active",
    joined: "04 Mar 2026",
    bookingHistory: [
      { car: "Honda Civic", date: "05 Dec 2026", days: 4, amount: 72000, status: "Completed" },
      { car: "Toyota Corolla", date: "12 Sep 2026", days: 3, amount: 36000, status: "Completed" },
    ],
    paymentHistory: [
      { method: "Cash", date: "05 Dec 2026", amount: 72000, status: "Paid" },
    ],
  },
  {
    id: 3,
    name: "Usman Malik",
    email: "usman.malik@gmail.com",
    phone: "+92 333 9876543",
    location: "Lahore, Pakistan",
    bookings: 3,
    spent: 98000,
    status: "Active",
    joined: "20 Apr 2026",
    bookingHistory: [
      { car: "Audi A4", date: "22 Nov 2026", days: 2, amount: 76000, status: "Completed" },
    ],
    paymentHistory: [
      { method: "Online Payment", date: "22 Nov 2026", amount: 76000, status: "Paid" },
    ],
  },
  {
    id: 4,
    name: "Ayesha Siddiqui",
    email: "ayesha.s@gmail.com",
    phone: "+92 312 4567890",
    location: "Islamabad, Pakistan",
    bookings: 1,
    spent: 25000,
    status: "Inactive",
    joined: "15 Jun 2026",
    bookingHistory: [
      { car: "Mercedes C-Class", date: "15 Jul 2026", days: 1, amount: 25000, status: "Completed" },
    ],
    paymentHistory: [
      { method: "Cash", date: "15 Jul 2026", amount: 25000, status: "Paid" },
    ],
  },
  {
    id: 5,
    name: "Hamza Tariq",
    email: "hamza.tariq@gmail.com",
    phone: "+92 345 1122334",
    location: "Peshawar, Pakistan",
    bookings: 0,
    spent: 0,
    status: "Active",
    joined: "02 Dec 2026",
    bookingHistory: [],
    paymentHistory: [],
  },
];

const formatPrice = (amount) =>
  `PKR ${Number(amount).toLocaleString("en-PK")}`;


const formatCustomerDate = (date) => {
  if (!date) return "Date unavailable";

  const parsed = new Date(date + "T00:00:00");

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Load registered accounts and their actual booking records.
const getCustomerRecords = () => {
  let registeredUsers = [];

  try {
    registeredUsers = JSON.parse(
      localStorage.getItem("driveeaseDemoUsers") || "[]"
    );
  } catch (error) {
    console.error("Could not read registered customers:", error);
  }

  const allBookings = getAllBookings();

  const registeredCustomers = registeredUsers
    .filter((user) => user.role !== "admin")
    .map((user, index) => {
      const customerBookings = allBookings.filter(
        (booking) =>
          booking.customerEmail?.toLowerCase() ===
          user.email?.toLowerCase()
      );

      const paidBookings = customerBookings.filter(
        (booking) =>
          String(booking.paymentStatus).toLowerCase() === "paid"
      );

      const totalSpent = paidBookings.reduce(
        (total, booking) =>
          total + Number(booking.totalAmount || 0),
        0
      );

      return {
        id: `registered-${user.email}`,
        name: user.name || "Unnamed Customer",
        email: user.email,
        phone: user.phone || "Not provided",
        location: user.location || "Not provided",
        bookings: customerBookings.length,
        spent: totalSpent,
        status: user.status || "Active",
        joined: user.createdAt
          ? formatCustomerDate(user.createdAt)
          : "Registered Customer",

        bookingHistory: customerBookings.map((booking) => ({
          car: booking.vehicleName || "Unknown Vehicle",
          date: formatCustomerDate(booking.pickupDate),
          days: booking.rentalDays || 0,
          amount: Number(booking.totalAmount || 0),
          status: booking.bookingStatus || "Unknown",
        })),

        paymentHistory: customerBookings.map((booking) => ({
          method: booking.paymentMethod || "Unknown",
          date: formatCustomerDate(booking.createdAt),
          amount: Number(booking.totalAmount || 0),
          status: booking.paymentStatus || "Unknown",
        })),
      };
    });

  // Keep existing sample customers for demonstration.
  const registeredEmails = new Set(
    registeredCustomers.map((customer) => customer.email.toLowerCase())
  );

  const sampleOnly = initialCustomers.filter(
    (customer) =>
      !registeredEmails.has(customer.email.toLowerCase())
  );

  return [...sampleOnly, ...registeredCustomers];
};

function Customers() {
  const [customers, setCustomers] = useState(getCustomerRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("Bookings");
  const [editForm, setEditForm] = useState({});

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const searchMatch = [
        customer.name,
        customer.email,
        customer.phone,
      ].some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      );

      const statusMatch =
        statusFilter === "All" || customer.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [customers, search, statusFilter]);

  const activeCount = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const totalSpent = customers.reduce(
    (total, customer) => total + customer.spent,
    0
  );

  const openCustomer = (customer, editing = false) => {
    setSelectedCustomer(customer);
    setEditForm({ ...customer });
    setIsEditing(editing);
    setActiveTab("Bookings");
  };

  const closeDrawer = () => {
    setSelectedCustomer(null);
    setIsEditing(false);
  };

  const handleSave = () => {
    const updatedCustomer = {
      ...selectedCustomer,
      ...editForm,
    };

    // Update the registered account in localStorage.
    if (String(selectedCustomer.id).startsWith("registered-")) {
      const users = JSON.parse(
        localStorage.getItem("driveeaseDemoUsers") || "[]"
      );

      const updatedUsers = users.map((user) =>
        user.email.toLowerCase() === selectedCustomer.email.toLowerCase()
          ? {
              ...user,
              name: editForm.name,
              email: editForm.email.trim().toLowerCase(),
              phone: editForm.phone,
              location: editForm.location,
              status: editForm.status,
            }
          : user
      );

      localStorage.setItem(
        "driveeaseDemoUsers",
        JSON.stringify(updatedUsers)
      );
    }

    setCustomers((previous) =>
      previous.map((customer) =>
        customer.id === selectedCustomer.id
          ? updatedCustomer
          : customer
      )
    );

    setSelectedCustomer(updatedCustomer);
    setIsEditing(false);
  };

  const updateField = (field, value) => {
    setEditForm((previous) => ({ ...previous, [field]: value }));
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="customers-content">
          <div className="customers-heading">
            <div>
              <p className="customers-eyebrow">MANAGEMENT / CUSTOMERS</p>
              <h1>Customer Management</h1>
              <p className="customers-subtitle">
                Manage customer profiles, accounts and rental activity.
              </p>
            </div>

            <div className="customer-total-label">
              <Users size={17} />
              <span>{customers.length} Registered Customers</span>
            </div>
          </div>

          <div className="customer-stats">
            <div className="customer-stat-card">
              <div className="customer-stat-icon blue">
                <Users size={20} />
              </div>
              <div>
                <span>Total Customers</span>
                <strong>{customers.length}</strong>
                <small>Registered accounts</small>
              </div>
            </div>

            <div className="customer-stat-card">
              <div className="customer-stat-icon green">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <span>Active Customers</span>
                <strong>{activeCount}</strong>
                <small>Currently active accounts</small>
              </div>
            </div>

            <div className="customer-stat-card">
              <div className="customer-stat-icon purple">
                <CarFront size={20} />
              </div>
              <div>
                <span>Total Bookings</span>
                <strong>
                  {customers.reduce((sum, customer) => sum + customer.bookings, 0)}
                </strong>
                <small>Across all customers</small>
              </div>
            </div>

            <div className="customer-stat-card">
              <div className="customer-stat-icon gold">
                <Wallet size={20} />
              </div>
              <div>
                <span>Total Customer Spending</span>
                <strong className="customer-revenue">
                  {formatPrice(totalSpent)}
                </strong>
                <small>Combined rental spending</small>
              </div>
            </div>
          </div>

          <section className="customer-table-section">
            <div className="customer-table-heading">
              <div>
                <h2>All Customers</h2>
                <p>View and manage registered customer accounts.</p>
              </div>
              <span className="customer-results-count">
                {filteredCustomers.length} results
              </span>
            </div>

            <div className="customer-toolbar">
              <div className="customer-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search name, email or phone..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                className="customer-filter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter customers by status"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="customer-table-wrapper">
              <table className="customer-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Contact</th>
                    <th>Total Bookings</th>
                    <th>Total Spent</th>
                    <th>Account Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>
                        <div className="customer-name-cell">
                          <div className="customer-initial">
                            {customer.name.charAt(0)}
                          </div>
                          <div>
                            <strong>{customer.name}</strong>
                            <span>Customer ID: #{String(customer.id).padStart(4, "0")}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="customer-contact-cell">
                          <span><Mail size={14} /> {customer.email}</span>
                          <span><Phone size={14} /> {customer.phone}</span>
                        </div>
                      </td>

                      <td>
                        <span className="customer-booking-count">
                          {customer.bookings}
                        </span>
                      </td>

                      <td className="customer-spent">
                        {formatPrice(customer.spent)}
                      </td>

                      <td>
                        <span className={`customer-status ${customer.status.toLowerCase()}`}>
                          <span></span>
                          {customer.status}
                        </span>
                      </td>

                      <td>
                        <div className="customer-actions">
                          <button
                            type="button"
                            title="View customer"
                            aria-label={`View ${customer.name}`}
                            onClick={() => openCustomer(customer)}
                          >
                            <Eye size={17} />
                          </button>
                          <button
                            type="button"
                            title="Edit customer"
                            aria-label={`Edit ${customer.name}`}
                            onClick={() => openCustomer(customer, true)}
                          >
                            <Pencil size={16} />
                          </button>
                          <a
                            href={`tel:${customer.phone.replace(/\s/g, "")}`}
                            title="Call customer"
                            aria-label={`Call ${customer.name}`}
                          >
                            <Phone size={16} />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredCustomers.length === 0 && (
                    <tr>
                      <td colSpan="6" className="customer-empty">
                        <Search size={24} />
                        <strong>No customers found</strong>
                        <span>Try changing your search or status filter.</span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      {selectedCustomer && (
        <div className="customer-drawer-backdrop" onClick={closeDrawer}>
          <aside
            className="customer-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="customer-drawer-header">
              <div>
                <p>CUSTOMER PROFILE</p>
                <h2>{isEditing ? "Edit Customer" : "Customer Details"}</h2>
              </div>
              <button
                type="button"
                className="drawer-close"
                onClick={closeDrawer}
                aria-label="Close customer profile"
              >
                <X size={21} />
              </button>
            </div>

            <div className="drawer-customer-summary">
              <div className="drawer-avatar">
                {selectedCustomer.name.charAt(0)}
              </div>
              <div>
                <h3>{selectedCustomer.name}</h3>
                <p>Customer ID: #{String(selectedCustomer.id).padStart(4, "0")}</p>
                <span className={`customer-status ${selectedCustomer.status.toLowerCase()}`}>
                  <span></span>
                  {selectedCustomer.status}
                </span>
              </div>
            </div>

            <div className="drawer-section">
              <div className="drawer-section-title">
                <h3>Personal Information</h3>
                {!isEditing && (
                  <button
                    type="button"
                    className="drawer-edit-button"
                    onClick={() => setIsEditing(true)}
                  >
                    <Pencil size={14} /> Edit
                  </button>
                )}
              </div>

              {isEditing ? (
                <div className="customer-edit-form">
                  <label>
                    Full Name
                    <input
                      value={editForm.name || ""}
                      onChange={(event) => updateField("name", event.target.value)}
                    />
                  </label>
                  <label>
                    Email Address
                    <input
                      type="email"
                      value={editForm.email || ""}
                      onChange={(event) => updateField("email", event.target.value)}
                    />
                  </label>
                  <label>
                    Phone Number
                    <input
                      value={editForm.phone || ""}
                      onChange={(event) => updateField("phone", event.target.value)}
                    />
                  </label>
                  <label>
                    Location
                    <input
                      value={editForm.location || ""}
                      onChange={(event) => updateField("location", event.target.value)}
                    />
                  </label>
                  <label>
                    Account Status
                    <select
                      value={editForm.status || "Active"}
                      onChange={(event) => updateField("status", event.target.value)}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </label>

                  <div className="drawer-form-actions">
                    <button type="button" className="drawer-cancel-button" onClick={() => {
                      setEditForm({ ...selectedCustomer });
                      setIsEditing(false);
                    }}>
                      Cancel
                    </button>
                    <button type="button" className="drawer-save-button" onClick={handleSave}>
                      <Save size={15} /> Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                <div className="customer-info-list">
                  <div><Mail size={16} /><span><small>Email Address</small>{selectedCustomer.email}</span></div>
                  <div><Phone size={16} /><span><small>Phone Number</small>{selectedCustomer.phone}</span></div>
                  <div><MapPin size={16} /><span><small>Location</small>{selectedCustomer.location}</span></div>
                  <div><CalendarDays size={16} /><span><small>Joined DriveEase</small>{selectedCustomer.joined}</span></div>
                </div>
              )}
            </div>

            <div className="drawer-metrics">
              <div>
                <span>Total Bookings</span>
                <strong>{selectedCustomer.bookings}</strong>
              </div>
              <div>
                <span>Total Spent</span>
                <strong>{formatPrice(selectedCustomer.spent)}</strong>
              </div>
            </div>

            <div className="drawer-history">
              <h3>Customer Activity</h3>
              <div className="drawer-tabs">
                {["Bookings", "Payments"].map((tab) => (
                  <button
                    type="button"
                    key={tab}
                    className={activeTab === tab ? "active" : ""}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === "Bookings" && (
                <div className="drawer-history-list">
                  {selectedCustomer.bookingHistory.length > 0 ? (
                    selectedCustomer.bookingHistory.map((booking, index) => (
                      <div className="drawer-history-item" key={index}>
                        <div className="history-icon"><CarFront size={17} /></div>
                        <div className="history-details">
                          <strong>{booking.car}</strong>
                          <span>{booking.date} · {booking.days} days</span>
                          <small>{booking.status}</small>
                        </div>
                        <b>{formatPrice(booking.amount)}</b>
                      </div>
                    ))
                  ) : (
                    <div className="drawer-no-history">No booking history available.</div>
                  )}
                </div>
              )}

              {activeTab === "Payments" && (
                <div className="drawer-history-list">
                  {selectedCustomer.paymentHistory.length > 0 ? (
                    selectedCustomer.paymentHistory.map((payment, index) => (
                      <div className="drawer-history-item" key={index}>
                        <div className="history-icon"><CreditCard size={17} /></div>
                        <div className="history-details">
                          <strong>{payment.method}</strong>
                          <span>{payment.date}</span>
                          <small>{payment.status}</small>
                        </div>
                        <b>{formatPrice(payment.amount)}</b>
                      </div>
                    ))
                  ) : (
                    <div className="drawer-no-history">No payment history available.</div>
                  )}
                </div>
              )}
            </div>

            <div className="drawer-footer">
              <button type="button" onClick={closeDrawer}>Close Profile</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default Customers;
