
import { useState } from 'react';
import {
  ClipboardList,
  CarFront,
  CalendarCheck,
  Truck,
  Search,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
  MapPin
} from 'lucide-react';

import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminNavbar from '../../components/admin/AdminNavbar';
import './Operations.css';

const operationsData = [
  {
    id: 1,
    vehicle: 'Porsche 911 Carrera',
    plate: 'LEA-2026',
    customer: 'Ali Ahmed',
    activity: 'Vehicle Handover',
    date: '11 Dec 2026',
    status: 'Completed'
  },
  {
    id: 2,
    vehicle: 'Mercedes-Benz C-Class',
    plate: 'LEB-1842',
    customer: 'Usman Khalid',
    activity: 'Home Delivery',
    date: '11 Dec 2026',
    status: 'Out for Delivery'
  },
  {
    id: 3,
    vehicle: 'BMW 5 Series',
    plate: 'LEC-7310',
    customer: 'Sara Malik',
    activity: 'Vehicle Return',
    date: '10 Dec 2026',
    status: 'Inspection'
  },
  {
    id: 4,
    vehicle: 'Range Rover Sport',
    plate: 'LED-5091',
    customer: 'Hamza Ali',
    activity: 'Home Delivery',
    date: '10 Dec 2026',
    status: 'Assigned'
  },
  {
    id: 5,
    vehicle: 'Audi A4',
    plate: 'LEE-2240',
    customer: 'Ayesha Noor',
    activity: 'Vehicle Return',
    date: '09 Dec 2026',
    status: 'Completed'
  }
];

function Operations() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredOperations = operationsData.filter((item) => {
    const matchesSearch =
      `${item.vehicle} ${item.customer} ${item.plate} ${item.activity}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="operations-page">

          {/* Page Heading */}
          <section className="operations-heading">
            <div>
              <p className="operations-eyebrow">
                DRIVEease / MANAGEMENT
              </p>

              <h1>
                Vehicle <span>Operations</span>
              </h1>

              <p className="operations-description">
                Monitor vehicle handovers, returns, inspections
                and delivery progress from one place.
              </p>
            </div>

            <div className="operations-heading-icon">
              <ClipboardList size={30} />
            </div>
          </section>

          {/* Overview Cards */}
          <section className="operations-stats">

            <div className="operation-stat-card blue-card">
              <div className="operation-stat-top">
                <span>Total Activities</span>
                <div className="operation-icon">
                  <ClipboardList size={21} />
                </div>
              </div>

              <h2>{operationsData.length}</h2>
              <p>Recorded operations</p>
              <ArrowUpRight className="operation-card-arrow" size={19} />
            </div>

            <div className="operation-stat-card cyan-card">
              <div className="operation-stat-top">
                <span>Completed</span>
                <div className="operation-icon">
                  <CheckCircle2 size={21} />
                </div>
              </div>

              <h2>
                {operationsData.filter(
                  (item) => item.status === 'Completed'
                ).length}
              </h2>
              <p>Successfully completed</p>
              <ArrowUpRight className="operation-card-arrow" size={19} />
            </div>

            <div className="operation-stat-card purple-card">
              <div className="operation-stat-top">
                <span>In Progress</span>
                <div className="operation-icon">
                  <Truck size={21} />
                </div>
              </div>

              <h2>
                {operationsData.filter(
                  (item) =>
                    item.status === 'Assigned' ||
                    item.status === 'Out for Delivery'
                ).length}
              </h2>
              <p>Delivery activities</p>
              <ArrowUpRight className="operation-card-arrow" size={19} />
            </div>

            <div className="operation-stat-card orange-card">
              <div className="operation-stat-top">
                <span>Inspections</span>
                <div className="operation-icon">
                  <ShieldCheck size={21} />
                </div>
              </div>

              <h2>
                {operationsData.filter(
                  (item) => item.status === 'Inspection'
                ).length}
              </h2>
              <p>Pending vehicle checks</p>
              <ArrowUpRight className="operation-card-arrow" size={19} />
            </div>

          </section>

          {/* Quick Operation Categories */}
          <section className="operation-categories">
            <div className="operation-section-heading">
              <div>
                <p className="operations-eyebrow">WORKFLOW</p>
                <h2>Operation Categories</h2>
              </div>
              <span>Daily management</span>
            </div>

            <div className="operation-category-grid">

              <div className="operation-category-card">
                <div className="category-icon handover-icon">
                  <CarFront size={23} />
                </div>
                <div>
                  <h3>Vehicle Handover</h3>
                  <p>Record vehicle collection and handover.</p>
                </div>
                <span className="category-number">01</span>
              </div>

              <div className="operation-category-card">
                <div className="category-icon return-icon">
                  <RotateCcw size={23} />
                </div>
                <div>
                  <h3>Vehicle Returns</h3>
                  <p>Monitor returned vehicles and their condition.</p>
                </div>
                <span className="category-number">02</span>
              </div>

              <div className="operation-category-card">
                <div className="category-icon inspection-icon">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <h3>Vehicle Inspection</h3>
                  <p>Review damage, fuel level and vehicle condition.</p>
                </div>
                <span className="category-number">03</span>
              </div>

              <div className="operation-category-card">
                <div className="category-icon delivery-icon">
                  <Truck size={23} />
                </div>
                <div>
                  <h3>Home Deliveries</h3>
                  <p>Track delivery progress for customer bookings.</p>
                </div>
                <span className="category-number">04</span>
              </div>

            </div>
          </section>

          {/* Activity Table */}
          <section className="operations-activity">
            <div className="operation-section-heading">
              <div>
                <p className="operations-eyebrow">LIVE OVERVIEW</p>
                <h2>Recent Operations</h2>
              </div>

              <div className="operations-live-label">
                <span></span>
                Activity Monitor
              </div>
            </div>

            <div className="operations-toolbar">
              <div className="operations-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search vehicle, customer or plate..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="All">All Activities</option>
                <option value="Completed">Completed</option>
                <option value="Assigned">Assigned</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Inspection">Inspection</option>
              </select>
            </div>

            <div className="operations-table-wrapper">
              <table className="operations-table">
                <thead>
                  <tr>
                    <th>Vehicle</th>
                    <th>Customer</th>
                    <th>Activity</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOperations.length > 0 ? (
                    filteredOperations.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="operation-vehicle">
                            <div className="vehicle-mini-icon">
                              <CarFront size={20} />
                            </div>
                            <div>
                              <strong>{item.vehicle}</strong>
                              <span>{item.plate}</span>
                            </div>
                          </div>
                        </td>

                        <td>{item.customer}</td>

                        <td>
                          <span className="operation-activity-type">
                            {item.activity}
                          </span>
                        </td>

                        <td>
                          <span className="operation-date">
                            {item.date}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`operation-status ${item.status
                              .toLowerCase()
                              .replaceAll(' ', '-')}`}
                          >
                            {item.status === 'Completed' && (
                              <CheckCircle2 size={14} />
                            )}
                            {item.status === 'Inspection' && (
                              <AlertTriangle size={14} />
                            )}
                            {(item.status === 'Assigned' ||
                              item.status === 'Out for Delivery') && (
                              <Clock3 size={14} />
                            )}
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="operations-no-results">
                        No matching operations found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="operations-table-footer">
              <span>
                Showing {filteredOperations.length} of {operationsData.length} activities
              </span>
              <span>
                <MapPin size={14} /> DriveEase Operations
              </span>
            </div>
          </section>

          <p className="operations-demo-note">
            <CalendarCheck size={15} />
            These are sample records for the frontend preview.
            Database integration will come later.
          </p>

        </div>
      </main>
    </div>
  );
}

export default Operations;
