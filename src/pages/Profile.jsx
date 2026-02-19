import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Profile() {
    const { user, logout } = useAuth();
    const [profile, setProfile] = useState(null);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ name: '', disposal_cost_baseline: '' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/auth/me');
            setProfile(res.data);
            setForm({
                name: res.data.name,
                disposal_cost_baseline: res.data.disposal_cost_baseline,
            });
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await api.patch('/auth/me', {
                name: form.name,
                disposal_cost_baseline: parseFloat(form.disposal_cost_baseline),
            });
            setProfile(res.data);
            setEditing(false);
        } catch (err) { console.error(err); }
        finally { setSaving(false); }
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
                <div className="spinner" style={{ width: 40, height: 40 }} />
            </div>
        );
    }

    if (!profile) return null;

    const STATS = [
        { label: 'Total Uploads', value: profile.total_uploads, color: '#f59e0b' },
        { label: 'Verified', value: profile.verified_count, color: '#22c55e' },
        { label: 'Reused', value: profile.reused_count, color: '#3b82f6' },
    ];

    return (
        <div className="page-container">
            <h1 className="page-title">Profile</h1>
            <p className="page-subtitle">Your industry profile and statistics</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 900 }}>
                {/* Profile Card */}
                <div className="glass-card animate-fade-in" style={{ padding: 28 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
                        <div style={{
                            width: 64, height: 64, borderRadius: 16,
                            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 800, fontSize: '1.5rem', color: '#0f172a',
                            flexShrink: 0,
                        }}>
                            {profile.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div>
                            {editing ? (
                                <input className="form-input" value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    style={{ marginBottom: 4 }} />
                            ) : (
                                <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>{profile.name}</div>
                            )}
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                                {profile.type?.replace('_', ' ')} • {profile.city}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '12px 16px', background: 'rgba(15,23,42,0.4)', borderRadius: 10,
                            border: '1px solid var(--border)',
                        }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email</span>
                            <span style={{ fontSize: '0.85rem' }}>{profile.email}</span>
                        </div>
                        <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '12px 16px', background: 'rgba(15,23,42,0.4)', borderRadius: 10,
                            border: '1px solid var(--border)',
                        }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Trust Score</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <div style={{
                                    width: 120, height: 6, borderRadius: 3, background: 'var(--border)',
                                    overflow: 'hidden',
                                }}>
                                    <div style={{
                                        width: `${profile.trust_score}%`, height: '100%', borderRadius: 3,
                                        background: 'linear-gradient(90deg, #f59e0b, #22c55e)',
                                    }} />
                                </div>
                                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent)' }}>
                                    {profile.trust_score}
                                </span>
                            </div>
                        </div>
                        <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '12px 16px', background: 'rgba(15,23,42,0.4)', borderRadius: 10,
                            border: '1px solid var(--border)',
                        }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Disposal Cost Baseline</span>
                            {editing ? (
                                <input type="number" className="form-input"
                                    value={form.disposal_cost_baseline}
                                    onChange={e => setForm({ ...form, disposal_cost_baseline: e.target.value })}
                                    style={{ width: 120, padding: '6px 10px', textAlign: 'right' }} />
                            ) : (
                                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                                    ₹{profile.disposal_cost_baseline}/ton
                                </span>
                            )}
                        </div>
                        <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '12px 16px', background: 'rgba(15,23,42,0.4)', borderRadius: 10,
                            border: '1px solid var(--border)',
                        }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location</span>
                            <span style={{ fontSize: '0.85rem' }}>
                                {profile.location_lat?.toFixed(4)}, {profile.location_lng?.toFixed(4)}
                            </span>
                        </div>
                    </div>

                    <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
                        {editing ? (
                            <>
                                <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ flex: 1 }}>
                                    {saving ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button className="btn-outline" onClick={() => setEditing(false)} style={{ flex: 1 }}>
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button className="btn-outline" onClick={() => setEditing(true)} style={{ flex: 1 }}>
                                Edit Profile
                            </button>
                        )}
                    </div>
                </div>

                {/* Stats Card */}
                <div className="glass-card animate-fade-in" style={{ padding: 28, animationDelay: '0.1s' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 24 }}>Statistics</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {STATS.map((stat, i) => (
                            <div key={i} style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '20px', background: 'rgba(15,23,42,0.4)', borderRadius: 12,
                                border: '1px solid var(--border)',
                            }}>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{stat.label}</span>
                                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: stat.color }}>
                                    {stat.value}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div style={{
                        marginTop: 24, padding: '16px 20px',
                        background: 'rgba(245, 158, 11, 0.06)',
                        border: '1px solid rgba(245, 158, 11, 0.15)',
                        borderRadius: 12,
                    }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent)', marginBottom: 8 }}>
                            Industry Type
                        </div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                            {profile.type?.replace('_', ' ')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
