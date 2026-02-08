import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBooking } from '../context/BookingContext'
import { db } from '../config/firebase'
import { collection, query, where, onSnapshot, addDoc } from 'firebase/firestore'
import { theatres, dayShifts, availableDates } from '../seed/seedData'
import './SeatMap.css'

function SeatMap({ showId, movieId, movieTitle, pricePerSeat, theatreId, dateId, shiftId }) {
  const [bookedSeats, setBookedSeats] = useState([])
  const [selectedSeats, setSelectedSeats] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { currentUser } = useAuth()
  const { clearSeats } = useBooking()
  const navigate = useNavigate()

  const rows = 10
  const seatsPerRow = 10

  // Get booking details
  const selectedTheatre = theatres.find(t => t.id === theatreId)
  const selectedShift = dayShifts.find(s => s.id === shiftId)
  const selectedDate = availableDates.find(d => d.id === dateId)

  useEffect(() => {
    if (!db) {
      setLoading(false)
      setError('Firestore is not configured')
      return
    }
    
    const q = query(collection(db, 'bookings'), where('showId', '==', showId))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taken = []
      snapshot.forEach((doc) => {
        taken.push(...doc.data().seats)
      })
      setBookedSeats(taken)
      setLoading(false)
    }, (err) => {
      console.error('Error listening to bookings:', err)
      setError('Failed to load seat availability')
      setLoading(false)
    })
    return unsubscribe
  }, [showId])

  const generateSeatId = (row, col) => `${String.fromCharCode(65 + row)}${col + 1}`

  const isBooked = (seatId) => bookedSeats.includes(seatId)
  const isSelected = (seatId) => selectedSeats.includes(seatId)

  const toggleSeat = (seatId) => {
    if (isBooked(seatId)) return
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : prev.length >= 8
        ? prev
        : [...prev, seatId]
    )
  }

  const handleProceed = async () => {
    if (!currentUser) {
      navigate('/login')
      return
    }

    if (!db) {
      alert('Firestore is not configured. Please enable Cloud Firestore in Firebase Console.')
      return
    }

    const total = selectedSeats.length * pricePerSeat
    await addDoc(collection(db, 'bookings'), {
      userId: currentUser.uid,
      movieId,
      showId,
      seats: selectedSeats,
      total,
      movieTitle,
      theatreId,
      theatreName: selectedTheatre?.name || 'Unknown Theatre',
      dateId,
      dateLabel: selectedDate?.label || 'Unknown Date',
      shiftId,
      shiftTime: selectedShift?.time || 'Unknown Time',
      shiftName: selectedShift?.name || 'Unknown Shift',
      bookingDate: new Date(),
    })
    clearSeats()
    navigate('/my-bookings')
  }

  const totalPrice = selectedSeats.length * pricePerSeat

  if (loading) {
    return <div className="seat-map-loading">Loading seats...</div>
  }

  if (error) {
    return (
      <div className="seat-map-error">
        <p>{error}</p>
        <p>Please enable Cloud Firestore in Firebase Console to enable seat booking.</p>
      </div>
    )
  }

  return (
    <div className="seat-map">
      <div className="screen">SCREEN</div>
      <div className="seats-container">
        {Array.from({ length: rows }).map((_, row) => (
          <div key={row} className="seat-row">
            <span className="row-label">{String.fromCharCode(65 + row)}</span>
            {Array.from({ length: seatsPerRow }).map((_, col) => {
              const seatId = generateSeatId(row, col)
              let seatClass = 'seat'
              if (isBooked(seatId)) seatClass += ' booked'
              else if (isSelected(seatId)) seatClass += ' selected'

              return (
                <button
                  key={seatId}
                  className={seatClass}
                  onClick={() => toggleSeat(seatId)}
                  disabled={isBooked(seatId)}
                  title={seatId}
                >
                  {col + 1}
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <div className="seat-legend">
        <div className="legend-item">
          <span className="legend-seat available"></span>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <span className="legend-seat selected"></span>
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <span className="legend-seat booked"></span>
          <span>Booked</span>
        </div>
      </div>
      <div className="seat-summary">
        <p>
          Selected: <strong>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</strong>
        </p>
        <p className="total">Total: <strong>NPR {totalPrice}</strong></p>
        {selectedSeats.length > 0 && (
          <button className="btn-proceed" onClick={handleProceed}>
            Proceed to Booking
          </button>
        )}
      </div>
    </div>
  )
}

export default SeatMap
