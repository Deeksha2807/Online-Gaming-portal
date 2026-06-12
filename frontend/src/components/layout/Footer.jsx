import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={{
            background: 'var(--card-bg)',
            borderTop: '1px solid var(--glass-border)',
            padding: '40px 0',
            marginTop: 'auto'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '40px',
                    marginBottom: '40px'
                }}>
                    <div>
                        <h3 className="text-gradient" style={{ marginBottom: '20px' }}>GAMERS PORTAL</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            The ultimate destination for game reviews, ratings, and discovering your next favorite adventure.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <li><Link to="/" style={{ color: 'var(--text-secondary)' }}>Home</Link></li>
                            <li><Link to="/login" style={{ color: 'var(--text-secondary)' }}>Login</Link></li>
                            <li><Link to="/register" style={{ color: 'var(--text-secondary)' }}>Register</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Connect</h4>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <a href="#" style={{ color: 'var(--primary)' }}>Twitter</a>
                            <a href="#" style={{ color: 'var(--secondary)' }}>Discord</a>
                            <a href="#" style={{ color: 'var(--accent)' }}>GitHub</a>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid var(--glass-border)',
                    paddingTop: '20px',
                    textAlign: 'center',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem'
                }}>
                    &copy; {new Date().getFullYear()} Gamers Portal. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
