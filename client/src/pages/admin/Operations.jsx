
import { useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  CarFront,
  Search,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";

import {
  getVehicles,
  setVehicleMaintenance,
  setVehicleColorMaintenance,
  clearVehicleMaintenance,
  clearVehicleColorMaintenance,
} from "../../services/vehicleInventoryService";

import "./Operations.css";

// Supports colour names stored as strings or as objects.
const getVehicleColors = (vehicle) => {
  const source =
    vehicle.colors ||
    vehicle.availableColors ||
    vehicle.variants ||
    [];

  if (!Array.isArray(source)) return [];

  return source
    .map((item) => {
      if (typeof item === "string") return item;

      if (item && typeof item === "object") {
        return item.name || item.color || item.colour || "";
      }

      return "";
    })
    .filter(Boolean);
};

const getColorStatus = (vehicle, color) => {
  if (vehicle.maintenanceAll) return "Maintenance";

  if ((vehicle.maintenanceColors || []).includes(color)) {
    return "Maintenance";
  }

  if ((vehicle.unavailableColors || []).includes(color)) {
    return "Reserved";
  }

  return "Available";
};

const getVehicleStatus = (vehicle) => {
  if (vehicle.availability === "Rented") return "Rented";
  if (vehicle.maintenanceAll) return "Maintenance";
  return vehicle.availability || "Available";
};

function Operations() {
  const [vehicles, setVehicles] = useState(() => getVehicles());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedActions, setSelectedActions] = useState({});

  const refreshVehicles = () => {
    setVehicles(getVehicles());
  };

  useEffect(() => {
    window.addEventListener("driveeaseInventoryUpdated", refreshVehicles);
    window.addEventListener("storage", refreshVehicles);

    return () => {
      window.removeEventListener(
        "driveeaseInventoryUpdated",
        refreshVehicles
      );
      window.removeEventListener("storage", refreshVehicles);
    };
  }, []);

  const stats = useMemo(() => {
    return {
      total: vehicles.length,
      available: vehicles.filter(
        (vehicle) => getVehicleStatus(vehicle) === "Available"
      ).length,
      reserved: vehicles.filter(
        (vehicle) => getVehicleStatus(vehicle) === "Reserved"
      ).length,
      rented: vehicles.filter(
        (vehicle) => getVehicleStatus(vehicle) === "Rented"
      ).length,
      maintenance: vehicles.filter(
        (vehicle) => getVehicleStatus(vehicle) === "Maintenance"
      ).length,
    };
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const name =
        vehicle.name ||
        vehicle.vehicleName ||
        vehicle.model ||
        "";

      const brand = vehicle.brand || "";
      const status = getVehicleStatus(vehicle);

      const matchesSearch =
        `${name} ${brand} ${vehicle.id}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [vehicles, search, filter]);

  const handleSelectionChange = (vehicleId, value) => {
    setSelectedActions((previous) => ({
      ...previous,
      [vehicleId]: value,
    }));
  };

  const handleStartMaintenance = (vehicle) => {
    const selected = selectedActions[vehicle.id] || "ALL";

    if (vehicle.availability === "Rented") {
      window.alert(
        "This vehicle is currently rented. Complete its return before sending it for maintenance."
      );
      return;
    }

    if (selected === "ALL") {
      const confirmed = window.confirm(
        `Send the entire ${vehicle.name || vehicle.vehicleName || "vehicle"} for maintenance? All its colours will become unavailable.`
      );

      if (!confirmed) return;

      setVehicleMaintenance(vehicle.id);
    } else {
      const confirmed = window.confirm(
        `Send the ${selected} colour for maintenance?`
      );

      if (!confirmed) return;

      setVehicleColorMaintenance(vehicle.id, selected);
    }

    refreshVehicles();
  };

  const handleClearMaintenance = (vehicle, color = null) => {
    const vehicleName =
      vehicle.name || vehicle.vehicleName || "this vehicle";

    const message = color
      ? `Clear maintenance for the ${color} colour of ${vehicleName}?`
      : `Clear all maintenance restrictions for ${vehicleName}?`;

    if (!window.confirm(message)) return;

    if (color) {
      clearVehicleColorMaintenance(vehicle.id, color);
    } else {
      clearVehicleMaintenance(vehicle.id);
    }

    refreshVehicles();
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-main">
        <AdminNavbar />

        <div className="operations-page">
          <section className="operations-heading">
            <div>
              <p className="operations-eyebrow">
                DRIVEease / FLEET MANAGEMENT
              </p>

              <h1>
                Vehicle <span>Operations</span>
              </h1>

              <p className="operations-description">
                Monitor the complete fleet and manage vehicle
                inspections, maintenance and availability.
              </p>
            </div>

            <div className="operations-heading-icon">
              <ClipboardList size={30} />
            </div>
          </section>

          <section className="operations-stats">
            <div className="operation-stat-card blue-card">
              <div className="operation-stat-top">
                <span>Total Vehicles</span>
                <div className="operation-icon">
                  <CarFront size={21} />
                </div>
              </div>
              <h2>{stats.total}</h2>
              <p>Registered fleet vehicles</p>
            </div>

            <div className="operation-stat-card cyan-card">
              <div className="operation-stat-top">
                <span>Available</span>
                <div className="operation-icon">
                  <CheckCircle2 size={21} />
                </div>
              </div>
              <h2>{stats.available}</h2>
              <p>Ready for customers</p>
            </div>

            <div className="operation-stat-card purple-card">
              <div className="operation-stat-top">
                <span>Reserved</span>
                <div className="operation-icon">
                  <ClipboardList size={21} />
                </div>
              </div>
              <h2>{stats.reserved}</h2>
              <p>Unavailable due to bookings</p>
            </div>

            <div className="operation-stat-card orange-card">
              <div className="operation-stat-top">
                <span>Maintenance</span>
                <div className="operation-icon">
                  <Wrench size={21} />
                </div>
              </div>
              <h2>{stats.maintenance}</h2>
              <p>Vehicles under maintenance</p>
            </div>
          </section>

          <section className="operations-activity">
            <div className="operation-section-heading">
              <div>
                <p className="operations-eyebrow">LIVE FLEET DATA</p>
                <h2>Fleet Maintenance</h2>
              </div>

              <button
                type="button"
                className="operations-refresh-button"
                onClick={refreshVehicles}
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>

            <p className="operations-fleet-description">
              All registered vehicles are listed below. Select an
              entire vehicle or one colour to send it for maintenance.
              Clearing maintenance restores availability only where
              there is no active booking restriction.
            </p>

            <div className="operations-toolbar">
              <div className="operations-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search vehicle or brand..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="All">All Vehicles</option>
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Rented">Rented</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>

            <div className="operations-table-wrapper">
              <table className="operations-table fleet-operations-table">
                <thead>
                  <tr>
                    <th>Vehicle</th>
                    <th>Overall Status</th>
                    <th>Colour Availability</th>
                    <th>Maintenance Controls</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredVehicles.length > 0 ? (
                    filteredVehicles.map((vehicle) => {
                      const vehicleName =
                        vehicle.name ||
                        vehicle.vehicleName ||
                        vehicle.model ||
                        `Vehicle ${vehicle.id}`;

                      const colors = getVehicleColors(vehicle);
                      const status = getVehicleStatus(vehicle);
                      const maintenanceColors =
                        vehicle.maintenanceColors || [];

                      const hasMaintenance =
                        Boolean(vehicle.maintenanceAll) ||
                        maintenanceColors.length > 0;

                      const selected =
                        selectedActions[vehicle.id] || "ALL";

                      return (
                        <tr key={vehicle.id}>
                          <td>
                            <div className="operation-vehicle">
                              <div className="vehicle-mini-icon">
                                <CarFront size={20} />
                              </div>

                              <div>
                                <strong>{vehicleName}</strong>
                                <span>
                                  {vehicle.brand || "DriveEase Fleet"}
                                  {" · ID: "}
                                  {vehicle.id}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td>
                            <span
                              className={`fleet-status-pill ${status
                                .toLowerCase()
                                .replaceAll(" ", "-")}`}
                            >
                              {status === "Maintenance" && (
                                <Wrench size={13} />
                              )}
                              {status === "Available" && (
                                <CheckCircle2 size={13} />
                              )}
                              {status === "Rented" && (
                                <AlertTriangle size={13} />
                              )}
                              {status === "Reserved" && (
                                <ShieldCheck size={13} />
                              )}
                              {status}
                            </span>
                          </td>

                          <td>
                            <div className="fleet-colour-list">
                              {colors.length > 0 ? (
                                colors.map((color) => {
                                  const colorStatus =
                                    getColorStatus(vehicle, color);

                                  return (
                                    <div
                                      className="fleet-colour-item"
                                      key={color}
                                    >
                                      <span>{color}</span>
                                      <span
                                        className={`fleet-colour-status ${colorStatus
                                          .toLowerCase()
                                          .replaceAll(" ", "-")}`}
                                      >
                                        {colorStatus}
                                      </span>
                                    </div>
                                  );
                                })
                              ) : (
                                <span className="fleet-no-colours">
                                  No colour variants recorded
                                </span>
                              )}
                            </div>
                          </td>

                          <td>
                            <div className="fleet-maintenance-controls">
                              <select
                                value={selected}
                                onChange={(event) =>
                                  handleSelectionChange(
                                    vehicle.id,
                                    event.target.value
                                  )
                                }
                                disabled={
                                  vehicle.availability === "Rented" ||
                                  colors.length === 0
                                }
                              >
                                <option value="ALL">
                                  Entire vehicle
                                </option>

                                {colors.map((color) => (
                                  <option key={color} value={color}>
                                    {color} colour
                                  </option>
                                ))}
                              </select>

                              <button
                                type="button"
                                className="fleet-maintenance-button"
                                onClick={() =>
                                  handleStartMaintenance(vehicle)
                                }
                                disabled={
                                  vehicle.availability === "Rented" ||
                                  colors.length === 0
                                }
                              >
                                <Wrench size={14} />
                                Send to Maintenance
                              </button>

                              {hasMaintenance && (
                                <div className="fleet-clear-actions">
                                  {vehicle.maintenanceAll ? (
                                    <button
                                      type="button"
                                      className="fleet-clear-button"
                                      onClick={() =>
                                        handleClearMaintenance(vehicle)
                                      }
                                    >
                                      <RefreshCw size={13} />
                                      Clear All Maintenance
                                    </button>
                                  ) : (
                                    maintenanceColors.map((color) => (
                                      <button
                                        type="button"
                                        className="fleet-clear-button"
                                        key={color}
                                        onClick={() =>
                                          handleClearMaintenance(
                                            vehicle,
                                            color
                                          )
                                        }
                                      >
                                        <RefreshCw size={13} />
                                        Return {color}
                                      </button>
                                    ))
                                  )}
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="4" className="operations-no-results">
                        No matching vehicles found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="operations-table-footer">
              <span>
                Showing {filteredVehicles.length} of {vehicles.length} vehicles
              </span>
              <span>
                <ShieldCheck size={14} />
                Shared vehicle inventory
              </span>
            </div>
          </section>

          <div className="operations-maintenance-note">
            <AlertTriangle size={17} />
            <p>
              A rented vehicle cannot be sent for maintenance from this
              page. Record its return first. Maintenance restrictions
              and booking restrictions are tracked separately.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Operations;
