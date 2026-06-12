import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{
            background: 'rgba(10, 10, 15, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--glass-border)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            padding: '1rem 0'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{
                    fontSize: '1.8rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: '800',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    <span className="text-gradient">GAMERS</span> PORTAL
                </Link>

                {/* Desktop Menu */}
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }} className="desktop-menu">
                    <Link to="/" style={{ color: 'var(--text-secondary)' }}>HOME</Link>

                    {user ? (
                        <>
                            {user.isAdmin && (
                                <Link to="/admin" style={{ color: 'var(--primary)' }}>DASHBOARD</Link>
                            )}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        background: 'var(--secondary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 'bold',
                                        color: 'white'
                                    }}>
                                        {user.username.charAt(0).toUpperCase()}
                                    </div>
                                    <span>{user.username}</span>
                                </Link>
                                <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                                    LOGOUT
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login">LOGIN</Link>
                            <Link to="/register" className="btn" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                                JOIN NOW
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
