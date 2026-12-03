
import './FeaturedCars.css'

const cars = [
  {
    id: 1,
    name: 'Porsche 911 Carrera',
    category: 'LUXURY SPORTS',
    transmission: 'Automatic',
    seats: '2 Seats',
    fuel: 'Petrol',
    price: '45,000',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop&q=85',
    color: 'Silver',
  },
  {
    id: 2,
    name: 'Mercedes-Benz C-Class',
    category: 'PREMIUM SEDAN',
    transmission: 'Automatic',
    seats: '5 Seats',
    fuel: 'Petrol',
    price: '28,000',
    image:
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&auto=format&fit=crop&q=85',
    color: 'Black',
  },
  {
    id: 3,
    name: 'Ford Mustang GT',
    category: 'MUSCLE SPORTS',
    transmission: 'Automatic',
    seats: '4 Seats',
    fuel: 'Petrol',
    price: '35,000',
    image:
      'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=900&auto=format&fit=crop&q=85',
    color: 'Red',
  },
]

function FeaturedCars() {
  return (
    <section className="featured-section" id="cars">
      <div className="featured-container">

        {/* Section heading */}
        <div className="featured-heading">
          <div>
            <p className="section-label">
              OUR PREMIUM COLLECTION
            </p>

            <h2>
              Find Your <span>Perfect Drive.</span>
            </h2>

            <p className="section-description">
              From elegant luxury sedans to powerful sports cars,
              discover a vehicle that matches your journey.
            </p>
          </div>

          <a href="/cars" className="view-all-btn">
            View All Cars <span>↗</span>
          </a>
        </div>

        {/* Car cards */}
        <div className="cars-grid">
          {cars.map((car) => (
            <article className="car-card" key={car.id}>

              <div className="car-image-wrapper">
                <img
                  src={car.image}
                  alt={car.name}
                  className="car-image"
                />

                <span className="car-category">
                  {car.category}
                </span>

                <span className="car-color">
                  {car.color}
                </span>
              </div>

              <div className="car-details">

                <h3>{car.name}</h3>

                <div className="car-features">
                  <span>⚙ {car.transmission}</span>
                  <span>♙ {car.seats}</span>
                  <span>⛽ {car.fuel}</span>
                </div>

                <div className="car-card-footer">
                  <div className="car-price">
                    <strong>PKR {car.price}</strong>
                    <span>/ day</span>
                  </div>

                  <a href="/cars" className="car-details-btn">
                    Details <span>→</span>
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

        <p className="sample-note">
          Sample vehicles and prices for demonstration purposes.
        </p>

      </div>
    </section>
  )
}

export default FeaturedCars
