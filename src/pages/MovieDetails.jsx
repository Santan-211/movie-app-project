import { useParams, Link } from 'react-router-dom'

function MovieDetails({ movies }) {
  const { id } = useParams()

  const movie = movies.find((movie) => movie.id === Number(id))

  if (!movie) {
    return (
      <div className="container text-center py-5">
        <h2>Movie not found</h2>
        <Link to="/" className="btn btn-dark mt-3">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <Link to="/" className="btn btn-dark mb-4">
        ← Back to Home
      </Link>

      <div className="row">
        <div className="col-md-4 mb-4">
          <img
            src={movie.posterURL}
            alt={movie.title}
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-8">
          <h1>{movie.title}</h1>

          <p className="badge bg-warning text-dark">
            ⭐ {movie.rating}
          </p>

          <h4 className="mt-3">Description</h4>
          <p>{movie.description}</p>

          <h4 className="mt-4">Official Trailer</h4>

          <div className="ratio ratio-16x9">
            <iframe
              src={movie.trailer}
              title={`${movie.title} trailer`}
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails