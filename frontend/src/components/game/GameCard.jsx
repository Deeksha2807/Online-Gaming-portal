import { Link } from 'react-router-dom';
import StarRating from '../ui/StarRating';

const GameCard = ({ game }) => {
    return (
        <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{
                position: 'relative',
                paddingTop: '56.25%',
                overflow: 'hidden',
                borderRadius: '8px',
                marginBottom: '15px'
            }}>
                <img
                    src={game.coverImage}
                    alt={game.title}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1.0)'}
                />
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(0,0,0,0.7)',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    color: 'var(--primary)',
                    fontWeight: 'bold'
                }}>
                    {game.averageRating} ★
                </div>
            </div>

            <h3 style={{ fontSize: '1.2rem', marginBottom: '10px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {game.title}
            </h3>

            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '10px' }}>
                {game.genre.slice(0, 3).map((g, index) => (
                    <span key={index} style={{
                        fontSize: '0.7rem',
                        background: 'rgba(255, 255, 255, 0.1)',
                        padding: '2px 6px',
                        borderRadius: '4px'
                    }}>
                        {g}
                    </span>
                ))}
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {new Date(game.releaseDate).getFullYear()}
                </span>
                <Link to={`/game/${game._id}`} className="btn" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                    VIEW
                </Link>
            </div>
        </div>
    );
};

export default GameCard;
