import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const INDUSTRY_TYPES = [
    { value: 'textile', label: 'Textile' },
    { value: 'paper', label: 'Paper' },
    { value: 'power_plant', label: 'Power Plant' },
    { value: 'brick_cement', label: 'Brick & Cement' },
    { value: 'construction', label: 'Construction' },
];

const CITIES = [
    { name: 'Surat', lat: 21.1702, lng: 72.8311 },
    { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714 },
    { name: 'Rajkot', lat: 22.3039, lng: 70.8022 },
    { name: 'Vadodara', lat: 22.3072, lng: 73.1812 },
    { name: 'Navsari', lat: 20.9467, lng: 72.9520 },
];

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '', email: '', password: '', type: '',
        city: '', disposal_cost_baseline: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const city = CITIES.find(c => c.name === form.city) || CITIES[0];
            await register({
                ...form,
                location_lat: city.lat,
                location_lng: city.lng,
                city: city.name,
                disposal_cost_baseline: parseFloat(form.disposal_cost_baseline) || 0,
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.detail || 'Registration failed');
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
            {/* Left panel */}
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
                    top: '30%',
                    right: '10%',
                    width: 250,
                    height: 250,
                    background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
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
                        Join Synapse
                    </h1>
                    <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '1rem',
                        maxWidth: 320,
                        lineHeight: 1.6,
                    }}>
                        Register your industry and start contributing to the circular economy today.
                    </p>
                </div>
            </div>

            {/* Right panel */}
            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 48,
                background: 'var(--bg-primary)',
                overflowY: 'auto',
            }}>
                <div style={{ width: '100%', maxWidth: 420 }}>
                    <h2 style={{
                        fontSize: '1.75rem',
                        fontWeight: 700,
                        marginBottom: 8,
                        background: 'linear-gradient(135deg, #f1f5f9, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        Create Account
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: '0.9rem' }}>
                        Set up your industry profile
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
                        <div style={{ marginBottom: 16 }}>
                            <label className="form-label">Industry Name</label>
                            <input name="name" className="form-input" placeholder="Your Industry Name"
                                value={form.name} onChange={handleChange} required />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label className="form-label">Email</label>
                            <input name="email" type="email" className="form-input" placeholder="you@industry.com"
                                value={form.email} onChange={handleChange} required />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label className="form-label">Password</label>
                            <input name="password" type="password" className="form-input" placeholder="••••••••"
                                value={form.password} onChange={handleChange} required />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                            <div>
                                <label className="form-label">Industry Type</label>
                                <select name="type" className="form-select" value={form.type} onChange={handleChange} required>
                                    <option value="">Select type</option>
                                    {INDUSTRY_TYPES.map(t => (
                                        <option key={t.value} value={t.value}>{t.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="form-label">City</label>
                                <select name="city" className="form-select" value={form.city} onChange={handleChange} required>
                                    <option value="">Select city</option>
                                    {CITIES.map(c => (
                                        <option key={c.name} value={c.name}>{c.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div style={{ marginBottom: 24 }}>
                            <label className="form-label">Disposal Cost Baseline (₹/ton)</label>
                            <input name="disposal_cost_baseline" type="number" className="form-input"
                                placeholder="e.g. 3500"
                                value={form.disposal_cost_baseline} onChange={handleChange} />
                        </div>
                        <button type="submit" className="btn-primary" disabled={loading}
                            style={{ width: '100%', padding: '14px 24px', fontSize: '0.95rem' }}>
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>
                    </form>

                    <p style={{
                        textAlign: 'center',
                        marginTop: 24,
                        color: 'var(--text-muted)',
                        fontSize: '0.85rem',
                    }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
