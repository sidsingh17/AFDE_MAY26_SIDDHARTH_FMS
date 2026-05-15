import { Link } from 'react-router-dom'
import RatingStars from './RatingStars'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function FeedbackCard({ feedback, onDelete }) {
  return (
    <div className="feedback-card">
      <div className="card-header">
        <div>
          <h3 className="card-title">{feedback.program_name}</h3>
          <p className="card-subtitle">by {feedback.participant_name}</p>
        </div>
        <RatingStars rating={feedback.rating} size="sm" />
      </div>

      {feedback.comments && (
        <p className="card-comments">{feedback.comments}</p>
      )}

      <div className="card-footer">
        <span className="card-date">Submitted: {formatDate(feedback.submitted_at)}</span>
        <div className="card-actions">
          <Link
            to={`/feedback/${feedback.feedback_id}`}
            className="btn btn-sm btn-outline"
          >
            View
          </Link>
          <Link
            to={`/feedback/${feedback.feedback_id}/edit`}
            className="btn btn-sm btn-primary"
          >
            Edit
          </Link>
          <button
            onClick={() => onDelete(feedback.feedback_id)}
            className="btn btn-sm btn-danger"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
