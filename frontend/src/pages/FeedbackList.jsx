import { useState, useEffect, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { feedbackService } from '../services/feedbackService'
import FeedbackCard from '../components/FeedbackCard'
import SearchFilter from '../components/SearchFilter'

export default function FeedbackList() {
  const location = useLocation()
  const [feedbacks, setFeedbacks] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(location.state?.success || null)
  const [activeFilters, setActiveFilters] = useState({})

  const loadFeedback = useCallback(async (params = {}) => {
    setLoading(true)
    setError(null)
    try {
      const hasFilters = Object.keys(params).length > 0
      if (hasFilters) {
        const data = await feedbackService.search(params)
        setFeedbacks(data.results)
        setTotal(data.total)
      } else {
        const data = await feedbackService.getAll()
        setFeedbacks(data.feedbacks)
        setTotal(data.total)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadFeedback(activeFilters)
  }, [loadFeedback, activeFilters])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) return
    try {
      await feedbackService.delete(id)
      setFeedbacks((prev) => prev.filter((fb) => fb.feedback_id !== id))
      setTotal((prev) => prev - 1)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          All Feedback{' '}
          <span className="count-badge">{total}</span>
        </h1>
      </div>

      {success && (
        <div className="alert alert-success" onClick={() => setSuccess(null)}>
          {success} <span className="dismiss">×</span>
        </div>
      )}

      <SearchFilter onSearch={setActiveFilters} />

      {loading ? (
        <div className="loading">Loading feedback...</div>
      ) : error ? (
        <div className="error-msg">{error}</div>
      ) : feedbacks.length === 0 ? (
        <div className="empty-state">
          <p>No feedback found. Try adjusting your search filters.</p>
        </div>
      ) : (
        <div className="feedback-grid">
          {feedbacks.map((fb) => (
            <FeedbackCard
              key={fb.feedback_id}
              feedback={fb}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}
