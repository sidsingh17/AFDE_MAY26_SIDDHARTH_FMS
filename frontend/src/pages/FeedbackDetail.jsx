import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { feedbackService } from '../services/feedbackService'
import RatingStars from '../components/RatingStars'

function formatDateTime(dateStr) {
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function FeedbackDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [feedback, setFeedback] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    feedbackService
      .getById(id)
      .then(setFeedback)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('Delete this feedback permanently?')) return
    try {
      await feedbackService.delete(id)
      navigate('/feedback')
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <div className="loading">Loading feedback details...</div>
  if (error) return <div className="error-msg">{error}</div>
  if (!feedback) return <div className="error-msg">Feedback not found.</div>

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Feedback Details</h1>
        <div className="header-actions">
          <Link to="/feedback" className="btn btn-outline">
            ← Back
          </Link>
          <Link to={`/feedback/${id}/edit`} className="btn btn-primary">
            Edit
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Delete
          </button>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-header">
          <div>
            <h2 className="detail-program">{feedback.program_name}</h2>
            <p className="detail-participant">
              Submitted by: <strong>{feedback.participant_name}</strong>
            </p>
          </div>
          <RatingStars rating={feedback.rating} size="lg" />
        </div>

        <div className="detail-body">
          <div className="detail-field">
            <p className="detail-label">Feedback ID</p>
            <p className="detail-value">#{feedback.feedback_id}</p>
          </div>
          <div className="detail-field">
            <p className="detail-label">Submitted At</p>
            <p className="detail-value">{formatDateTime(feedback.submitted_at)}</p>
          </div>
          <div className="detail-field full-width">
            <p className="detail-label">Comments</p>
            <p className="detail-value detail-comments">
              {feedback.comments || <em>No comments provided.</em>}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
