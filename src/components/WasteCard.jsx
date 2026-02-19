export default function WasteCard({ waste, onClick }) {
    const statusClass = {
        PENDING: 'badge-pending',
        VERIFIED: 'badge-verified',
        REJECTED: 'badge-rejected',
    }[waste.verification_status] || 'badge-pending';

    const statusLabel = {
        PENDING: 'Verification in progress...',
        VERIFIED: 'Waste Verified ✓',
        REJECTED: 'Rejected',
    }[waste.verification_status];

    const wasteIcons = {
        textile_sludge: '🏭',
        cotton_waste: '🧵',
        paper_sludge: '📄',
        fly_ash: '💨',
    };

    return (
        <div className="glass-card animate-fade-in" onClick={onClick}
            style={{ padding: 20, cursor: onClick ? 'pointer' : 'default' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '1.5rem' }}>{wasteIcons[waste.waste_type] || '♻️'}</span>
                    <div>
                        <div style={{ fontWeight: 600, fontSize: '0.95rem', textTransform: 'capitalize' }}>
                            {waste.waste_type?.replace('_', ' ')}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                            {new Date(waste.created_at).toLocaleDateString()}
                        </div>
                    </div>
                </div>
                <span className={`badge ${statusClass}`}>{statusLabel}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>Quantity</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{waste.quantity_tons} t</div>
                </div>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>pH</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{waste.pH}</div>
                </div>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: 2 }}>Moisture</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{waste.moisture_pct}%</div>
                </div>
            </div>
            {waste.verification_status === 'REJECTED' && waste.rejection_message && (
                <div style={{
                    marginTop: 12,
                    padding: '10px 14px',
                    background: 'rgba(239, 68, 68, 0.08)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                    borderRadius: 8,
                    fontSize: '0.8rem',
                    color: '#fca5a5',
                    lineHeight: 1.5,
                }}>
                    {waste.rejection_message}
                </div>
            )}
        </div>
    );
}
