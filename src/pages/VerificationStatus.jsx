import { useState, useEffect } from 'react';
import api from '../api/axios';
import WasteCard from '../components/WasteCard';
import CertificateBadge from '../components/CertificateBadge';

export default function VerificationStatus() {
    const [uploads, setUploads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expanded, setExpanded] = useState(null);
    const [certificates, setCertificates] = useState({});

    useEffect(() => {
        fetchUploads();
    }, []);

    const fetchUploads = async () => {
        try {
            const res = await api.get('/waste/my-uploads');
            setUploads(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleExpand = async (upload) => {
        if (expanded === upload.id) {
            setExpanded(null);
            return;
        }
        setExpanded(upload.id);

        if (upload.verification_status === 'VERIFIED' && !certificates[upload.id]) {
            try {
                const res = await api.get(`/waste/${upload.id}/status`);
                if (res.data.certificate) {
                    setCertificates(prev => ({ ...prev, [upload.id]: res.data.certificate }));
                }
            } catch (err) {
                console.error(err);
            }
        }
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
            <h1 className="page-title">Verification Status</h1>
            <p className="page-subtitle">Track the verification status of all your waste uploads</p>

            {/* Filter badges */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                {['ALL', 'VERIFIED', 'PENDING', 'REJECTED'].map(status => {
                    const count = status === 'ALL' ? uploads.length : uploads.filter(u => u.verification_status === status).length;
                    return (
                        <div key={status} style={{
                            padding: '8px 16px',
                            borderRadius: 8,
                            background: 'rgba(30, 41, 59, 0.5)',
                            border: '1px solid var(--border)',
                            fontSize: '0.8rem',
                            color: 'var(--text-secondary)',
                        }}>
                            {status} <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{count}</span>
                        </div>
                    );
                })}
            </div>

            {uploads.length === 0 ? (
                <div className="glass-card" style={{ padding: 48, textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', marginBottom: 12 }}>📋</div>
                    <div style={{ color: 'var(--text-muted)' }}>No uploads yet</div>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {uploads.map((upload, i) => (
                        <div key={upload.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                            <WasteCard waste={upload} onClick={() => handleExpand(upload)} />
                            {expanded === upload.id && upload.verification_status === 'VERIFIED' && (
                                <div style={{ marginTop: -8, paddingLeft: 20, paddingRight: 20 }}>
                                    <CertificateBadge certificate={certificates[upload.id]} />
                                </div>
                            )}
                            {expanded === upload.id && upload.verification_status === 'PENDING' && (
                                <div style={{
                                    marginTop: -8,
                                    padding: '16px 20px',
                                    background: 'rgba(100, 116, 139, 0.08)',
                                    border: '1px solid rgba(100, 116, 139, 0.2)',
                                    borderRadius: '0 0 12px 12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                }}>
                                    <div className="spinner" />
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                        Verification in progress...
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
