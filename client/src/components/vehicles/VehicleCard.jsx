
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VehicleCard.css";

function VehicleCard({ vehicle }) {
  const [favorite, setFavorite] = useState(false);
  const navigate = useNavigate();

  return (
    <article className="vehicle-card">
      <div className="vehicle-image-wrap">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="vehicle-image"
        />

        <span className="availability-badge">
          <span className="availability-dot"></span>
          {vehicle.availability || "Available"}
        </span>

        <button
          className={`favorite-btn ${favorite ? "active" : ""}`}
          onClick={() => setFavorite(!favorite)}
          aria-label="Add to favorites"
        >
          {favorite ? "♥" : "♡"}
        </button>

        <span className="vehicle-category">
          {vehicle.category}
        </span>
      </div>

      <div className="vehicle-card-content">
        <div className="vehicle-title-row">
          <div>
            <p className="vehicle-brand">{vehicle.brand}</p>
            <h3>{vehicle.name}</h3>
          </div>
        </div>

        <div className="vehicle-specs">
          <span>♟ {vehicle.seats || "N/A"} Seats</span>
          <span>⚙ {vehicle.transmission || "N/A"}</span>
          <span>⛽ {vehicle.fuel || "N/A"}</span>
        </div>

        <div className="vehicle-card-bottom">
          <div className="vehicle-price">
            <strong>
              PKR {Number(vehicle.price || 0).toLocaleString("en-PK")}
            </strong>
            <span>/ day</span>
          </div>

          <button
            className="view-details-btn"
            onClick={() => navigate(`/vehicles/${vehicle.id}`)}
          >
            View Details →
          </button>
        </div>
      </div>
    </article>
  );
}

export default VehicleCard;
