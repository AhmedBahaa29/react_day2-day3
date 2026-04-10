import React from "react";

const MovieList = ({ movies }) => {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Movie List</h2>
      {movies.length === 0 ? (
        <p>No movies added yet.</p>
      ) : (
        <div>
          {movies.map((movie, index) => (
            <div key={index} style={styles.card}>
              <h3>{movie.title}</h3>
              <p>
                <strong>Director:</strong> {movie.director}
              </p>
              <p>
                <strong>Year:</strong> {movie.year}
              </p>
              <p>{movie.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  card: {
    width: "300px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  },
};

export default MovieList;
