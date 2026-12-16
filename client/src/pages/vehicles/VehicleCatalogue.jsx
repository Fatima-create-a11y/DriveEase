
import VehicleNavbar from "../../components/vehicles/VehicleNavbar";
import { useEffect, useState } from "react";
import { getVehicles } from "../../services/vehicleInventoryService";
import VehicleCard from "../../components/vehicles/VehicleCard";
import "./VehicleCatalogue.css";

function VehicleCatalogue({ embedded = false, onSelectVehicle }) {
  const [vehicles, setVehicles] = useState(() => getVehicles());

  useEffect(() => {
    const refreshVehicles = () => {
      setVehicles(getVehicles());
    };

    window.addEventListener("driveeaseInventoryUpdated", refreshVehicles);
    window.addEventListener("storage", refreshVehicles);

    return () => {
      window.removeEventListener("driveeaseInventoryUpdated", refreshVehicles);
      window.removeEventListener("storage", refreshVehicles);
    };
  }, []);

  const [search, setSearch] = useState("");
  const [brands, setBrands] = useState([]);
  const [transmission, setTransmission] = useState("All");
  const [seats, setSeats] = useState("All");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [sort, setSort] = useState("popular");

  const brandList = [
    ...new Set(
      vehicles
        .filter((car) => car.availability === "Available")
        .map((car) => car.brand)
    ),
  ];

  function handleBrandChange(brand) {
    setBrands((previous) =>
      previous.includes(brand)
        ? previous.filter((item) => item !== brand)
        : [...previous, brand]
    );
  }

  function clearFilters() {
    setSearch("");
    setBrands([]);
    setTransmission("All");
    setSeats("All");
    setMaxPrice(50000);
    setSort("popular");
  }

  let filteredVehicles = vehicles.filter((vehicle) => {
    if (vehicle.availability !== "Available") return false;
    const matchesSearch =
      vehicle.name.toLowerCase().includes(search.toLowerCase()) ||
      vehicle.brand.toLowerCase().includes(search.toLowerCase());

    const matchesBrand =
      brands.length === 0 || brands.includes(vehicle.brand);

    const matchesTransmission =
      transmission === "All" ||
      vehicle.transmission === transmission;

    const matchesSeats =
      seats === "All" || vehicle.seats === Number(seats);

    const matchesPrice = vehicle.price <= maxPrice;

    return (
      matchesSearch &&
      matchesBrand &&
      matchesTransmission &&
      matchesSeats &&
      matchesPrice
    );
  });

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
    <main className="catalogue-page">
      {!embedded && <VehicleNavbar />}
      <section className="catalogue-hero">
        <div className="hero-content">
          <span className="hero-tag">OUR FLEET</span>
          <h1>
            Find Your <span>Perfect Drive</span>
          </h1>
          <p>
            Explore our premium collection of luxury and performance vehicles.
          </p>
          <div className="hero-lines">▰ ▰ ▰ ▰ ▰</div>
        </div>
      </section>

      <section className="catalogue-content" id="catalogue-content">
        <aside className="filter-sidebar">
          <h2>⚙ Filters</h2>

          <div className="filter-group">
            <h3>Brand</h3>
            {brandList.map((brand) => (
              <label key={brand} className="filter-option">
                <input
                  type="checkbox"
                  checked={brands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                />
                {brand}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h3>Transmission</h3>
            {["Automatic", "Manual"].map((item) => (
              <label key={item} className="filter-option">
                <input
                  type="radio"
                  name="transmission"
                  checked={transmission === item}
                  onChange={() => setTransmission(item)}
                />
                {item}
              </label>
            ))}
            <label className="filter-option">
              <input
                type="radio"
                name="transmission"
                checked={transmission === "All"}
                onChange={() => setTransmission("All")}
              />
              All
            </label>
          </div>

          <div className="filter-group">
            <h3>Seats</h3>
            {["2", "4", "5"].map((item) => (
              <label key={item} className="filter-option">
                <input
                  type="radio"
                  name="seats"
                  checked={seats === item}
                  onChange={() => setSeats(item)}
                />
                {item}+ Seater
              </label>
            ))}
            <label className="filter-option">
              <input
                type="radio"
                name="seats"
                checked={seats === "All"}
                onChange={() => setSeats("All")}
              />
              All Seats
            </label>
          </div>

          <div className="filter-group">
            <h3>Price Range</h3>
            <input
              className="price-slider"
              type="range"
              min="5000"
              max="50000"
              step="1000"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
            />
            <div className="price-labels">
              <span>PKR 5,000</span>
              <span>PKR {maxPrice.toLocaleString()}</span>
            </div>
          </div>

          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </aside>

        <div className="vehicle-results">
          <div className="catalogue-toolbar">
            <input
              className="vehicle-search"
              type="search"
              placeholder="⌕  Search for a car..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              className="vehicle-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="popular">Sort: Popularity</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          <div className="vehicle-grid">
            {filteredVehicles.length > 0 ? (
              filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  onViewDetails={embedded ? onSelectVehicle : undefined}
                />
              ))
            ) : (
              <p className="no-results">
                No vehicles found. Try changing your filters.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default VehicleCatalogue;
