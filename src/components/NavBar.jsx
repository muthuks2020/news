import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logout } from '../services/auth';

export function NavBar() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const initials = user ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : '?';
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path);

  function handleLogout() { logout(); setUser(null); navigate('/login'); }

  return (
    <nav className="arb-nav">
      <a className="arb-nav__brand" href="/reports">
        <div className="arb-nav__brand-logo">AA</div>
        Appasamy Data Explorer
      </a>
      <div className="arb-nav__links">
        <button className={`arb-nav__link${isActive('/reports') ? ' arb-nav__link--active' : ''}`} onClick={() => navigate('/reports')}>Build Report</button>
        {user?.role === 'admin' && (
          <button className={`arb-nav__link${isActive('/admin') ? ' arb-nav__link--active' : ''}`} onClick={() => navigate('/admin')}>Admin</button>
        )}
      </div>
      <div className="arb-nav__actions">
        <div className="arb-nav__search">
          <span>🔍</span>
          <input placeholder="Search reports…" aria-label="Search reports" />
        </div>
        <div className="arb-nav__avatar" onClick={handleLogout} role="button" tabIndex={0} aria-label={`User menu for ${user?.name}. Click to logout.`} title="Click to logout">{initials}</div>
      </div>
    </nav>
  );
}
