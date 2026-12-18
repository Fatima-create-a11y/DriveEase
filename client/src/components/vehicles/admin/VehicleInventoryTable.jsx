
import React from "react";
import "./VehicleInventoryTable.css";

function VehicleInventoryTable({ vehicles, onEdit, onDelete }) {
  return (
    <div className="inventory-table-wrapper">
      <div className="inventory-table-heading">
        <div>
          <span className="inventory-table-eyebrow">
            FLEET MANAGEMENT
          </span>
          <h2>Vehicle Records</h2>
          <p>Manage and monitor your rental vehicles.</p>
        </div>

        <span className="inventory-total">
          {vehicles.length} Vehicles
        </span>
      </div>

      <div className="inventory-table-scroll">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Vehicle</th>
              <th>Registration</th>
              <th>Category</th>
              <th>Daily Rate</th>
              <th>Available Colours</th>
              <th>Reserved Colours</th>
              <th>Maintenance Colours</th>
              <th>Status</th>
              <th>Last Service</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {vehicles.length > 0 ? (
              vehicles.map((vehicle) => {
                const status = vehicle.availability || "Available";
                const statusClass = status.toLowerCase().replace(/\s+/g, "-");

                const registration =
                  vehicle.registrationNumber ||
                  vehicle.registration ||
                  "—";

                const lastService =
                  vehicle.lastServiceDate ||
                  vehicle.lastService ||
                  "—";

                const colors = vehicle.colors || [];
                const unavailableColors = vehicle.unavailableColors || [];
                const maintenanceColors = vehicle.maintenanceColors || [];
                const maintenanceAll = Boolean(vehicle.maintenanceAll);

                const availableColors = colors.filter(
                  (color) =>
                    !maintenanceAll &&
                    !unavailableColors.includes(color.name) &&
                    !maintenanceColors.includes(color.name)
                );

                const reservedColors = colors.filter(
                  (color) =>
                    !maintenanceAll &&
                    unavailableColors.includes(color.name) &&
                    !maintenanceColors.includes(color.name)
                );

                const vehicleMaintenanceColors = colors.filter(
                  (color) =>
                    maintenanceAll ||
                    maintenanceColors.includes(color.name)
                );

                return (
                  <tr key={vehicle.id}>
                    <td>
                      <div className="inventory-vehicle-info">
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="inventory-vehicle-image"
                        />
                        <div className="inventory-vehicle-details">
                          <strong>{vehicle.name}</strong>
                          <span>{vehicle.brand}</span>
                        </div>
                      </div>
                    </td>

                    <td className="inventory-registration">
                      {registration}
                    </td>

                    <td>
                      <span className="inventory-category">
                        {vehicle.category || "—"}
                      </span>
                    </td>

                    <td className="inventory-price">
                      PKR {Number(vehicle.price || 0).toLocaleString()}
                    </td>

                    {/* AVAILABLE COLOURS */}
                    <td>
                      <div className="inventory-colour-list">
                        {availableColors.length > 0 ? (
                          availableColors.map((color) => (
                            <span
                              key={color.name}
                              className="inventory-colour available-colour"
                            >
                              {color.name}
                            </span>
                          ))
                        ) : (
                          <span className="inventory-no-colour">None</span>
                        )}
                      </div>
                    </td>

                    {/* RESERVED COLOURS */}
                    <td>
                      <div className="inventory-colour-list">
                        {reservedColors.length > 0 ? (
                          reservedColors.map((color) => (
                            <span
                              key={color.name}
                              className="inventory-colour reserved-colour"
                            >
                              {color.name}
                            </span>
                          ))
                        ) : (
                          <span className="inventory-no-colour">None</span>
                        )}
                      </div>
                    </td>

                    {/* MAINTENANCE COLOURS */}
                    <td>
                      <div className="inventory-colour-list">
                        {vehicleMaintenanceColors.length > 0 ? (
                          vehicleMaintenanceColors.map((color) => (
                            <span
                              key={color.name}
                              className="inventory-colour maintenance-colour"
                            >
                              {color.name}
                            </span>
                          ))
                        ) : (
                          <span className="inventory-no-colour">None</span>
                        )}
                      </div>
                    </td>

                    {/* VEHICLE STATUS */}
                    <td>
                      <span className={`inventory-status ${statusClass}`}>
                        <span className="inventory-status-dot"></span>
                        {status}
                      </span>
                    </td>

                    <td className="inventory-service-date">
                      {lastService}
                    </td>

                    <td>
                      <div className="inventory-actions">
                        <button
                          type="button"
                          className="inventory-edit-btn"
                          onClick={() => onEdit(vehicle)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="inventory-delete-btn"
                          onClick={() => onDelete(vehicle.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="10" className="inventory-empty">
                  <div className="inventory-empty-content">
                    <strong>No Vehicles Found</strong>
                    <span>
                      Try changing your search or filter options.
                    </span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default VehicleInventoryTable;
