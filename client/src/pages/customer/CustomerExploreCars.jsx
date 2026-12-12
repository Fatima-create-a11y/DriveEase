import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, CarFront, ArrowRight } from "lucide-react";
import { vehicles } from "../../data/vehicles";
import "./CustomerExploreCars.css";

function CustomerExploreCars() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");

  let filteredVehicles = vehicles.filter((vehicle) =>
    `${vehicle.name} ${vehicle.brand}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (sort === "low") {
    filteredVehicles = [...filteredVehicles].sort(
      (a, b) => a.price - b.price
    );
  } else if (sort === "high") {
    filteredVehicles = [...filteredVehicles].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <section className="customer-explore">
      <div className="explore-heading">
        <span className="explore-tag">DRIVEEASE COLLECTION</span>
        <h1>Find Your <span>Perfect Drive.</span></h1>
        <p>Explore our premium collection and choose your next journey.</p>
      </div>

      <div className="explore-toolbar">
        <div className="explore-search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search cars or brands..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="explore-sort">
          <SlidersHorizontal size={18} />
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="popular">Popularity</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="customer-vehicle-grid">
        {filteredVehicles.length > 0 ? (
          filteredVehicles.map((vehicle) => (
            <article className="customer-vehicle-card" key={vehicle.id}>
              <div className="customer-vehicle-image">
                <img src={vehicle.image} alt={vehicle.name} />
                <span>{vehicle.category}</span>
              </div>

              <div className="customer-vehicle-info">
                <p>{vehicle.brand}</p>
                <h3>{vehicle.name}</h3>

                <div className="customer-vehicle-specs">
                  <span>{vehicle.seats} Seats</span>
                  <span>{vehicle.transmission}</span>
                  <span>{vehicle.fuel}</span>
                </div>

                <div className="customer-vehicle-bottom">
                  <div>
                    <strong>
                      PKR {vehicle.price.toLocaleString()}
                    </strong>
                    <small>/ day</small>
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/booking?vehicleId=${vehicle.id}`)
                    }
                  >
                    Book Now <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="explore-empty">
            <CarFront size={35} />
            <h3>No vehicles found</h3>
            <p>Try searching with another car name or brand.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default CustomerExploreCars;