import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { feedbackService } from '../services/feedbackService'

const RATING_LABELS = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' }

function validate(form) {
  const errs = {}
  if (!form.participant_name.trim()) errs.participant_name = 'Name is required'
  if (!form.program_name.trim()) errs.program_name = 'Program name is required'
  if (!form.rating) errs.rating = 'Please select a rating'
  return errs
}

export default function EditFeedback() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [submitError, setSubmitError] = useState(null)

  useEffect(() => {
    feedbackService
      .getById(id)
      .then((fb) =>
        setForm({
          participant_name: fb.participant_name,
          program_name: fb.program_name,
          rating: String(fb.rating),
          comments: fb.comments || '',
        }),
      )
      .catch((err) => setLoadError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitting(true)
    setSubmitError(null)
    try {
      await feedbackService.update(id, { ...form, rating: parseInt(form.rating) })
      navigate(`/feedback/${id}`)
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="loading">Loading feedback...</div>
  if (loadError) return <div className="error-msg">{loadError}</div>

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Edit Feedback</h1>
      </div>

      <div className="form-card">
        {submitError && (
          <div className="alert alert-error">{submitError}</div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label">Participant Name *</label>
            <input
              type="text"
              name="participant_name"
              value={form.participant_name}
              onChange={handleChange}
              className={`form-input${errors.participant_name ? ' input-error' : ''}`}
            />
            {errors.participant_name && (
              <span className="field-error">{errors.participant_name}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Training / Event / Product Name *</label>
            <input
              type="text"
              name="program_name"
              value={form.program_name}
              onChange={handleChange}
              className={`form-input${errors.program_name ? ' input-error' : ''}`}
            />
            {errors.program_name && (
              <span className="field-error">{errors.program_name}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Rating *</label>
            <div className="rating-selector">
              {[1, 2, 3, 4, 5].map((r) => (
                <label
                  key={r}
                  className={`rating-option${form.rating == r ? ' selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="rating"
                    value={r}
                    checked={form.rating == r}
                    onChange={handleChange}
                    hidden
                  />
                  <span className="star-icon">★</span>
                  <span className="rating-num">{r}</span>
                  <span className="rating-text">{RATING_LABELS[r]}</span>
                </label>
              ))}
            </div>
            {errors.rating && (
              <span className="field-error">{errors.rating}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Comments</label>
            <textarea
              name="comments"
              value={form.comments}
              onChange={handleChange}
              className="form-textarea"
              rows={4}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn btn-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary"
            >
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
