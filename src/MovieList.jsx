import MovieCard from './MovieCard'

function MovieList({ movies }) {
  return (
    <div className="row g-4">
      {movies.map((movie, index) => (
        <div className="col-md-4 col-lg-3" key={index}>
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  )
}

export default MovieList