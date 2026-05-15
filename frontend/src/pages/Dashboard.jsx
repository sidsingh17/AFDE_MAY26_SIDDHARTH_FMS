import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { feedbackService } from '../services/feedbackService'
import StatCard from '../components/StatCard'
import RatingStars from '../components/RatingStars'

const RATING_LABELS = { 5: 'Excellent', 4: 'Very Good', 3: 'Good', 2: 'Fair', 1: 'Poor' }

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([feedbackService.getStats(), feedbackService.getAll(0, 5)])
      .then(([statsData, listData]) => {
        setStats(statsData)
        setRecent(listData.feedbacks)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="loading">Loading dashboard...</div>
  if (error) return <div className="error-msg">{error}</div>

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <Link to="/submit" className="btn btn-primary">
          + Submit Feedback
        </Link>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Feedback"
          value={stats.total_feedback}
          icon="📊"
          color="blue"
        />
        <StatCard
          title="Average Rating"
          value={`${stats.average_rating} / 5`}
          icon="⭐"
          color="yellow"
        />
        <StatCard
          title="Excellent (5★)"
          value={stats.rating_distribution['5'] || 0}
          icon="🏆"
          color="green"
        />
        <StatCard
          title="Poor (1★)"
          value={stats.rating_distribution['1'] || 0}
          icon="⚠️"
          color="red"
        />
      </div>

      <div className="section">
        <div className="section-header">
          <h2 className="section-title">Rating Distribution</h2>
        </div>
        <div className="rating-bars">
          {[5, 4, 3, 2, 1].map((r) => {
            const count = stats.rating_distribution[String(r)] || 0
            const pct =
              stats.total_feedback > 0
                ? (count / stats.total_feedback) * 100
                : 0
            return (
              <div key={r} className="rating-bar-row">
                <span className="bar-label">
                  {r}★ {RATING_LABELS[r]}
                </span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="bar-count">{count}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <h2 className="section-title">Recent Feedback</h2>
          <Link to="/feedback" className="btn btn-outline btn-sm">
            View All
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="empty-msg">No feedback submitted yet.</p>
        ) : (
          <div className="recent-list">
            {recent.map((fb) => (
              <Link
                key={fb.feedback_id}
                to={`/feedback/${fb.feedback_id}`}
                className="recent-item"
              >
                <div className="recent-info">
                  <span className="recent-program">{fb.program_name}</span>
                  <span className="recent-name">{fb.participant_name}</span>
                </div>
                <RatingStars rating={fb.rating} size="sm" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
