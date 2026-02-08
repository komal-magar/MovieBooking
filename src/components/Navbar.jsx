import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

function Navbar() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🎬 CineBook
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/movies" className="nav-link">Movies</Link>
          {currentUser && (
            <>
              <Link to="/my-bookings" className="nav-link">My Bookings</Link>
              <Link to="/settings" className="nav-link">Settings</Link>
            </>
          )}
        </div>
        <div className="navbar-auth">
          {currentUser ? (
            <div className="auth-logged-in">
              <div className="user-avatar">
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="User" />
                ) : (
                  <span>{currentUser.email?.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <span className="user-name">{currentUser.displayName || currentUser.email?.split('@')[0]}</span>
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-login">Login</Link>
              <Link to="/register" className="btn-register">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
