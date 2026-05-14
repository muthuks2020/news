import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { NavBar } from '../components/NavBar';
import LoginPage from '../components/LoginPage';
import PendingPage from '../components/PendingPage';
import RejectedPage from '../components/RejectedPage';
import { ReportBuilder } from '../components/ReportBuilder';
import { AdminPanel } from '../components/AdminPanel';

function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading) return null;
  if (!user) return <Navigate to="/login" state={{ from: loc }} replace />;
  if (user.status === 'pending') return <Navigate to="/pending" replace />;
  if (user.status === 'rejected') return <Navigate to="/rejected" replace />;
  return children;
}

function RequireAdmin({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== 'admin') return <Navigate to="/reports" replace />;
  return children;
}

function ProtectedShell({ children }) {
  return (
    <div className="arb-shell">
      <NavBar />
      <main className="arb-main">{children}</main>
    </div>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login"    element={<LoginPage />} />
      <Route path="/pending"  element={<PendingPage />} />
      <Route path="/rejected" element={<RejectedPage />} />
      <Route path="/reports"  element={<RequireAuth><ProtectedShell><ReportBuilder /></ProtectedShell></RequireAuth>} />
      <Route path="/admin"    element={<RequireAuth><RequireAdmin><ProtectedShell><AdminPanel /></ProtectedShell></RequireAdmin></RequireAuth>} />
      <Route path="*"         element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
