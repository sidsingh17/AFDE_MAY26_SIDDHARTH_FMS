import { useState } from 'react'

const RATING_OPTIONS = [
  { value: '1', label: '1 - Poor' },
  { value: '2', label: '2 - Fair' },
  { value: '3', label: '3 - Good' },
  { value: '4', label: '4 - Very Good' },
  { value: '5', label: '5 - Excellent' },
]

const EMPTY = { keyword: '', rating: '', program_name: '' }

export default function SearchFilter({ onSearch }) {
  const [filters, setFilters] = useState(EMPTY)

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const params = {}
    if (filters.keyword) params.keyword = filters.keyword
    if (filters.rating) params.rating = parseInt(filters.rating)
    if (filters.program_name) params.program_name = filters.program_name
    onSearch(params)
  }

  const handleReset = () => {
    setFilters(EMPTY)
    onSearch({})
  }

  return (
    <form className="search-filter" onSubmit={handleSubmit}>
      <div className="filter-group">
        <input
          type="text"
          name="keyword"
          value={filters.keyword}
          onChange={handleChange}
          placeholder="Search by keyword..."
          className="form-input"
        />
      </div>
      <div className="filter-group">
        <select
          name="rating"
          value={filters.rating}
          onChange={handleChange}
          className="form-select"
        >
          <option value="">All Ratings</option>
          {RATING_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <input
          type="text"
          name="program_name"
          value={filters.program_name}
          onChange={handleChange}
          placeholder="Filter by program..."
          className="form-input"
        />
      </div>
      <div className="filter-actions">
        <button type="submit" className="btn btn-primary">
          Search
        </button>
        <button type="button" onClick={handleReset} className="btn btn-outline">
          Reset
        </button>
      </div>
    </form>
  )
}
