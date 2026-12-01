function Filter({ search, setSearch, rating, setRating }) {
  return (
    <div className="row mb-4">
      <div className="col-md-6 mb-2">
        <input
          type="text"
          className="form-control"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="col-md-6 mb-2">
        <select
          className="form-select"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          <option value={0}>All ratings</option>
          <option value={7}>7+ stars</option>
          <option value={8}>8+ stars</option>
          <option value={9}>9+ stars</option>
        </select>
      </div>
    </div>
  )
}

export default Filter