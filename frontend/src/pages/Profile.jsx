import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';
import StarRating from '../components/ui/StarRating';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchUserReviews();
        }
    }, [user]);

    const fetchUserReviews = async () => {
        try {
            const { data } = await axios.get(`/api/reviews/user/${user._id}`);
            setReviews(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <div className="card" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '30px', padding: '40px' }}>
                <div style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    background: 'var(--secondary)',
                    color: 'white',
                    display: 'flex',
                    fontSize: '3rem',
                    fontWeight: 'bold',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(176, 38, 255, 0.5)'
                }}>
                    {user?.username.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h1 style={{ marginBottom: '10px' }}>{user?.username}</h1>
                    <div style={{ color: 'var(--text-secondary)' }}>{user?.email}</div>
                    <div style={{ marginTop: '10px' }}>
                        <span style={{
                            background: user?.isAdmin ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                            color: 'var(--dark-bg)',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontWeight: 'bold',
                            fontSize: '0.8rem'
                        }}>
                            {user?.isAdmin ? 'ADMINISTRATOR' : 'MEMBER'}
                        </span>
                    </div>
                </div>
            </div>

            <h2 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
                My Reviews ({reviews.length})
            </h2>

            {loading ? (
                <div className="loader"></div>
            ) : reviews.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                    You haven't written any reviews yet. <Link to="/" style={{ color: 'var(--primary)' }}>Go rate some games!</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '20px' }}>
                    {reviews.map(review => (
                        <div key={review._id} className="card" style={{ display: 'flex', gap: '20px' }}>
                            <img
                                src={review.game.coverImage}
                                alt={review.game.title}
                                style={{ width: '80px', height: '110px', objectFit: 'cover', borderRadius: '4px' }}
                            />
                            <div style={{ flex: 1 }}>
                                <Link to={`/game/${review.game._id}`}>
                                    <h3 style={{ marginBottom: '5px' }}>{review.game.title}</h3>
                                </Link>
                                <div style={{ marginBottom: '10px' }}>
                                    <StarRating rating={review.rating} readOnly={true} />
                                </div>
                                <p style={{ color: '#ddd' }}>{review.comment}</p>
                                <div style={{ marginTop: '10px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    Posted on {new Date(review.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Profile;
