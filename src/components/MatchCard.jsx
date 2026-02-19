export default function MatchCard({ match, onRequestExchange }) {
    const tierClass = {
        HIGH: 'badge-high',
        CONDITIONAL: 'badge-conditional',
        REJECTED: 'badge-rejected',
    }[match.priority_tier] || 'badge-pending';

    return (
        <div className="glass-card animate-fade-in" style={{ padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                    <div style={{ fontWeight: 600, fontSize: '1rem' }}>{match.receiver_name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        {match.receiver_city} • {match.receiver_type?.replace('_', ' ')}
                    </div>
                </div>
                <span className={`badge ${tierClass}`}>
                    {match.priority_tier} Priority
                </span>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr 1fr',
                gap: 12,
                marginBottom: 16,
            }}>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>Distance</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{match.distance_km} km</div>
                </div>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>Transport</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--error)' }}>
                        ₹{match.transport_cost?.toLocaleString()}
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>Reuse Benefit</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--success)' }}>
                        ₹{match.reuse_benefit?.toLocaleString()}
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>Net Benefit</div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--accent)' }}>
                        ₹{match.net_benefit?.toLocaleString()}
                    </div>
                </div>
            </div>

            {onRequestExchange && (
                <button className="btn-primary" onClick={() => onRequestExchange(match.id)}
                    style={{ width: '100%' }}>
                    Request Exchange
                </button>
            )}
        </div>
    );
}
