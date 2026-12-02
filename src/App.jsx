import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import moviesData from './movie'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'

function App() {
  const [movies, setMovies] = useState(moviesData)

  return (
    <Routes>
      <Route
        path="/"
        element={<Home movies={movies} setMovies={setMovies} />}
      />

      <Route
        path="/movie/:id"
        element={<MovieDetails movies={movies} />}
      />
    </Routes>
  )
}

export default App