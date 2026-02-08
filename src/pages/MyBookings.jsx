import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { db } from '../config/firebase'
import { collection, query, where, getDocs } from 'firebase/firestore'
import './MyBookings.css'

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { currentUser } = useAuth()

  useEffect(() => {
    const fetchBookings = async () => {
      // Clear previous bookings when user changes
      setBookings([])
      setLoading(true)
      
      if (!currentUser) {
        setLoading(false)
        return
      }
      
      if (!db) {
        setError('Firestore is not configured')
        setLoading(false)
        return
      }
      
      try {
        const q = query(collection(db, 'bookings'), where('userId', '==', currentUser.uid))
        const snapshot = await getDocs(q)
        const userBookings = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        // Sort by booking date (newest first)
        userBookings.sort((a, b) => {
          const dateA = a.date?.toDate ? a.date.toDate() : new Date(a.date)
          const dateB = b.date?.toDate ? b.date.toDate() : new Date(b.date)
          return dateB - dateA
        })
        setBookings(userBookings)
      } catch (err) {
        console.error('Error fetching bookings:', err)
        setError('Failed to load bookings')
      } finally {
        setLoading(false)
      }
    }
    
    fetchBookings()
  }, [currentUser])

  const formatBookingDate = (date) => {
    if (!date) return 'N/A'
    const d = date.toDate ? date.toDate() : new Date(date)
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="my-bookings-page">
        <div className="container">
          <p className="loading">Loading bookings...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="my-bookings-page">
        <div className="container">
          <div className="error-message">{error}</div>
          <p>Firestore database needs to be enabled in Firebase Console.</p>
        </div>
      </div>
    )
  }

  if (!currentUser) {
    return (
      <div className="my-bookings-page">
        <div className="container">
          <div className="not-logged-in">
            <h2>Please login to view your bookings</h2>
            <Link to="/login" className="btn-login">Login</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="my-bookings-page">
      <div className="container">
        <h1>My Bookings</h1>
        {bookings.length === 0 ? (
          <div className="no-bookings">
            <p>You haven't booked any movies yet.</p>
            <Link to="/movies" className="btn-browse">Browse Movies</Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-info">
                  <h3>{booking.movieTitle}</h3>
                  <div className="booking-details">
                    <p><strong>📍 Theatre:</strong> {booking.theatreName || 'N/A'}</p>
                    <p><strong>📅 Show Date:</strong> {booking.dateLabel || 'N/A'}</p>
                    <p><strong>🕐 Show Time:</strong> {booking.shiftTime || 'N/A'} - {booking.shiftName || ''}</p>
                    <p><strong>💺 Seats:</strong> {booking.seats?.join(', ') || 'N/A'}</p>
                    <p><strong>💰 Total:</strong> NPR {booking.total || 0}</p>
                    <p><strong>📆 Booked On:</strong> {formatBookingDate(booking.date)}</p>
                  </div>
                  <span className="booking-status">Confirmed</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyBookings
