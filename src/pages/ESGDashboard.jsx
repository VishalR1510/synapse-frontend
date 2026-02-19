import { useState, useEffect } from 'react';
import api from '../api/axios';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell,
    Area, AreaChart,
} from 'recharts';

const COLORS = ['#f59e0b', '#1e293b'];

export default function ESGDashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/esg/dashboard')
            .then(res => setData(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
                <div className="spinner" style={{ width: 40, height: 40 }} />
            </div>
        );
    }

    if (!data || data.waste_diverted_tons === 0) {
        return (
            <div className="page-container">
                <h1 className="page-title">ESG Dashboard</h1>
                <p className="page-subtitle">Environmental, Social & Governance metrics from verified reuse</p>
                <div className="glass-card" style={{ padding: 60, textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: 16 }}>🌱</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>
                        No ESG Data Yet
                    </div>
                    <div style={{ color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto', lineHeight: 1.6 }}>
                        ESG metrics are calculated from completed (REUSED) exchanges only.
                        Complete your first exchange to see environmental and economic impact data here.
                    </div>
                </div>
            </div>
        );
    }

    const circularityData = [
        { name: 'Diverted', value: data.circularity_pct },
        { name: 'Remaining', value: 100 - data.circularity_pct },
    ];

    const METRIC_CARDS = [
        { label: 'Waste Diverted', value: `${data.waste_diverted_tons}t`, icon: '♻️', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
        { label: 'CO₂ Avoided', value: `${(data.co2_avoided_kg / 1000).toFixed(1)}t`, icon: '🌍', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
        { label: 'Cost Saved', value: `₹${(data.disposal_cost_saved / 1000).toFixed(0)}K`, icon: '💰', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
        { label: 'Reuse Success', value: `${data.reuse_success_rate}%`, icon: '📈', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
    ];

    return (
        <div className="page-container">
            <h1 className="page-title">ESG Dashboard</h1>
            <p className="page-subtitle">Environmental, Social & Governance metrics from verified reuse</p>

            {/* Metric Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 32 }}>
                {METRIC_CARDS.map((card, i) => (
                    <div key={i} className="metric-card animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                            <div style={{
                                width: 44, height: 44, borderRadius: 12,
                                background: card.bg,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.3rem',
                            }}>
                                {card.icon}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{card.label}</div>
                        </div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 700, color: card.color }}>
                            {card.value}
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
                {/* Bar Chart — Monthly Savings */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 20 }}>Monthly Savings (₹)</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={data.monthly_data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
                            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{
                                    background: '#1e293b',
                                    border: '1px solid #334155',
                                    borderRadius: 8,
                                    color: '#f1f5f9',
                                    fontSize: '0.8rem',
                                }}
                            />
                            <Bar dataKey="cost_saved" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Donut — Circularity */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 20 }}>Circularity Rate</h3>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={circularityData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={110}
                                    dataKey="value"
                                    startAngle={90}
                                    endAngle={-270}
                                >
                                    {circularityData.map((_, idx) => (
                                        <Cell key={idx} fill={COLORS[idx]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        background: '#1e293b',
                                        border: '1px solid #334155',
                                        borderRadius: 8,
                                        color: '#f1f5f9',
                                        fontSize: '0.8rem',
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: -40, position: 'relative', zIndex: 1 }}>
                        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent)' }}>
                            {data.circularity_pct}%
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            of waste diverted
                        </div>
                    </div>
                </div>
            </div>

            {/* Line Chart — CO₂ Trend */}
            <div className="glass-card" style={{ padding: 24 }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 20 }}>CO₂ Avoided Trend (kg)</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={data.monthly_data}>
                        <defs>
                            <linearGradient id="co2Gradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.15)" />
                        <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{
                                background: '#1e293b',
                                border: '1px solid #334155',
                                borderRadius: 8,
                                color: '#f1f5f9',
                                fontSize: '0.8rem',
                            }}
                        />
                        <Area type="monotone" dataKey="co2_avoided" stroke="#22c55e" fillOpacity={1} fill="url(#co2Gradient)" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
