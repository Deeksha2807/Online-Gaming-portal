import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import ReviewList from '../components/review/ReviewList';
import ReviewForm from '../components/review/ReviewForm';
import StarRating from '../components/ui/StarRating';

const GameDetail = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);

    const [game, setGame] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [userReview, setUserReview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [submitError, setSubmitError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchGameData();
    }, [id]);

    useEffect(() => {
        if (user && reviews.length > 0) {
            const myReview = reviews.find(r => r.user?._id === user._id);
            setUserReview(myReview);
        } else {
            setUserReview(null);
        }
    }, [user, reviews]);

    const fetchGameData = async () => {
        try {
            setLoading(true);
            const [gameRes, reviewsRes] = await Promise.all([
                axios.get(`/api/games/${id}`),
                axios.get(`/api/reviews/game/${id}`)
            ]);
            setGame(gameRes.data);
            setReviews(reviewsRes.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load game details');
            setLoading(false);
        }
    };

    const handleReviewSubmit = async (reviewData) => {
        setSubmitError(null);
        try {
            if (isEditing && userReview) {
                await axios.put(`/api/reviews/${userReview._id}`, reviewData);
                setIsEditing(false);
            } else {
                await axios.post('/api/reviews', reviewData);
            }
            fetchGameData();
        } catch (err) {
            console.error('Review submission error:', err);
            setSubmitError(err.response?.data?.message || 'Failed to submit review. Please try again.');
        }
    };

    const handleDeleteReview = async (reviewId) => {
        if (window.confirm('Are you sure you want to delete this review?')) {
            try {
                await axios.delete(`/api/reviews/${reviewId}`);
                fetchGameData();
            } catch (err) {
                alert('Failed to delete review');
            }
        }
    };

    if (loading) return <div className="loader"></div>;
    if (error) return <div className="container" style={{ paddingTop: '40px', textAlign: 'center' }}>{error}</div>;
    if (!game) return null;

    return (
        <div>

            <div style={{
                position: 'relative',
                height: '500px',
                marginBottom: '-100px'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: `linear-gradient(to bottom, rgba(10,10,15,0.3), var(--dark-bg)), url(${game.coverImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'blur(5px) brightness(0.4)',
                    zIndex: 0
                }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', alignItems: 'center' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '40px', alignItems: 'end', paddingBottom: '120px' }}>
                        <img
                            src={game.coverImage}
                            alt={game.title}
                            style={{
                                width: '100%',
                                borderRadius: '12px',
                                boxShadow: '0 0 30px rgba(0,0,0,0.5)',
                                border: '1px solid var(--glass-border)'
                            }}
                        />

                        <div style={{ paddingBottom: '20px' }}>
                            <h1 style={{ fontSize: '3.5rem', marginBottom: '10px', textShadow: '0 0 10px rgba(0,0,0,0.5)' }}>{game.title}</h1>
                            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                                {game.genre.map((g, i) => (
                                    <span key={i} style={{
                                        background: 'var(--primary)',
                                        color: 'var(--dark-bg)',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        fontWeight: 'bold',
                                        fontSize: '0.9rem'
                                    }}>
                                        {g}
                                    </span>
                                ))}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ffc107' }}>{game.averageRating}</span>
                                    <div>
                                        <StarRating rating={Math.round(game.averageRating)} readOnly={true} />
                                        <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{game.totalReviews} Reviews</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 10, paddingBottom: '60px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>

                    <div>
                        <div className="card" style={{ marginBottom: '30px' }}>
                            <h3 style={{ marginBottom: '15px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>About Game</h3>
                            <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#ccc' }}>{game.description}</p>
                        </div>

                        <h3 style={{ marginBottom: '20px' }}>Reviews & Ratings</h3>

                        <ReviewList
                            reviews={reviews}
                            onDelete={handleDeleteReview}

                            onEdit={() => { }}
                        />
                    </div>


                    <div>
                        <div className="card">
                            <button
                                onClick={() => {
                                    if (game.trailerUrl) {
                                        window.open(game.trailerUrl, '_blank', 'noopener,noreferrer');
                                    } else {
                                        alert('Trailer not available for this game');
                                    }
                                }}
                                className="btn"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    marginBottom: '20px',
                                    background: '#ff0000',
                                    borderColor: '#ff0000',
                                    color: 'white',
                                    width: '100%',
                                    cursor: 'pointer'
                                }}
                            >
                                <span style={{ fontSize: '1.2rem' }}>▶</span> WATCH TRAILER
                            </button>

                            <h3 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Game Info</h3>

                            <div style={{ marginBottom: '15px' }}>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Release Date</div>
                                <div>{new Date(game.releaseDate).toLocaleDateString()}</div>
                            </div>

                            <div style={{ marginBottom: '15px' }}>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Platforms</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '5px' }}>
                                    {game.platform.map(p => (
                                        <span key={p} style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>{p}</span>
                                    ))}
                                </div>
                            </div>

                            <div style={{ marginBottom: '15px' }}>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Developer</div>
                                <div>{game.developer || 'Unknown'}</div>
                            </div>

                            <div style={{ marginBottom: '15px' }}>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Publisher</div>
                                <div>{game.publisher || 'Unknown'}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GameDetail;
