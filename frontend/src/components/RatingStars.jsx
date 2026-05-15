const RATING_LABELS = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' }

export default function RatingStars({ rating, size = 'md' }) {
  return (
    <div className={`rating-stars stars-${size}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? 'star filled' : 'star'}>
          ★
        </span>
      ))}
      <span className="rating-label">{RATING_LABELS[rating]}</span>
    </div>
  )
}
