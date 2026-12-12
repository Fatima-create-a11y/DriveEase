
import { useEffect, useMemo, useState } from "react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";

import VehicleForm from "../../components/vehicles/admin/VehicleForm";
import VehicleInventoryTable from "../../components/vehicles/admin/VehicleInventoryTable";

import {
  getVehicles,
  addVehicle,
  updateVehicle,
  deleteVehicle,
  saveVehicles,
} from "../../services/vehicleInventoryService";

import "./VehicleInventory.css";

function VehicleInventory() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [showForm, setShowForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);

  // LOAD VEHICLES AND LISTEN FOR UPDATES
  useEffect(() => {
    const loadVehicles = () => {
      setVehicles(getVehicles());
    };

    loadVehicles();

    window.addEventListener(
      "driveeaseInventoryUpdated",
      loadVehicles
    );

    window.addEventListener("storage", loadVehicles);

    return () => {
      window.removeEventListener(
        "driveeaseInventoryUpdated",
        loadVehicles
      );

      window.removeEventListener("storage", loadVehicles);
    };
  }, []);

  // GET UNIQUE BRANDS
  const brands = [
    ...new Set(
      vehicles
        .map((vehicle) => vehicle.brand)
        .filter(Boolean)
    ),
  ];

  // FILTER AND SORT VEHICLES
  const filteredVehicles = useMemo(() => {
    let result = vehicles.filter((vehicle) => {
      const searchText = search.toLowerCase().trim();

      const vehicleName = (vehicle.name || "").toLowerCase();
      const vehicleBrand = (vehicle.brand || "").toLowerCase();

      const searchMatch =
        vehicleName.includes(searchText) ||
        vehicleBrand.includes(searchText);

      const brandMatch =
        brandFilter === "All" ||
        vehicle.brand === brandFilter;

      const categoryMatch =
        categoryFilter === "All" ||
        vehicle.category === categoryFilter;

      const statusMatch =
        statusFilter === "All" ||
        (vehicle.availability || "Available") === statusFilter;

      return (
        searchMatch &&
        brandMatch &&
        categoryMatch &&
        statusMatch
      );
    });

    if (sortOrder === "low-high") {
      result.sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0)
      );
    }

    if (sortOrder === "high-low") {
      result.sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0)
      );
    }

    return result;
  }, [
    vehicles,
    search,
    brandFilter,
    categoryFilter,
    statusFilter,
    sortOrder,
  ]);

  // INVENTORY STATISTICS
  const availableCount = vehicles.filter(
    (vehicle) => vehicle.availability === "Available"
  ).length;

  const rentedCount = vehicles.filter(
    (vehicle) => vehicle.availability === "Rented"
  ).length;

  const maintenanceCount = vehicles.filter(
    (vehicle) => vehicle.availability === "Maintenance"
  ).length;

  // ADD VEHICLE
  const handleAddClick = () => {
    setEditingVehicle(null);
    setShowForm(true);
  };

  // EDIT VEHICLE
  const handleEdit = (vehicle) => {
    setEditingVehicle(vehicle);
    setShowForm(true);
  };

  // SAVE VEHICLE
  const handleSave = (vehicleData) => {
    let updatedVehicles;

    if (editingVehicle) {
      updatedVehicles = updateVehicle(
        editingVehicle.id,
        vehicleData
      );
    } else {
      updatedVehicles = addVehicle(vehicleData);
    }

    setVehicles(updatedVehicles);
    setShowForm(false);
    setEditingVehicle(null);
  };

  // DELETE VEHICLE
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmed) return;

    const updatedVehicles = deleteVehicle(id);
    setVehicles(updatedVehicles);
  };

  // CHANGE VEHICLE STATUS
  const handleStatusChange = (id, newStatus) => {
    const updatedVehicles = vehicles.map((vehicle) =>
      Number(vehicle.id) === Number(id)
        ? { ...vehicle, availability: newStatus }
        : vehicle
    );

    saveVehicles(updatedVehicles);
    setVehicles(updatedVehicles);
  };

  // CLOSE FORM
  const handleCancel = () => {
    setShowForm(false);
    setEditingVehicle(null);
  };

  return (
    <div className="vehicle-inventory-layout">

      <AdminSidebar />

      <div className="vehicle-inventory-main">

        <AdminNavbar />

        <main className="vehicle-inventory-page">

          {/* PAGE HEADING */}
          <div className="inventory-page-heading">
            <div>
              <span className="inventory-eyebrow">
                DRIVEEASE ADMIN
              </span>

              <h1>Vehicle Inventory</h1>

              <p>
                Your fleet. Your control. Every detail in one place.
              </p>
            </div>

            <button
              type="button"
              className="inventory-add-button"
              onClick={handleAddClick}
            >
              <span>+</span> Add New Vehicle
            </button>
          </div>

          {/* INVENTORY STATISTICS */}
          <div className="inventory-stat-grid">

            <div className="inventory-stat-card total-card">
              <span className="inventory-stat-label">
                Total Vehicles
              </span>
              <strong>{vehicles.length}</strong>
              <small>All registered vehicles</small>
            </div>

            <div className="inventory-stat-card available-card">
              <span className="inventory-stat-label">
                Available
              </span>
              <strong>{availableCount}</strong>
              <small>Ready for booking</small>
            </div>

            <div className="inventory-stat-card rented-card">
              <span className="inventory-stat-label">
                Currently Rented
              </span>
              <strong>{rentedCount}</strong>
              <small>Vehicles on rental</small>
            </div>

            <div className="inventory-stat-card maintenance-card">
              <span className="inventory-stat-label">
                Under Maintenance
              </span>
              <strong>{maintenanceCount}</strong>
              <small>Vehicles being serviced</small>
            </div>

          </div>

          {/* SEARCH AND FILTERS */}
          <div className="inventory-filter-panel">

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search vehicles..."
              aria-label="Search vehicles"
            />

            <select
              value={brandFilter}
              onChange={(event) => setBrandFilter(event.target.value)}
              aria-label="Filter by brand"
            >
              <option value="All">All Brands</option>

              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(event.target.value)
              }
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Sports">Sports</option>
              <option value="Luxury">Luxury</option>
              <option value="Hatchback">Hatchback</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              aria-label="Filter by availability"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Reserved">Reserved</option>
              <option value="Rented">Rented</option>
              <option value="Maintenance">Maintenance</option>
            </select>

            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              aria-label="Sort by daily price"
            >
              <option value="default">Sort By Price</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>

          </div>

          {/* RESULTS HEADING */}
          <div className="inventory-results-heading">
            <div>
              <h2>Vehicle Inventory</h2>
              <p>Complete overview of your vehicles</p>
            </div>

            <span>
              Showing {filteredVehicles.length} of {vehicles.length} vehicles
            </span>
          </div>

          {/* VEHICLE TABLE */}
          <VehicleInventoryTable
            vehicles={filteredVehicles}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />

          {/* ADD / EDIT FORM */}
          {showForm && (
            <VehicleForm
              vehicle={editingVehicle}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          )}

        </main>
      </div>
    </div>
  );
}

export default VehicleInventory;
