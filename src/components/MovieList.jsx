function MovieList({ movies, deleteMovie }) {
  return (
    <ul className="list-group">
      {movies.map((movie, index) => (
        <li key={index} className="list-group-item">
          {movie.title}{" "}

          {Array.from({ length: movie.rating }).map((_, starIndex) => (
            <span key={starIndex}>⭐</span>
          ))}

          <button
            type="button"
            className="btn btn-danger btn-sm float-end"
            onClick={() => deleteMovie(index)}
          >
            X
          </button>
        </li>
      ))}
    </ul>
  );
}

export default MovieList;