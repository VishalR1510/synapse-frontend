import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UploadWaste from './pages/UploadWaste';
import VerificationStatus from './pages/VerificationStatus';
import MatchResults from './pages/MatchResults';
import ExchangeTracker from './pages/ExchangeTracker';
import ESGDashboard from './pages/ESGDashboard';
import Profile from './pages/Profile';

function AppLayout({ children }) {
    return (
        <div style={{ display: 'flex', width: '100%', minHeight: '100vh' }}>
            <Sidebar />
            <div style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <main style={{ marginTop: 64, flex: 1, padding: '32px', overflowY: 'auto' }}>
                    {children}
                </main>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected routes */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <AppLayout><Dashboard /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/upload" element={
                        <ProtectedRoute>
                            <AppLayout><UploadWaste /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/verification" element={
                        <ProtectedRoute>
                            <AppLayout><VerificationStatus /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/matches" element={
                        <ProtectedRoute>
                            <AppLayout><MatchResults /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/exchanges" element={
                        <ProtectedRoute>
                            <AppLayout><ExchangeTracker /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/esg" element={
                        <ProtectedRoute>
                            <AppLayout><ESGDashboard /></AppLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/profile" element={
                        <ProtectedRoute>
                            <AppLayout><Profile /></AppLayout>
                        </ProtectedRoute>
                    } />

                    {/* Redirect root to dashboard */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}
