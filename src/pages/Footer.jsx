import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>CineBook</h3>
          <p>Your premier destination for movie bookings. Experience the magic of cinema with ease.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@cinebook.com</p>
          <p>Phone: +977-1234567890</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 CineBook. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
