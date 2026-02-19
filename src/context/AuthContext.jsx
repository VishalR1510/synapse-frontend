import { createContext, useContext, useState, useEffect, useRef } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('synapse_token'));
    const [loading, setLoading] = useState(true);
    const skipMeCall = useRef(false);

    useEffect(() => {
        if (skipMeCall.current) {
            skipMeCall.current = false;
            return;
        }
        if (token) {
            api.get('/auth/me')
                .then(res => {
                    setUser(res.data);
                })
                .catch(() => {
                    localStorage.removeItem('synapse_token');
                    localStorage.removeItem('synapse_user');
                    setToken(null);
                    setUser(null);
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [token]);

    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        const { access_token } = res.data;
        localStorage.setItem('synapse_token', access_token);

        // Fetch profile with the new token explicitly
        const profile = await api.get('/auth/me', {
            headers: { Authorization: `Bearer ${access_token}` }
        });
        setUser(profile.data);

        // Skip the useEffect /auth/me call since we already have the profile  
        skipMeCall.current = true;
        setToken(access_token);
        return profile.data;
    };

    const register = async (data) => {
        const res = await api.post('/auth/register', data);
        const { access_token } = res.data;
        localStorage.setItem('synapse_token', access_token);

        // Fetch profile with the new token explicitly
        const profile = await api.get('/auth/me', {
            headers: { Authorization: `Bearer ${access_token}` }
        });
        setUser(profile.data);

        // Skip the useEffect /auth/me call since we already have the profile
        skipMeCall.current = true;
        setToken(access_token);
        return profile.data;
    };

    const logout = () => {
        localStorage.removeItem('synapse_token');
        localStorage.removeItem('synapse_user');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
