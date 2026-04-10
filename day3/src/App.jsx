import React, { useState } from "react";
import MovieForm from "./MovieForm";
import MovieList from "./MovieList";

const App = () => {
  const [movies, setMovies] = useState([]);

  const handleAddMovie = (movieData) => {
    setMovies((prevMovies) => [...prevMovies, movieData]);
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Movie App</h1>
      <MovieForm onAddMovie={handleAddMovie} />
      <MovieList movies={movies} />
    </div>
  );
};

export default App;
