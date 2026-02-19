import { useState } from 'react';
import api from '../api/axios';

const WASTE_TYPES = [
    { value: 'textile_sludge', label: 'Textile Sludge' },
    { value: 'cotton_waste', label: 'Cotton Waste' },
    { value: 'paper_sludge', label: 'Paper Sludge' },
    { value: 'fly_ash', label: 'Fly Ash' },
];

export default function UploadWaste() {
    const [form, setForm] = useState({
        waste_type: '', quantity_tons: '', moisture_pct: '',
        pH: '', hazard_classification: 'non-hazardous', disposal_cost: '',
    });
    const [labReport, setLabReport] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setResult(null);
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('waste_type', form.waste_type);
            formData.append('quantity_tons', form.quantity_tons);
            formData.append('moisture_pct', form.moisture_pct);
            formData.append('pH', form.pH);
            formData.append('hazard_classification', form.hazard_classification);
            formData.append('disposal_cost', form.disposal_cost);
            if (labReport) formData.append('lab_report', labReport);

            const res = await api.post('/waste/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setResult(res.data);
        } catch (err) {
            setError(err.response?.data?.detail || 'Upload failed');
        } finally {
            setLoading(false);
        }
    };

    const handleResubmit = () => {
        setResult(null);
        setError('');
    };

    return (
        <div className="page-container">
            <h1 className="page-title">Upload Waste</h1>
            <p className="page-subtitle">Submit a new waste upload for verification and matching</p>

            <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1fr' : '1fr', gap: 24, maxWidth: result ? 1000 : 600 }}>
                {/* Form */}
                <div className="glass-card animate-fade-in" style={{ padding: 28 }}>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: 18 }}>
                            <label className="form-label">Waste Type</label>
                            <select name="waste_type" className="form-select" value={form.waste_type} onChange={handleChange} required>
                                <option value="">Select waste type</option>
                                {WASTE_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                            </select>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
                            <div>
                                <label className="form-label">Quantity (tons)</label>
                                <input name="quantity_tons" type="number" step="0.1" className="form-input"
                                    placeholder="e.g. 50" value={form.quantity_tons} onChange={handleChange} required />
                            </div>
                            <div>
                                <label className="form-label">Disposal Cost (₹/ton)</label>
                                <input name="disposal_cost" type="number" step="0.01" className="form-input"
                                    placeholder="e.g. 3500" value={form.disposal_cost} onChange={handleChange} required />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
                            <div>
                                <label className="form-label">Moisture %</label>
                                <input name="moisture_pct" type="number" step="0.1" className="form-input"
                                    placeholder="e.g. 35" value={form.moisture_pct} onChange={handleChange} required />
                            </div>
                            <div>
                                <label className="form-label">pH Level</label>
                                <input name="pH" type="number" step="0.1" className="form-input"
                                    placeholder="e.g. 7.2" value={form.pH} onChange={handleChange} required />
                            </div>
                        </div>

                        <div style={{ marginBottom: 18 }}>
                            <label className="form-label">Hazard Classification</label>
                            <select name="hazard_classification" className="form-select"
                                value={form.hazard_classification} onChange={handleChange} required>
                                <option value="non-hazardous">Non-Hazardous</option>
                                <option value="hazardous">Hazardous</option>
                            </select>
                        </div>

                        <div style={{ marginBottom: 24 }}>
                            <label className="form-label">Lab Report (PDF)</label>
                            <div style={{
                                border: '2px dashed var(--border)',
                                borderRadius: 12,
                                padding: '20px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                background: 'rgba(15, 23, 42, 0.3)',
                            }}
                                onClick={() => document.getElementById('lab-report-input').click()}>
                                <input id="lab-report-input" type="file" accept=".pdf,.doc,.docx"
                                    style={{ display: 'none' }}
                                    onChange={(e) => setLabReport(e.target.files[0])} />
                                {labReport ? (
                                    <div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--success)' }}>
                                            ✓ {labReport.name}
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4 }}>
                                            Click to change
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>📄</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                            Click to upload lab report
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {error && (
                            <div style={{
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                borderRadius: 10,
                                padding: '12px 16px',
                                marginBottom: 16,
                                color: '#fca5a5',
                                fontSize: '0.85rem',
                            }}>
                                {error}
                            </div>
                        )}

                        <button type="submit" className="btn-primary" disabled={loading}
                            style={{ width: '100%', padding: '14px' }}>
                            {loading ? 'Uploading & Verifying...' : 'Submit for Verification'}
                        </button>
                    </form>
                </div>

                {/* Result */}
                {result && (
                    <div className="glass-card animate-fade-in" style={{ padding: 28 }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20 }}>
                            Verification Result
                        </h3>

                        {result.verification_status === 'VERIFIED' && (
                            <div>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    marginBottom: 20,
                                    padding: '16px 20px',
                                    background: 'rgba(34, 197, 94, 0.1)',
                                    border: '1px solid rgba(34, 197, 94, 0.3)',
                                    borderRadius: 12,
                                }}>
                                    <div style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: '50%',
                                        background: 'rgba(34, 197, 94, 0.2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.2rem',
                                        color: 'var(--success)',
                                    }}>✓</div>
                                    <div>
                                        <div style={{ fontWeight: 600, color: 'var(--success)' }}>Waste Verified ✓</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                            Eligible for matching
                                        </div>
                                    </div>
                                </div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    Your waste has been verified and is now eligible for matching with compatible receivers.
                                    Navigate to <strong>Matches</strong> to find potential partners.
                                </div>
                            </div>
                        )}

                        {result.verification_status === 'REJECTED' && (
                            <div>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    marginBottom: 16,
                                    padding: '16px 20px',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    border: '1px solid rgba(239, 68, 68, 0.3)',
                                    borderRadius: 12,
                                }}>
                                    <div style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: '50%',
                                        background: 'rgba(239, 68, 68, 0.2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.2rem',
                                        color: 'var(--error)',
                                    }}>✗</div>
                                    <div>
                                        <div style={{ fontWeight: 600, color: 'var(--error)' }}>Verification Failed</div>
                                    </div>
                                </div>
                                <div style={{
                                    padding: '14px 18px',
                                    background: 'rgba(239, 68, 68, 0.06)',
                                    border: '1px solid rgba(239, 68, 68, 0.15)',
                                    borderRadius: 10,
                                    fontSize: '0.85rem',
                                    color: '#fca5a5',
                                    lineHeight: 1.6,
                                    marginBottom: 20,
                                }}>
                                    {result.rejection_message}
                                </div>
                                <button className="btn-outline" onClick={handleResubmit} style={{ width: '100%' }}>
                                    Resubmit
                                </button>
                            </div>
                        )}

                        {result.verification_status === 'PENDING' && (
                            <div style={{ textAlign: 'center', padding: 20 }}>
                                <div className="spinner" style={{ width: 32, height: 32, margin: '0 auto 12px' }} />
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                    Verification in progress...
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
