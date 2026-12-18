
import { useEffect, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  Check,
  RotateCcw,
} from "lucide-react";

import VehicleNavbar from "../../components/vehicles/VehicleNavbar";
import { getVehicles } from "../../services/vehicleInventoryService";
import VehicleCard from "../../components/vehicles/VehicleCard";
import "./VehicleCatalogue.css";

function VehicleCatalogue({
  embedded = false,
  onSelectVehicle,
  initialSearch = "",
}) {
  const [vehicles, setVehicles] = useState(() => getVehicles());
  const [search, setSearch] = useState(initialSearch);
  const [brands, setBrands] = useState([]);
  const [transmission, setTransmission] = useState("All");
  const [seats, setSeats] = useState("All");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [sort, setSort] = useState("popular");
  const [filtersOpen, setFiltersOpen] = useState(false);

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

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    if (!filtersOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setFiltersOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [filtersOpen]);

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
    setBrands([]);
    setTransmission("All");
    setSeats("All");
    setMaxPrice(50000);
  }

  function clearAll() {
    setSearch("");
    clearFilters();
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

  const activeFilterCount =
    brands.length +
    (transmission !== "All" ? 1 : 0) +
    (seats !== "All" ? 1 : 0) +
    (maxPrice < 50000 ? 1 : 0);

  return (
    <main className={`catalogue-page ${embedded ? "catalogue-embedded" : ""}`}>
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

          <div className="hero-lines" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <section className="catalogue-content" id="catalogue-content">
        <div className="vehicle-results">
          <div className="catalogue-section-heading">
            <div>
              <span className="catalogue-eyebrow">THE DRIVE COLLECTION</span>
              <h2>Explore Our Cars</h2>
              <p>Choose the vehicle that matches your journey.</p>
            </div>

            <span className="catalogue-result-count">
              {filteredVehicles.length} vehicles
            </span>
          </div>

          <div className="catalogue-toolbar">
            <div className="vehicle-search-wrapper">
              <Search size={19} />
              <input
                className="vehicle-search"
                type="search"
                placeholder="Search by car or brand..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  className="clear-search-button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <button
              type="button"
              className={`open-filters-button ${
                activeFilterCount > 0 ? "has-active-filters" : ""
              }`}
              onClick={() => setFiltersOpen(true)}
            >
              <SlidersHorizontal size={18} />
              Filters
              {activeFilterCount > 0 && (
                <span className="filter-count">{activeFilterCount}</span>
              )}
            </button>

            <select
              className="vehicle-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort vehicles"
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
              <div className="no-results">
                <Search size={34} />
                <h3>No vehicles found</h3>
                <p>Try changing your search or filter settings.</p>
                <button type="button" onClick={clearAll}>
                  Clear Search and Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {filtersOpen && (
        <div
          className="filter-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setFiltersOpen(false);
            }
          }}
        >
          <aside
            className="filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-drawer-title"
          >
            <div className="filter-drawer-header">
              <div>
                <span className="catalogue-eyebrow">REFINE YOUR SEARCH</span>
                <h2 id="filter-drawer-title">Filters</h2>
              </div>

              <button
                type="button"
                className="filter-close-button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={21} />
              </button>
            </div>

            <div className="filter-drawer-body">
              <div className="filter-group">
                <h3>Brand</h3>

                <div className="filter-options">
                  {brandList.map((brand) => (
                    <label key={brand} className="filter-option">
                      <input
                        type="checkbox"
                        checked={brands.includes(brand)}
                        onChange={() => handleBrandChange(brand)}
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h3>Transmission</h3>

                <div className="filter-options">
                  {["All", "Automatic", "Manual"].map((item) => (
                    <label key={item} className="filter-option">
                      <input
                        type="radio"
                        name="transmission"
                        checked={transmission === item}
                        onChange={() => setTransmission(item)}
                      />
                      <span>{item === "All" ? "All transmissions" : item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h3>Seating Capacity</h3>

                <div className="filter-options">
                  {["All", "2", "4", "5"].map((item) => (
                    <label key={item} className="filter-option">
                      <input
                        type="radio"
                        name="seats"
                        checked={seats === item}
                        onChange={() => setSeats(item)}
                      />
                      <span>
                        {item === "All" ? "All seats" : `${item}+ Seater`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <div className="filter-price-heading">
                  <h3>Maximum Price</h3>
                  <strong>PKR {maxPrice.toLocaleString()}</strong>
                </div>

                <input
                  className="price-slider"
                  type="range"
                  min="5000"
                  max="50000"
                  step="1000"
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(Number(event.target.value))
                  }
                />

                <div className="price-labels">
                  <span>PKR 5,000</span>
                  <span>PKR 50,000</span>
                </div>
              </div>
            </div>

            <div className="filter-drawer-footer">
              <button
                type="button"
                className="clear-filters-btn"
                onClick={clearFilters}
              >
                <RotateCcw size={16} />
                Reset Filters
              </button>

              <button
                type="button"
                className="apply-filters-btn"
                onClick={() => setFiltersOpen(false)}
              >
                <Check size={17} />
                Show {filteredVehicles.length} Cars
              </button>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

export default VehicleCatalogue;
