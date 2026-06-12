import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (userInfo) {
            setUser(userInfo);
            if (userInfo.token) {
                axios.defaults.headers.common['Authorization'] = `Bearer ${userInfo.token}`;
            }
        }
        setLoading(false);

        // Interceptor to handle token expiration or invalid user
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response && (error.response.status === 401 || error.response.status === 403)) {
                    logout();
                }
                return Promise.reject(error);
            }
        );

        return () => {
            axios.interceptors.response.eject(interceptor);
        };
    }, []);

    const login = async (email, password) => {
        try {
            setError(null);
            const { data } = await axios.post('/api/auth/login', { email, password });
            setUser(data);
            // Set token on login
            if (data.token) {
                axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
            }
            localStorage.setItem('userInfo', JSON.stringify(data));
            return true;
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
            return false;
        }
    };

    const register = async (username, email, password) => {
        try {
            setError(null);
            const { data } = await axios.post('/api/auth/register', { username, email, password });
            setUser(data);
            // Set token on register
            if (data.token) {
                axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
            }
            localStorage.setItem('userInfo', JSON.stringify(data));
            return true;
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem('userInfo');
        // Remove token on logout
        delete axios.defaults.headers.common['Authorization'];
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
