import { Link } from 'react-router-dom'
import './Confirmation.css'

function Confirmation() {
  return (
    <div className="confirmation-page">
      <div className="confirmation-container">
        <div className="success-icon">✓</div>
        <h1>Booking Confirmed!</h1>
        <p>Your tickets have been booked successfully.</p>
        <Link to="/my-bookings" className="btn-primary">
          View My Bookings
        </Link>
        <Link to="/movies" className="btn-secondary">
          Book Another Movie
        </Link>
      </div>
    </div>
  )
}

export default Confirmation
