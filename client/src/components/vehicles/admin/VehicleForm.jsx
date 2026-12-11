
import React, { useState } from "react";
import "./VehicleForm.css";

function VehicleForm({ vehicle, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: vehicle?.name || "",
    brand: vehicle?.brand || "",
    registrationNumber: vehicle?.registrationNumber || "",
    category: vehicle?.category || "Sedan",
    price: vehicle?.price || "",
    transmission: vehicle?.transmission || "Automatic",
    seats: vehicle?.seats || 5,
    fuel: vehicle?.fuel || "Petrol",
    image: vehicle?.image || "",
    lastServiceDate: vehicle?.lastServiceDate || "",
    description: vehicle?.description || "",
    availability: vehicle?.availability || "Available",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      ...formData,
      price: Number(formData.price),
      seats: Number(formData.seats),
    });
  };

  return (
    <div className="vehicle-form-overlay">
      <form className="vehicle-form" onSubmit={handleSubmit}>
        <div className="vehicle-form-heading">
          <div>
            <span>DRIVEEASE ADMIN</span>
            <h2>{vehicle ? "Edit Vehicle" : "Add New Vehicle"}</h2>
            <p>Enter the vehicle information below.</p>
          </div>

          <button
            type="button"
            className="vehicle-form-close"
            onClick={onCancel}
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        {/* BASIC INFORMATION */}
        <div className="vehicle-form-section">
          <h3>Basic Information</h3>

          <div className="vehicle-form-grid">
            <div className="vehicle-form-field">
              <label htmlFor="vehicle-name">Vehicle Name</label>
              <input
                id="vehicle-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Porsche 911"
                required
              />
            </div>

            <div className="vehicle-form-field">
              <label htmlFor="vehicle-brand">Brand</label>
              <input
                id="vehicle-brand"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="e.g. Porsche"
                required
              />
            </div>

            <div className="vehicle-form-field">
              <label htmlFor="vehicle-registration">
                Registration Number
              </label>
              <input
                id="vehicle-registration"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                placeholder="e.g. ABC-123"
              />
            </div>

            <div className="vehicle-form-field">
              <label htmlFor="vehicle-category">Category</label>
              <select
                id="vehicle-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Sports">Sports</option>
                <option value="Luxury">Luxury</option>
                <option value="Hatchback">Hatchback</option>
              </select>
            </div>
          </div>
        </div>

        {/* VEHICLE SPECIFICATIONS */}
        <div className="vehicle-form-section">
          <h3>Vehicle Specifications</h3>

          <div className="vehicle-form-grid">
            <div className="vehicle-form-field">
              <label htmlFor="vehicle-transmission">
                Transmission
              </label>
              <select
                id="vehicle-transmission"
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
              >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div className="vehicle-form-field">
              <label htmlFor="vehicle-seats">Seats</label>
              <input
                id="vehicle-seats"
                type="number"
                name="seats"
                value={formData.seats}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            <div className="vehicle-form-field">
              <label htmlFor="vehicle-fuel">Fuel Type</label>
              <select
                id="vehicle-fuel"
                name="fuel"
                value={formData.fuel}
                onChange={handleChange}
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>
            </div>

            <div className="vehicle-form-field">
              <label htmlFor="vehicle-price">Daily Price (PKR)</label>
              <input
                id="vehicle-price"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="1"
                placeholder="Enter daily rental price"
                required
              />
            </div>
          </div>
        </div>

        {/* VEHICLE CONDITION AND IMAGE */}
        <div className="vehicle-form-section">
          <h3>Vehicle Details</h3>

          <div className="vehicle-form-grid">
            <div className="vehicle-form-field">
              <label htmlFor="vehicle-image">Vehicle Image Path</label>
              <input
                id="vehicle-image"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="/images/cars/car-name.jpg"
              />
            </div>

            <div className="vehicle-form-field">
              <label htmlFor="vehicle-service-date">
                Last Service Date
              </label>
              <input
                id="vehicle-service-date"
                type="date"
                name="lastServiceDate"
                value={formData.lastServiceDate}
                onChange={handleChange}
              />
            </div>

            <div className="vehicle-form-field">
              <label htmlFor="vehicle-availability">Availability</label>
              <select
                id="vehicle-availability"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Rented">Rented</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          <div className="vehicle-form-field vehicle-description-field">
            <label htmlFor="vehicle-description">Description</label>
            <textarea
              id="vehicle-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter vehicle description..."
              rows="4"
            />
          </div>
        </div>

        {/* FORM ACTIONS */}
        <div className="vehicle-form-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>

          <button type="submit">
            {vehicle ? "Update Vehicle" : "Save Vehicle"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default VehicleForm;
