import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import seedData, { theatres, dayShifts, availableDates } from '../seed/seedData'
import SeatMap from '../components/SeatMap'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import './MoviesDetails.css'

function MoviesDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [showSeatMap, setShowSeatMap] = useState(false)
  const [selectedTheatre, setSelectedTheatre] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedShift, setSelectedShift] = useState('')
  const { selectedSeats } = useBooking()
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const foundMovie = seedData.find(m => m.id === id)
    if (foundMovie) {
      setMovie(foundMovie)
    }
  }, [id])

  const handleBookClick = () => {
    if (!currentUser) {
      navigate('/login')
    } else if (!selectedTheatre) {
      alert('Please select a theatre first')
    } else if (!selectedDate) {
      alert('Please select a date')
    } else if (!selectedShift) {
      alert('Please select a show time')
    } else {
      setShowSeatMap(true)
    }
  }

  const handleTheatreChange = (e) => {
    setSelectedTheatre(e.target.value)
  }

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value)
  }

  const handleShiftChange = (e) => {
    setSelectedShift(e.target.value)
  }

  // Get selected shift details
  const selectedShiftDetails = dayShifts.find(s => s.id === selectedShift)
  const selectedDateDetails = availableDates.find(d => d.id === selectedDate)

  if (!movie) {
    return (
      <div className="movie-details">
        <div className="container">
          <p className="not-found">Movie not found</p>
          <Link to="/movies" className="back-link">← Back to Movies</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="movie-details">
      <div className="container">
        <Link to="/movies" className="back-link">← Back to Movies</Link>

        {!showSeatMap ? (
          <div className="movie-content">
            {/* Trailer Section - Added at the top */}
            {movie.trailer && (
              <div className="trailer-container">
                <h2>Watch Trailer</h2>
                <div className="trailer-wrapper">
                  <iframe
                    src={movie.trailer}
                    title={`${movie.title} Trailer`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            )}

            <div className="poster-container">
              <img src={movie.poster} alt={movie.title} className="poster" />
            </div>
            <div className="movie-info-section">
              <h1>{movie.title}</h1>
              <div className="movie-meta">
                <span>{movie.year}</span>
                <span>{movie.genre.split(',')[0]}</span>
                <span className="rating">⭐ {movie.rating}</span>
              </div>
              <p className="movie-plot">{movie.plot}</p>
              
              <div className="movie-info-card">
                <div className="movie-info-row">
                  <span>Genre</span>
                  <span>{movie.genre}</span>
                </div>
                <div className="movie-info-row">
                  <span>Release Year</span>
                  <span>{movie.year}</span>
                </div>
                <div className="movie-info-row">
                  <span>Rating</span>
                  <span>{movie.rating}/10</span>
                </div>
                <div className="movie-info-row">
                  <span>Price per Seat</span>
                  <span>NPR {movie.price}</span>
                </div>
              </div>

              {/* Theatre Selection */}
              <div className="selection-section theatre-selection">
                <h3>Select Theatre</h3>
                <select 
                  value={selectedTheatre} 
                  onChange={handleTheatreChange}
                  className="theatre-select"
                >
                  <option value="">-- Select a Theatre --</option>
                  {theatres.map((theatre) => (
                    <option key={theatre.id} value={theatre.id}>
                      {theatre.name} - {theatre.location}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Selection */}
              <div className="selection-section date-selection">
                <h3>Select Date</h3>
                <div className="date-options">
                  {availableDates.map((dateOption) => (
                    <button
                      key={dateOption.id}
                      className={`date-btn ${selectedDate === dateOption.id ? 'selected' : ''} ${dateOption.isToday ? 'today' : ''}`}
                      onClick={() => handleDateChange({ target: { value: dateOption.id } })}
                    >
                      <span className="date-label">{dateOption.label}</span>
                      {dateOption.isToday && <span className="today-badge">Today</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shift Selection */}
              <div className="selection-section shift-selection">
                <h3>Select Show Time</h3>
                <div className="shift-options">
                  {dayShifts.map((shift) => (
                    <button
                      key={shift.id}
                      className={`shift-btn ${selectedShift === shift.id ? 'selected' : ''}`}
                      onClick={() => handleShiftChange({ target: { value: shift.id } })}
                    >
                      <span className="shift-time">{shift.time}</span>
                      <span className="shift-name">{shift.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <p className="movie-price">NPR {movie.price} <span>/ seat</span></p>
              <button
                className="btn-book"
                onClick={handleBookClick}
                disabled={!selectedTheatre || !selectedDate || !selectedShift}
              >
                {currentUser ? 'Book Tickets Now' : 'Login to Book Tickets'}
              </button>
            </div>
          </div>
        ) : (
          <div className="seat-map-section">
            <button
              className="btn-back"
              onClick={() => setShowSeatMap(false)}
            >
              ← Back to Details
            </button>
            <h2>Select Seats for {movie.title}</h2>
            
            <div className="booking-summary">
              <div className="summary-item">
                <span className="summary-label">📍 Theatre</span>
                <span className="summary-value">{theatres.find(t => t.id === selectedTheatre)?.name}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">📅 Date</span>
                <span className="summary-value">{selectedDateDetails?.label}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">🕐 Show Time</span>
                <span className="summary-value">{selectedShiftDetails?.time} - {selectedShiftDetails?.name}</span>
              </div>
            </div>
            
            <SeatMap
              showId={`show_${movie.id}_${selectedTheatre}_${selectedDate}_${selectedShift}`}
              movieId={movie.id}
              movieTitle={movie.title}
              pricePerSeat={movie.price}
              theatreId={selectedTheatre}
              dateId={selectedDate}
              shiftId={selectedShift}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default MoviesDetails
