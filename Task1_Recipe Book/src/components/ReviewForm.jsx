import { useState } from 'react';

function ReviewForm({ recipeId, addReview }) {
  const [user, setUser] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState('5');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user.trim() || !comment.trim()) return;
    addReview(recipeId, { user: user.trim(), comment: comment.trim(), rating: parseFloat(rating) });
    setUser('');
    setComment('');
    setRating('5');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Add a Review</h3>
      {submitted && (
        <p style={{ color: '#27ae60', marginBottom: '0.75rem', fontWeight: 600 }}>
          Review submitted successfully!
        </p>
      )}
      <input
        type="text"
        placeholder="Your name"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        required
      />
      <textarea
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />
      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        {['5', '4.5', '4', '3.5', '3', '2.5', '2', '1.5', '1'].map((r) => (
          <option key={r} value={r}>
            {r} stars
          </option>
        ))}
      </select>
      <button type="submit">Submit Review</button>
    </form>
  );
}

export default ReviewForm;
