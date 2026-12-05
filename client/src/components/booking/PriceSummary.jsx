import "./PriceSummary.css";

export const DELIVERY_CHARGE = 2000;
export const FUEL_CHARGE = 1500;

export const calcPrice = (dailyPrice = 0, days = 0, delivery, fuel) => {
  const base = dailyPrice * days;
  const deliveryCharge = delivery ? DELIVERY_CHARGE : 0;
  const fuelCharge = fuel ? FUEL_CHARGE : 0;
  return { base, deliveryCharge, fuelCharge, total: base + deliveryCharge + fuelCharge };
};

const pkr = (n) => `PKR ${n.toLocaleString()}`;

export default function PriceSummary({ dailyPrice, days, delivery, fuel }) {
  const p = calcPrice(dailyPrice, days, delivery, fuel);
  return (
    <div className="price-summary">
      <h3>Price Summary</h3>
      <div><span>Daily price</span><span>{pkr(dailyPrice || 0)}</span></div>
      <div><span>Rental days</span><span>{days}</span></div>
      <div><span>Base rental</span><span>{pkr(p.base)}</span></div>
      <div><span>Home delivery</span><span>{pkr(p.deliveryCharge)}</span></div>
      <div><span>Fuel service</span><span>{pkr(p.fuelCharge)}</span></div>
      <div className="total"><span>Total</span><span>{pkr(p.total)}</span></div>
    </div>
  );
}