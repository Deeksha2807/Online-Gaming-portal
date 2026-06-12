import { useState, useEffect } from 'react';
import StarRating from '../ui/StarRating';

const ReviewForm = ({ gameId, userReview, onSubmit, onCancel }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        if (userReview) {
            setRating(userReview.rating);
            setComment(userReview.comment);
        }
    }, [userReview]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(null);

        if (rating === 0) {
            setError('Please select a rating');
            return;
        }

        if (comment.trim().length < 10) {
            setError('Review must be at least 10 characters long');
            return;
        }

        onSubmit({ gameId, rating, comment });
    };

    return (
        <div className="card" style={{ marginTop: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>
                {userReview ? 'Edit Your Review' : 'Write a Review'}
            </h3>

            {error && (
                <div style={{
                    background: 'rgba(255, 68, 68, 0.1)',
                    color: '#ff4444',
                    padding: '10px',
                    borderRadius: '4px',
                    marginBottom: '15px'
                }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Rating</label>
                    <StarRating rating={rating} setRating={setRating} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Review</label>
                    <textarea
                        rows="5"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your thoughts about this game..."
                    ></textarea>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="submit" className="btn">
                        {userReview ? 'Update Review' : 'Submit Review'}
                    </button>

                    {userReview && (
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ReviewForm;
