import {
  calculatePricing,
  HOME_DELIVERY_CHARGE,
  FUEL_SERVICE_CHARGE,
} from "../../services/bookingService";
import "./PriceSummary.css";

const formatPKR = (amount) => `PKR ${Number(amount || 0).toLocaleString()}`;

function PriceSummary({ dailyPrice, rentalDays, homeDelivery, fuelService }) {
  const pricing = calculatePricing({
    dailyPrice,
    rentalDays,
    homeDelivery,
    fuelService,
  });

  return (
    <div className="price-summary">
      <h3>Price Summary</h3>

      <div className="price-row">
        <span>Daily price</span>
        <span>{formatPKR(dailyPrice)}</span>
      </div>
      <div className="price-row">
        <span>Rental days</span>
        <span>{rentalDays}</span>
      </div>
      <div className="price-row">
        <span>Base rental cost</span>
        <span>{formatPKR(pricing.baseRentalCost)}</span>
      </div>
      <div className="price-row">
        <span>Home delivery</span>
        <span>{formatPKR(homeDelivery ? HOME_DELIVERY_CHARGE : 0)}</span>
      </div>
      <div className="price-row">
        <span>Fuel service</span>
        <span>{formatPKR(fuelService ? FUEL_SERVICE_CHARGE : 0)}</span>
      </div>

      <div className="price-row price-total">
        <span>Total</span>
        <span>{formatPKR(pricing.totalAmount)}</span>
      </div>
    </div>
  );
}

export default PriceSummary;