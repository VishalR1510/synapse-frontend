import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.detail || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            display: 'flex',
            minHeight: '100vh',
            width: '100%',
        }}>
            {/* Left panel — branding */}
            <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 48,
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute',
                    top: '20%',
                    left: '10%',
                    width: 300,
                    height: 300,
                    background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
                    borderRadius: '50%',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '15%',
                    right: '15%',
                    width: 200,
                    height: 200,
                    background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)',
                    borderRadius: '50%',
                }} />
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                    <div style={{
                        width: 80,
                        height: 80,
                        borderRadius: 20,
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '2.5rem',
                        color: '#0f172a',
                        margin: '0 auto 24px',
                        boxShadow: '0 8px 32px rgba(245, 158, 11, 0.3)',
                    }}>
                        S
                    </div>
                    <h1 style={{
                        fontSize: '2.5rem',
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                        marginBottom: 12,
                        background: 'linear-gradient(135deg, #f1f5f9, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        Synapse
                    </h1>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '1rem',
                        maxWidth: 320,
                        lineHeight: 1.6,
                    }}>
                        Industrial Symbiosis Platform — connecting waste producers with compatible receivers for a circular economy.
                    </p>
                </div>
            </div>

            {/* Right panel — form */}
            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 48,
                background: 'var(--bg-primary)',
            }}>
                <div style={{ width: '100%', maxWidth: 400 }}>
                    <h2 style={{
                        fontSize: '1.75rem',
                        fontWeight: 700,
                        marginBottom: 8,
                        background: 'linear-gradient(135deg, #f1f5f9, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        Welcome back
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: '0.9rem' }}>
                        Sign in to your industry account
                    </p>

                    {error && (
                        <div style={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            borderRadius: 10,
                            padding: '12px 16px',
                            marginBottom: 20,
                            color: '#fca5a5',
                            fontSize: '0.85rem',
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: 20 }}>
                            <label className="form-label">Email</label>
                            <input type="email" className="form-input" placeholder="you@industry.com"
                                value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div style={{ marginBottom: 28 }}>
                            <label className="form-label">Password</label>
                            <input type="password" className="form-input" placeholder="••••••••"
                                value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn-primary"
                            disabled={loading}
                            style={{ width: '100%', padding: '14px 24px', fontSize: '0.95rem' }}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <p style={{
                        textAlign: 'center',
                        marginTop: 24,
                        color: 'var(--text-muted)',
                        fontSize: '0.85rem',
                    }}>
                        Don't have an account?{' '}
                        <Link to="/register" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
                            Register
                        </Link>
                    </p>

                    {/* Seed login hint */}
                    <div style={{
                        marginTop: 32,
                        padding: '14px 18px',
                        background: 'rgba(245, 158, 11, 0.06)',
                        border: '1px solid rgba(245, 158, 11, 0.15)',
                        borderRadius: 10,
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                    }}>
                        <div style={{ fontWeight: 600, color: 'var(--accent)', marginBottom: 6 }}>Demo Credentials</div>
                        <div>surat.textile@synapse.io / password123</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
