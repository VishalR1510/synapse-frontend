import { useState, useEffect } from 'react';
import api from '../api/axios';
import MatchCard from '../components/MatchCard';

export default function MatchResults() {
    const [uploads, setUploads] = useState([]);
    const [selectedWaste, setSelectedWaste] = useState(null);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [matchLoading, setMatchLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        api.get('/waste/my-uploads').then(res => {
            const verified = res.data.filter(u => u.verification_status === 'VERIFIED');
            setUploads(verified);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    const handleSelectWaste = async (waste) => {
        setSelectedWaste(waste);
        setMessage('');
        try {
            const res = await api.get(`/matches/${waste.id}`);
            setMatches(res.data);
        } catch {
            setMatches([]);
        }
    };

    const handleRunMatching = async () => {
        if (!selectedWaste) return;
        setMatchLoading(true);
        setMessage('');
        try {
            const res = await api.post(`/matches/run/${selectedWaste.id}`);
            setMatches(res.data);
            if (res.data.length === 0) {
                setMessage('No compatible receivers found within distance limits.');
            }
        } catch (err) {
            setMessage(err.response?.data?.detail || 'Matching failed');
        } finally {
            setMatchLoading(false);
        }
    };

    const handleRequestExchange = async (matchId) => {
        try {
            await api.post('/exchanges/request', { match_id: matchId });
            setMessage('Exchange requested successfully!');
        } catch (err) {
            setMessage(err.response?.data?.detail || 'Request failed');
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
            <h1 className="page-title">Match Results</h1>
            <p className="page-subtitle">Find compatible receivers for your verified waste</p>

            <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24 }}>
                {/* Waste selector */}
                <div>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 12, color: 'var(--text-secondary)' }}>
                        Verified Uploads
                    </h3>
                    {uploads.length === 0 ? (
                        <div className="glass-card" style={{ padding: 24, textAlign: 'center' }}>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                No verified waste uploads yet
                            </div>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {uploads.map(upload => (
                                <button key={upload.id} onClick={() => handleSelectWaste(upload)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12,
                                        padding: '14px 16px',
                                        background: selectedWaste?.id === upload.id
                                            ? 'rgba(245, 158, 11, 0.1)'
                                            : 'rgba(30, 41, 59, 0.5)',
                                        border: selectedWaste?.id === upload.id
                                            ? '1px solid rgba(245, 158, 11, 0.3)'
                                            : '1px solid var(--border)',
                                        borderRadius: 10,
                                        cursor: 'pointer',
                                        color: 'var(--text-primary)',
                                        fontFamily: 'Inter, sans-serif',
                                        textAlign: 'left',
                                        width: '100%',
                                        transition: 'all 0.2s ease',
                                    }}>
                                    <span style={{ fontSize: '1.2rem' }}>
                                        {{ textile_sludge: '🏭', cotton_waste: '🧵', paper_sludge: '📄', fly_ash: '💨' }[upload.waste_type] || '♻️'}
                                    </span>
                                    <div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 500, textTransform: 'capitalize' }}>
                                            {upload.waste_type?.replace('_', ' ')}
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                            {upload.quantity_tons}t
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Results */}
                <div>
                    {selectedWaste ? (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>
                                    Matches for {selectedWaste.waste_type?.replace('_', ' ')} ({selectedWaste.quantity_tons}t)
                                </h3>
                                <button className="btn-primary" onClick={handleRunMatching} disabled={matchLoading}>
                                    {matchLoading ? 'Finding...' : '🔍 Run Matching'}
                                </button>
                            </div>

                            {message && (
                                <div style={{
                                    padding: '12px 16px',
                                    borderRadius: 10,
                                    marginBottom: 16,
                                    fontSize: '0.85rem',
                                    background: message.includes('success') ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)',
                                    border: `1px solid ${message.includes('success') ? 'rgba(34,197,94,0.3)' : 'rgba(245,158,11,0.3)'}`,
                                    color: message.includes('success') ? '#22c55e' : '#f59e0b',
                                }}>
                                    {message}
                                </div>
                            )}

                            {matches.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    {matches.map((match, i) => (
                                        <div key={match.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                                            <MatchCard match={match} onRequestExchange={handleRequestExchange} />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="glass-card" style={{ padding: 40, textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: 12 }}>⇄</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        Click "Run Matching" to find compatible receivers
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="glass-card" style={{ padding: 60, textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>🔗</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                Select a verified waste upload to view or run matches
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
