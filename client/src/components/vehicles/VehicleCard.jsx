import "./VehicleCard.css";

function VehicleCard({ vehicle }) {
  return (
    <div className="vehicle-card">
      <img
        src={vehicle.image}
        alt={vehicle.name}
        className="vehicle-image"
      />

      <div className="vehicle-card-content">
        <h3>{vehicle.name}</h3>

        <p>{vehicle.category}</p>

        <h4>
          PKR {vehicle.price.toLocaleString()} / Day
        </h4>

        <div className="vehicle-info">
          <span>{vehicle.seats} Seats</span>
          <span>{vehicle.transmission}</span>
        </div>

        <button className="view-details-btn">
          View Details
        </button>
      </div>
    </div>
  );
}

export default VehicleCard;