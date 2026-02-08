import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="brand">CineBook</span>
          </h1>
          <p className="hero-subtitle">
            Your one-stop destination for booking movie tickets
          </p>
          <Link to="/movies" className="btn-primary">
            Browse Movies
          </Link>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Why Choose CineBook?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎟️</div>
            <h3>Easy Booking</h3>
            <p>Book tickets in seconds with our simple booking process</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Multiple Locations</h3>
            <p>Access theaters across the country</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Get exclusive deals and discounts</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
