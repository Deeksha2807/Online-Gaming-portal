import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [formData, setFormData] = useState({
        title: '', description: '', coverImage: '', genre: '', platform: '',
        releaseDate: '', developer: '', publisher: ''
    });

    useEffect(() => {
        fetchGames();
    }, []);

    const fetchGames = async () => {
        try {
            const { data } = await axios.get('/api/games?sort=newest');
            setGames(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleDeleteGame = async (id) => {
        if (window.confirm('Are you sure you want to delete this game? This cannot be undone.')) {
            try {
                await axios.delete(`/api/games/${id}`);
                setGames(games.filter(g => g._id !== id));
            } catch (err) {
                alert('Failed to delete game');
            }
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Convert comma-separated strings to arrays
            const dataToSend = {
                ...formData,
                genre: formData.genre.split(',').map(s => s.trim()),
                platform: formData.platform.split(',').map(s => s.trim())
            };

            await axios.post('/api/games', dataToSend);
            setShowAddModal(false);
            setFormData({
                title: '', description: '', coverImage: '', genre: '', platform: '',
                releaseDate: '', developer: '', publisher: ''
            });
            fetchGames();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to add game');
        }
    };

    return (
        <div className="container" style={{ padding: '40px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h1 className="text-gradient">ADMIN DASHBOARD</h1>
                <button className="btn" onClick={() => setShowAddModal(true)}>+ ADD GAME</button>
            </div>

            {showAddModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.8)', zIndex: 2000, display: 'flex',
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    <div className="card" style={{ width: '90%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h2 style={{ marginBottom: '20px' }}>Add New Game</h2>
                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gap: '15px' }}>
                                <input name="title" placeholder="Game Title" value={formData.title} onChange={handleChange} required />
                                <textarea name="description" placeholder="Description" rows="3" value={formData.description} onChange={handleChange} required></textarea>
                                <input name="coverImage" placeholder="Cover Image URL" value={formData.coverImage} onChange={handleChange} required />
                                <input name="genre" placeholder="Genres (comma separated)" value={formData.genre} onChange={handleChange} required />
                                <input name="platform" placeholder="Platforms (comma separated)" value={formData.platform} onChange={handleChange} required />
                                <input type="date" name="releaseDate" value={formData.releaseDate} onChange={handleChange} required />
                                <input name="developer" placeholder="Developer" value={formData.developer} onChange={handleChange} />
                                <input name="publisher" placeholder="Publisher" value={formData.publisher} onChange={handleChange} />
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button type="submit" className="btn">Add Game</button>
                                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="card">
                <h3 style={{ marginBottom: '20px' }}>Game Management ({games.length})</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                        <thead>
                            <tr style={{ background: 'rgba(255,255,255,0.05)', textAlign: 'left' }}>
                                <th style={{ padding: '15px' }}>Game</th>
                                <th style={{ padding: '15px' }}>Release Date</th>
                                <th style={{ padding: '15px' }}>Rating</th>
                                <th style={{ padding: '15px' }}>Reviews</th>
                                <th style={{ padding: '15px' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {games.map(game => (
                                <tr key={game._id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <td style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <img src={game.coverImage} alt={game.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                                        <Link to={`/game/${game._id}`} style={{ fontWeight: 'bold' }}>{game.title}</Link>
                                    </td>
                                    <td style={{ padding: '15px' }}>{new Date(game.releaseDate).toLocaleDateString()}</td>
                                    <td style={{ padding: '15px' }}>{game.averageRating} ★</td>
                                    <td style={{ padding: '15px' }}>{game.totalReviews}</td>
                                    <td style={{ padding: '15px' }}>
                                        <button
                                            onClick={() => handleDeleteGame(game._id)}
                                            style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer', fontWeight: 'bold' }}
                                        >
                                            DELETE
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
