export default function CertificateBadge({ certificate }) {
    if (!certificate) return null;

    return (
        <div style={{
            background: 'rgba(34, 197, 94, 0.08)',
            border: '1px solid rgba(34, 197, 94, 0.2)',
            borderRadius: 12,
            padding: '14px 18px',
            marginTop: 12,
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: 'rgba(34, 197, 94, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    color: 'var(--success)',
                }}>
                    ✓
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--success)' }}>
                    Safety Certificate
                </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Trace ID</div>
                    <div style={{
                        fontSize: '0.75rem',
                        fontFamily: 'monospace',
                        color: 'var(--text-secondary)',
                        marginTop: 2,
                    }}>
                        {certificate.trace_id?.slice(0, 8)}...
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Issued</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                        {new Date(certificate.issued_at).toLocaleDateString()}
                    </div>
                </div>
            </div>
        </div>
    );
}
