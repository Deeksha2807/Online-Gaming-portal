import { useContext } from 'react';
import AuthContext from '../../context/AuthContext';
import StarRating from '../ui/StarRating';

const ReviewList = ({ reviews, onDelete, onEdit }) => {
    const { user } = useContext(AuthContext);

    if (reviews.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                No reviews yet. Be the first to review this game!
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {reviews.map(review => (
                <div key={review._id} className="card" style={{ background: 'rgba(255, 255, 255, 0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'var(--primary)',
                                color: 'var(--dark-bg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 'bold'
                            }}>
                                {review.user?.username.charAt(0).toUpperCase() || '?'}
                            </div>
                            <div>
                                <div style={{ fontWeight: 'bold' }}>{review.user?.username || 'Unknown User'}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                        <StarRating rating={review.rating} readOnly={true} />
                    </div>

                    <p style={{ lineHeight: '1.6', marginBottom: '15px' }}>{review.comment}</p>

                    {user && (user._id === review.user?._id || user.isAdmin) && (
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            {user._id === review.user?._id && (
                                <button
                                    onClick={() => onEdit(review)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--secondary)',
                                        cursor: 'pointer',
                                        textDecoration: 'underline'
                                    }}
                                >
                                    Edit
                                </button>
                            )}
                            <button
                                onClick={() => onDelete(review._id)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#ff4444',
                                    cursor: 'pointer',
                                    textDecoration: 'underline'
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default ReviewList;
