
import "./VehicleNavbar.css";

function VehicleNavbar() {
  return (
    <nav className="vehicle-navbar">
      <div className="vehicle-navbar-container">
        <a href="/" className="vehicle-navbar-logo">
          DRIVE<span>EASE</span>
        </a>

        <div className="vehicle-navbar-links">
          <a href="/">Home</a>
          <a href="#catalogue-content">Our Fleet</a>
        </div>

        <a href="#catalogue-content" className="vehicle-navbar-btn">
          Explore Cars
        </a>
      </div>
    </nav>
  );
}

export default VehicleNavbar;
