
import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { vehicles } from "../../data/vehicles";
import VehicleNavbar from "../../components/vehicles/VehicleNavbar";
import "./VehicleDetails.css";

function VehicleDetails() {
  const { id } = useParams();

  const vehicle = vehicles.find(
    (item) => String(item.id) === String(id)
  );

  const [selectedColor, setSelectedColor] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const videoRef = useRef(null);

  if (!vehicle) {
    return (
      <div className="vehicle-not-found">
        <h2>Vehicle Not Found</h2>
        <Link to="/vehicles">Back to Cars</Link>
      </div>
    );
  }

  const colors = vehicle.colors || [];

  const currentColor = colors[selectedColor];

  const heroImage = currentColor?.image || vehicle.image;

  const galleryImages = colors.length > 0
    ? colors
    : [
        {
          name: "Default",
          code: "#168cff",
          image: vehicle.image
        }
      ];

  const playVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setShowVideo(true);
    }
  };

  const stopVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    setShowVideo(false);
  };

  const selectColor = (index) => {
    setSelectedColor(index);
    stopVideo();
  };

  return (
    <div className="details-page">

      <VehicleNavbar />

      <main className="details-container">

        <Link to="/vehicles" className="back-link">
          ← Back to Cars
        </Link>

        <section className="details-hero">

          <div className="details-info">

            <p className="details-category">
              {vehicle.category || "PREMIUM COLLECTION"}
            </p>

            <p className="details-brand">
              {vehicle.brand}
            </p>

            <h1>{vehicle.name}</h1>

            <p className="details-description">
              {vehicle.description}
            </p>

            <div className="details-price">
              <strong>PKR {vehicle.price.toLocaleString()}</strong>
              <span> / Day</span>
            </div>

            <button
              className="play-video-btn"
              onClick={showVideo ? stopVideo : playVideo}
              disabled={!vehicle.video}
            >
              {showVideo ? "■ Stop Video" : "▶ Play Video"}
            </button>

            {!vehicle.video && (
              <p className="no-video-text">
                Video coming soon
              </p>
            )}

          </div>

          <div className="hero-car-area">

            <div className="hero-glow"></div>

            <img
              src={heroImage}
              alt={vehicle.name}
              className={`hero-car-image ${showVideo ? "hidden-image" : ""}`}
            />

            {vehicle.video && (
              <video
                ref={videoRef}
                className={`hero-car-video ${showVideo ? "visible-video" : ""}`}
                src={vehicle.video}
                controls
                playsInline
                preload="metadata"
              />
            )}

            <div className="hero-image-label">
              {vehicle.name}
            </div>

          </div>

          <div className="color-panel">

            <p className="small-heading">SELECT COLOR</p>

            {colors.map((color, index) => (
              <button
                key={color.name}
                className={`color-option ${selectedColor === index ? "selected" : ""}`}
                onClick={() => selectColor(index)}
              >
                <span
                  className="color-circle"
                  style={{ backgroundColor: color.code }}
                ></span>

                <span>{color.name}</span>

                {selectedColor === index && (
                  <span className="color-check">✓</span>
                )}
              </button>
            ))}

          </div>

        </section>

        <section className="specifications-section">

          <div className="section-heading">
            <p>VEHICLE DETAILS</p>
            <h2>Premium Specifications</h2>
          </div>

          <div className="specifications-grid">

            <div className="spec-card">
              <span className="spec-icon">♙</span>
              <p>SEATING</p>
              <h3>{vehicle.seats || "N/A"} Seats</h3>
            </div>

            <div className="spec-card">
              <span className="spec-icon">⚙</span>
              <p>TRANSMISSION</p>
              <h3>{vehicle.transmission || "N/A"}</h3>
            </div>

            <div className="spec-card">
              <span className="spec-icon">⛽</span>
              <p>FUEL TYPE</p>
              <h3>{vehicle.fuel || "N/A"}</h3>
            </div>

            <div className="spec-card">
              <span className="spec-icon">✦</span>
              <p>CATEGORY</p>
              <h3>{vehicle.category || "Premium"}</h3>
            </div>

          </div>

        </section>

        <section className="gallery-section">

          <div className="section-heading">
            <p>EXPLORE THE LOOK</p>
            <h2>Available Colors</h2>
          </div>

          <div className="gallery-grid">

            {galleryImages.map((color, index) => (
              <button
                key={color.name}
                className={`gallery-card ${selectedColor === index ? "active-gallery" : ""}`}
                onClick={() => selectColor(index)}
              >
                <img
                  src={color.image}
                  alt={color.name}
                />

                <span className="gallery-card-name">
                  {color.name}
                </span>

                {selectedColor === index && (
                  <span className="gallery-selected">
                    ✓ Selected
                  </span>
                )}
              </button>
            ))}

          </div>

        </section>

        <section className="booking-section">

          <div className="booking-price">
            <p>YOUR DAILY RENTAL</p>
            <h2>
              PKR {vehicle.price.toLocaleString()} <span>/ day</span>
            </h2>
          </div>

          <div className="booking-date">
            <label>Pick-up Date</label>
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
            />
          </div>

          <div className="booking-date">
            <label>Return Date</label>
            <input
              type="date"
              value={returnDate}
              min={pickupDate || undefined}
              onChange={(e) => setReturnDate(e.target.value)}
            />
          </div>

          <div className="booking-availability">
            <span className="availability-dot"></span>
            {vehicle.available === true
              ? "Available"
              : "Check Availability"}
          </div>

          <button
            className="book-now-btn"
            onClick={() =>
              alert("Booking feature will be connected soon!")
            }
          >
            Book This Car →
          </button>

        </section>

      </main>

    </div>
  );
}

export default VehicleDetails;
