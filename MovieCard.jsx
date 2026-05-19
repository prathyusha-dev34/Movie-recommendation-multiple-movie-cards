import React, { useState } from "react";

function MovieCard({ movie }) {
  const [watchlist, setWatchlist] = useState(false);

  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} />

      <div className="movie-content">
        <h2>{movie.title}</h2>

        <p className="genre">{movie.genre}</p>

        <p className="rating">⭐ {movie.rating}</p>

        <p className="description">{movie.description}</p>

        <button onClick={() => setWatchlist(!watchlist)}>
          {watchlist ? "Added" : "Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;