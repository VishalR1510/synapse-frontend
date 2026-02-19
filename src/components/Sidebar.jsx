import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
    { path: '/dashboard', label: 'Dashboard', icon: '◆' },
    { path: '/upload', label: 'Upload Waste', icon: '↑' },
    { path: '/verification', label: 'Verification', icon: '✓' },
    { path: '/matches', label: 'Matches', icon: '⇄' },
    { path: '/exchanges', label: 'Exchanges', icon: '⟳' },
    { path: '/esg', label: 'ESG Metrics', icon: '◈' },
    { path: '/profile', label: 'Profile', icon: '●' },
];

export default function Sidebar() {
    return (
        <aside style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: 240,
            height: '100vh',
            background: 'rgba(15, 23, 42, 0.95)',
            borderRight: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 60,
        }}>
            {/* Logo */}
            <div style={{
                padding: '24px 24px 32px',
                borderBottom: '1px solid var(--border)',
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                }}>
                    <div style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '1.1rem',
                        color: '#0f172a',
                    }}>
                        S
                    </div>
                    <div>
                        <div style={{
                            fontWeight: 700,
                            fontSize: '1.1rem',
                            letterSpacing: '-0.02em',
                            background: 'linear-gradient(135deg, #f1f5f9, #94a3b8)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            Synapse
                        </div>
                        <div style={{
                            fontSize: '0.65rem',
                            color: 'var(--text-muted)',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                        }}>
                            Symbiosis Platform
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
                {NAV_ITEMS.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '12px 16px',
                            borderRadius: 10,
                            textDecoration: 'none',
                            fontSize: '0.85rem',
                            fontWeight: isActive ? 600 : 400,
                            color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                            background: isActive ? 'rgba(245, 158, 11, 0.08)' : 'transparent',
                            border: isActive ? '1px solid rgba(245, 158, 11, 0.15)' : '1px solid transparent',
                            marginBottom: 4,
                            transition: 'all 0.2s ease',
                        })}
                    >
                        <span style={{ fontSize: '1rem', width: 20, textAlign: 'center' }}>
                            {item.icon}
                        </span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div style={{
                padding: '16px 24px',
                borderTop: '1px solid var(--border)',
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
            }}>
                Synapse v1.0 — Industrial Symbiosis
            </div>
        </aside>
    );
}
