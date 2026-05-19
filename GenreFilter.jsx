import React from "react";

function GenreFilter({ genre, setGenre }) {
  return (
    <select
      value={genre}
      onChange={(e) => setGenre(e.target.value)}
      className="genre-filter"
    >
      <option value="All">All Genres</option>
      <option value="Romance">Romance</option>
      <option value="Adventure">Adventure</option>
      <option value="action">action</option>
      <option value="action">action</option>
    </select>
  );
}

export default GenreFilter;