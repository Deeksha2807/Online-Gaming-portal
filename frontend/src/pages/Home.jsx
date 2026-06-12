import { useState, useEffect } from 'react';
import axios from 'axios';
import GameCard from '../components/game/GameCard';

const Home = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter states
    const [search, setSearch] = useState('');
    const [genre, setGenre] = useState('');
    const [platform, setPlatform] = useState('');
    const [sort, setSort] = useState('newest');

    const genres = [
        'RPG', 'Action', 'Adventure', 'FPS', 'Strategy', 'Indie', 'Simulation',
        'Racing', 'Sports', 'Horror', 'Fighting', 'Puzzle', 'MMORPG', 'Battle Royale', 'Open World'
    ];
    const platforms = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile', 'VR', 'Mac'];

    useEffect(() => {
        fetchGames();
    }, [genre, platform, sort]); // Fetch when filters change

    const fetchGames = async () => {
        try {
            setLoading(true);
            let query = `?sort=${sort}`;
            if (search) query += `&search=${search}`;
            if (genre) query += `&genre=${genre}`;
            if (platform) query += `&platform=${platform}`;

            const { data } = await axios.get(`/api/games${query}`);
            setGames(data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load games');
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchGames();
    };

    return (
        <div style={{ paddingBottom: '40px' }}>
            {/* Hero Section */}
            <div style={{
                height: '400px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                background: 'linear-gradient(rgba(10, 10, 15, 0.7), var(--dark-bg)), url("https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600") no-repeat center/cover',
                marginBottom: '40px',
                borderRadius: '0 0 20px 20px',
                borderBottom: '1px solid var(--primary)'
            }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', textShadow: '0 0 20px rgba(0, 255, 255, 0.5)' }}>
                    <span className="text-gradient">DISCOVER</span> YOUR NEXT ADVENTURE
                </h1>
                <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 20px', color: 'var(--text-secondary)' }}>
                    Explore the best games, read honest reviews from the community, and share your own gaming experiences.
                </p>
            </div>

            <div className="container">
                {/* Search & Filters */}
                <div className="card" style={{ marginBottom: '40px', padding: '20px' }}>
                    <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                        <input
                            type="text"
                            placeholder="Search games..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                            <option value="">All Genres</option>
                            {genres.map(g => <option key={g} value={g}>{g}</option>)}
                        </select>

                        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
                            <option value="">All Platforms</option>
                            {platforms.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>

                        <select value={sort} onChange={(e) => setSort(e.target.value)}>
                            <option value="newest">Newest Releases</option>
                            <option value="rating">Highest Rated</option>
                            <option value="popular">Most Popular</option>
                        </select>

                        <button type="submit" className="btn" style={{ padding: '10px' }}>FILTER</button>
                    </form>
                </div>

                {/* Game Grid */}
                {loading ? (
                    <div className="loader"></div>
                ) : error ? (
                    <div style={{ textAlign: 'center', color: '#ff4444' }}>{error}</div>
                ) : (
                    <>
                        <h2 style={{ marginBottom: '20px', borderLeft: '4px solid var(--primary)', paddingLeft: '15px' }}>
                            {games.length} GAMES FOUND
                        </h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                            gap: '30px'
                        }}>
                            {games.map(game => (
                                <GameCard key={game._id} game={game} />
                            ))}
                        </div>

                        {games.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
                                No games found matching your criteria.
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;
