import { useState, useEffect } from 'react';
import api from '../api/axios';

const PIPELINE = ['REQUESTED', 'ACCEPTED', 'IN_TRANSIT', 'REUSED'];

export default function ExchangeTracker() {
    const [exchanges, setExchanges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(null);

    useEffect(() => { fetchExchanges(); }, []);

    const fetchExchanges = async () => {
        try {
            const res = await api.get('/exchanges/my-exchanges');
            setExchanges(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const advanceStatus = async (exchange) => {
        const currentIdx = PIPELINE.indexOf(exchange.status);
        if (currentIdx >= PIPELINE.length - 1) return;
        const nextStatus = PIPELINE[currentIdx + 1];
        setUpdating(exchange.id);
        try {
            await api.patch(`/exchanges/${exchange.id}/status`, { status: nextStatus });
            fetchExchanges();
        } catch (err) { console.error(err); }
        finally { setUpdating(null); }
    };

    const getStepStyle = (step, currentStatus) => {
        const currentIdx = PIPELINE.indexOf(currentStatus);
        const stepIdx = PIPELINE.indexOf(step);
        if (stepIdx < currentIdx) return 'pipeline-complete';
        if (stepIdx === currentIdx) return 'pipeline-active';
        return 'pipeline-inactive';
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
                <div className="spinner" style={{ width: 40, height: 40 }} />
            </div>
        );
    }

    return (
        <div className="page-container">
            <h1 className="page-title">Exchange Tracker</h1>
            <p className="page-subtitle">Track and manage your waste exchange pipeline</p>

            {exchanges.length === 0 ? (
                <div className="glass-card" style={{ padding: 60, textAlign: 'center' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>⟳</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        No exchanges yet. Request an exchange from the Matches page.
                    </div>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    {exchanges.map((ex, i) => (
                        <div key={ex.id} className="glass-card animate-fade-in" style={{ padding: 24, animationDelay: `${i * 0.08}s` }}>
                            {/* Header */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: '1rem', marginBottom: 4 }}>
                                        Exchange #{ex.id}
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        {ex.producer_name} → {ex.receiver_name}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                                        {ex.waste_type?.replace('_', ' ')}
                                    </div>
                                    <div style={{ fontWeight: 600, color: 'var(--accent)' }}>
                                        {ex.quantity_tons}t
                                    </div>
                                </div>
                            </div>

                            {/* Pipeline */}
                            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                                {PIPELINE.map((step, idx) => (
                                    <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <div className={`pipeline-step ${getStepStyle(step, ex.status)}`}>
                                            {PIPELINE.indexOf(ex.status) > idx ? '✓' : ''} {step.replace('_', ' ')}
                                        </div>
                                        {idx < PIPELINE.length - 1 && (
                                            <div style={{
                                                width: 24,
                                                height: 2,
                                                background: PIPELINE.indexOf(ex.status) > idx
                                                    ? 'var(--success)'
                                                    : 'var(--border)',
                                            }} />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Info + Action */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', gap: 24 }}>
                                    <div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Net Benefit</div>
                                        <div style={{ fontWeight: 600, color: 'var(--success)', fontSize: '0.9rem' }}>
                                            ₹{ex.net_benefit?.toLocaleString()}
                                        </div>
                                    </div>
                                    {ex.confirmed_at && (
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Confirmed</div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                                {new Date(ex.confirmed_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {ex.status !== 'REUSED' && (
                                    <button
                                        className={ex.status === 'IN_TRANSIT' ? 'btn-success' : 'btn-primary'}
                                        onClick={() => advanceStatus(ex)}
                                        disabled={updating === ex.id}
                                        style={{ fontSize: '0.8rem', padding: '10px 20px' }}
                                    >
                                        {updating === ex.id ? 'Updating...' : (
                                            ex.status === 'REQUESTED' ? 'Accept' :
                                                ex.status === 'ACCEPTED' ? 'Mark In Transit' :
                                                    ex.status === 'IN_TRANSIT' ? 'Confirm Reused' : 'Next'
                                        )}
                                    </button>
                                )}

                                {ex.status === 'REUSED' && (
                                    <span className="badge badge-verified" style={{ fontSize: '0.8rem', padding: '8px 16px' }}>
                                        ✓ Completed
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
