import { createContext, useContext, useState } from 'react'

const BookingContext = createContext()

export function useBooking() {
  return useContext(BookingContext)
}

export function BookingProvider({ children }) {
  const [selectedSeats, setSelectedSeats] = useState([])
  const [selectedTheatre, setSelectedTheatre] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedShift, setSelectedShift] = useState('')
  const [bookings, setBookings] = useState([])

  const addBooking = (booking) => {
    setBookings([...bookings, booking])
  }

  const clearSeats = () => {
    setSelectedSeats([])
  }

  const clearTheatre = () => {
    setSelectedTheatre('')
  }

  const clearDate = () => {
    setSelectedDate('')
  }

  const clearShift = () => {
    setSelectedShift('')
  }

  const clearAll = () => {
    setSelectedSeats([])
    setSelectedTheatre('')
    setSelectedDate('')
    setSelectedShift('')
  }

  const value = {
    selectedSeats,
    setSelectedSeats,
    selectedTheatre,
    setSelectedTheatre,
    selectedDate,
    setSelectedDate,
    selectedShift,
    setSelectedShift,
    bookings,
    addBooking,
    clearSeats,
    clearTheatre,
    clearDate,
    clearShift,
    clearAll,
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}
