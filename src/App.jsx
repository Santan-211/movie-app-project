import { useState } from 'react'
import moviesData from './movie'
import MovieList from './MovieList'
import Filter from './Filter'

function App() {
  const [movies, setMovies] = useState(moviesData)
  const [search, setSearch] = useState('')
  const [rating, setRating] = useState(0)

  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  })

  const handleChange = (e) => {
    setNewMovie({
      ...newMovie,
      [e.target.name]: e.target.value
    })
  }

  const addMovie = (e) => {
    e.preventDefault()

    if (!newMovie.title || !newMovie.posterURL || !newMovie.rating) {
      return
    }

    setMovies([...movies, { ...newMovie, rating: Number(newMovie.rating) }])

    setNewMovie({
      title: '',
      description: '',
      posterURL: '',
      rating: ''
    })
  }

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase()) &&
    movie.rating >= rating
  )

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">🎬 My Movie Collection</h1>

      <form onSubmit={addMovie} className="card p-4 mb-5 shadow-sm">
        <h4 className="mb-3">Add a New Movie</h4>

        <input
          className="form-control mb-3"
          name="title"
          placeholder="Movie title"
          value={newMovie.title}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="description"
          placeholder="Movie description"
          value={newMovie.description}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="posterURL"
          placeholder="Poster image URL"
          value={newMovie.posterURL}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="number"
          name="rating"
          placeholder="Rating (0-10)"
          min="0"
          max="10"
          step="0.1"
          value={newMovie.rating}
          onChange={handleChange}
        />

        <button className="btn btn-dark" type="submit">
          Add Movie
        </button>
      </form>

      <Filter
        search={search}
        setSearch={setSearch}
        rating={rating}
        setRating={setRating}
      />

      <MovieList movies={filteredMovies} />
    </div>
  )
}

export default App