function MovieCard({ movie }) {
  return (
    <div className="card h-100 shadow">
      <img
        src={movie.posterURL}
        className="card-img-top"
        alt={movie.title}
        style={{ height: "350px", objectFit: "cover" }}
      />

      <div className="card-body">
        <h5 className="card-title">{movie.title}</h5>
        <p className="card-text">{movie.description}</p>
        <span className="badge bg-warning text-dark">
          ⭐ {movie.rating}
        </span>
      </div>
    </div>
  )
}

export default MovieCard