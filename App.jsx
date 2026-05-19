import React, { useState } from "react";
import movies from "./movies";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre =
      genre === "All" || movie.genre === genre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="top-bar">
        <h1>Movie Listing App</h1>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div className="filters">
        <SearchBar search={search} setSearch={setSearch} />

        <GenreFilter genre={genre} setGenre={setGenre} />
      </div>

      <div className="movie-container">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;