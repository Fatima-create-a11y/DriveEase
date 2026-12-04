
import { useState } from "react";
import { vehicles } from "../../data/vehicles";
import VehicleCard from "../../components/vehicles/VehicleCard";
import "./VehicleCatalogue.css";

function VehicleCatalogue() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [seats, setSeats] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("default");

  // Search and filter vehicles
  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch =
      vehicle.name.toLowerCase().includes(search.toLowerCase()) ||
      vehicle.brand.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || vehicle.category === category;

    const matchesTransmission =
      transmission === "All" ||
      vehicle.transmission === transmission;

    const matchesSeats =
      seats === "All" || vehicle.seats === Number(seats);

    const matchesPrice =
      maxPrice === "" || vehicle.price <= Number(maxPrice);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesTransmission &&
      matchesSeats &&
      matchesPrice
    );
  });

  // Sort vehicles by price
  if (sort === "low") {
    filteredVehicles.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredVehicles.sort((a, b) => b.price - a.price);
  }

  // Clear all filters
  function clearFilters() {
    setSearch("");
    setCategory("All");
    setTransmission("All");
    setSeats("All");
    setMaxPrice("");
    setSort("default");
  }

  return (
    <div className="catalogue-page">
      <div className="catalogue-heading">
        <h1>Our Premium Fleet</h1>
        <p>Find the perfect car for your next journey.</p>
      </div>

      <div className="catalogue-filters">
        <input
          type="text"
          placeholder="Search by car name or brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Sports">Sports</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Luxury">Luxury</option>
        </select>

        <select
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
        >
          <option value="All">All Transmissions</option>
          <option value="Automatic">Automatic</option>
          <option value="Manual">Manual</option>
        </select>

        <select
          value={seats}
          onChange={(e) => setSeats(e.target.value)}
        >
          <option value="All">All Seats</option>
          <option value="2">2 Seats</option>
          <option value="4">4 Seats</option>
          <option value="5">5 Seats</option>
        </select>

        <input
          type="number"
          placeholder="Maximum price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort by Price</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

        <button onClick={clearFilters}>
          Clear Filters
        </button>
      </div>

      <div className="vehicle-grid">
        {filteredVehicles.length > 0 ? (
          filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))
        ) : (
          <p className="no-results">
            No vehicles found. Try different filters.
          </p>
        )}
      </div>
    </div>
  );
}

export default VehicleCatalogue;
