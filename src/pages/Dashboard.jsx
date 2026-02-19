import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ uploads: 0, verified: 0, matches: 0, co2: 0 });
    const [recentUploads, setRecentUploads] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/waste/my-uploads'),
            api.get('/esg/dashboard'),
            api.get('/exchanges/my-exchanges'),
        ]).then(([uploadsRes, esgRes, exchangesRes]) => {
            const uploads = uploadsRes.data;
            const esg = esgRes.data;
            setStats({
                uploads: uploads.length,
                verified: uploads.filter(u => u.verification_status === 'VERIFIED').length,
                matches: exchangesRes.data.length,
                co2: esg.co2_avoided_kg,
            });
            setRecentUploads(uploads.slice(0, 5));
        }).catch(() => { }).finally(() => setLoading(false));
    }, []);

    const METRIC_CARDS = [
        { label: 'Total Uploads', value: stats.uploads, icon: '↑', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
        { label: 'Verified Waste', value: stats.verified, icon: '✓', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
        { label: 'Active Exchanges', value: stats.matches, icon: '⇄', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
        { label: 'CO₂ Avoided', value: `${(stats.co2 / 1000).toFixed(1)}t`, icon: '◈', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
    ];

    const QUICK_ACTIONS = [
        { label: 'Upload Waste', path: '/upload', icon: '↑', color: '#f59e0b' },
        { label: 'View Matches', path: '/matches', icon: '⇄', color: '#22c55e' },
        { label: 'ESG Report', path: '/esg', icon: '◈', color: '#3b82f6' },
    ];

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
                <div className="spinner" style={{ width: 40, height: 40 }} />
            </div>
        );
    }

    return (
        <div className="page-container">
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Overview of your industrial symbiosis activity</p>

            {/* Metric Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 32 }}>
                {METRIC_CARDS.map((card, i) => (
                    <div key={i} className="metric-card animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                            <div style={{
                                width: 44,
                                height: 44,
                                borderRadius: 12,
                                background: card.bg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.2rem',
                                color: card.color,
                            }}>
                                {card.icon}
                            </div>
                        </div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 700, color: card.color, marginBottom: 4 }}>
                            {card.value}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{card.label}</div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
                {/* Recent Activity */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20, color: 'var(--text-primary)' }}>
                        Recent Activity
                    </h3>
                    {recentUploads.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                            No uploads yet. Start by uploading waste!
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {recentUploads.map((upload, i) => (
                                <div key={i} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '12px 16px',
                                    background: 'rgba(15, 23, 42, 0.4)',
                                    borderRadius: 10,
                                    border: '1px solid var(--border)',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <span style={{ fontSize: '1.2rem' }}>
                                            {{ textile_sludge: '🏭', cotton_waste: '🧵', paper_sludge: '📄', fly_ash: '💨' }[upload.waste_type] || '♻️'}
                                        </span>
                                        <div>
                                            <div style={{ fontSize: '0.85rem', fontWeight: 500, textTransform: 'capitalize' }}>
                                                {upload.waste_type?.replace('_', ' ')}
                                            </div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                                {upload.quantity_tons}t • {new Date(upload.created_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`badge ${upload.verification_status === 'VERIFIED' ? 'badge-verified' :
                                            upload.verification_status === 'REJECTED' ? 'badge-rejected' : 'badge-pending'
                                        }`} style={{ fontSize: '0.65rem' }}>
                                        {upload.verification_status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20, color: 'var(--text-primary)' }}>
                        Quick Actions
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {QUICK_ACTIONS.map((action, i) => (
                            <button key={i} onClick={() => navigate(action.path)} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 14,
                                padding: '16px 20px',
                                background: 'rgba(15, 23, 42, 0.4)',
                                border: '1px solid var(--border)',
                                borderRadius: 12,
                                cursor: 'pointer',
                                transition: 'all 0.25s ease',
                                color: 'var(--text-primary)',
                                fontSize: '0.9rem',
                                fontWeight: 500,
                                fontFamily: 'Inter, sans-serif',
                            }}
                                onMouseEnter={e => { e.target.style.borderColor = action.color; e.target.style.transform = 'translateX(4px)'; }}
                                onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.transform = 'none'; }}
                            >
                                <span style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 10,
                                    background: `${action.color}15`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1rem',
                                    color: action.color,
                                    flexShrink: 0,
                                }}>
                                    {action.icon}
                                </span>
                                {action.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
