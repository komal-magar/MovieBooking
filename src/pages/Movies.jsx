import { useState } from 'react'
import { Link } from 'react-router-dom'
import seedData from '../seed/seedData'
import './Movies.css'

function Movies() {
  const [imageLoaded, setImageLoaded] = useState({})

  const handleImageLoad = (id) => {
    setImageLoaded(prev => ({ ...prev, [id]: true }))
  }

  const handleImageError = (e, id) => {
    e.target.src = `https://placehold.co/300x450/1a1a2e/ffffff?text=${encodeURIComponent(seedData.find(m => m.id === id)?.title || 'Movie')}`
    setImageLoaded(prev => ({ ...prev, [id]: true }))
  }

  return (
    <div className="movies-page">
      <div className="container">
        <h1 className="page-title">Now Showing</h1>
        <p className="page-subtitle">Book your favorite movies at the best prices</p>
        <div className="movies-grid">
          {seedData.map((movie) => (
            <Link
              to={`/movies/${movie.id}`}
              key={movie.id}
              className="movie-card"
            >
              <div className="movie-poster">
                {!imageLoaded[movie.id] && (
                  <div className="poster-placeholder">
                    <span>Loading...</span>
                  </div>
                )}
                <img 
                  src={movie.poster} 
                  alt={movie.title}
                  loading="lazy"
                  onLoad={() => handleImageLoad(movie.id)}
                  onError={(e) => handleImageError(e, movie.id)}
                  style={{ display: imageLoaded[movie.id] ? 'block' : 'none' }}
                />
                <span className="movie-rating">⭐ {movie.rating}</span>
                <span className="movie-genre">{movie.genre.split(',')[0]}</span>
                <div className="movie-overlay">
                  <span className="book-btn">Book Now</span>
                </div>
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <div className="movie-meta">
                  <span className="movie-year">{movie.year}</span>
                  <span className="movie-genre-text">{movie.genre.split(',')[1]?.trim()}</span>
                </div>
                <div className="movie-footer">
                  <span className="movie-price">NPR {movie.price} <span>/ seat</span></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Movies
