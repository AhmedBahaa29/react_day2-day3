import React, { useState } from "react";

const MovieForm = ({ onAddMovie }) => {
  const [movieData, setMovieData] = useState({
    title: "",
    director: "",
    year: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovieData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddMovie(movieData);
    setMovieData({ title: "", director: "", year: "", description: "" }); 
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center" }}>
      <h2>Add Movie</h2>
      <div>
        <input
          type="text"
          name="title"
          placeholder="Movie Title"
          value={movieData.title}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <input
          type="text"
          name="director"
          placeholder="Director"
          value={movieData.director}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <input
          type="number"
          name="year"
          placeholder="Release Year"
          value={movieData.year}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <textarea
          name="description"
          placeholder="Description"
          value={movieData.description}
          onChange={handleChange}
          required
        ></textarea>
      </div>
      <button type="submit">Add Movie</button>
    </form>
  );
};

export default MovieForm;
