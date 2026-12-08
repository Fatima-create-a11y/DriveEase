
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
          <a href="/vehicles">Discover Cars</a>
          <a href="/#about">About Us</a>
          <a href="/#contact">Contact</a>
        </div>

        <a href="/login" className="vehicle-navbar-btn">
          Login
        </a>

      </div>
    </nav>
  );
}

export default VehicleNavbar;
