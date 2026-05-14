import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <header className="arb-header">
      <div className="arb-header__inner">
        <NavLink to="/reports" className="arb-header__brand">
          <div className="arb-header__brand-mark">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 15L7 8L11 12L14 9L17 15H3Z" fill="white" opacity=".9"/>
            </svg>
          </div>
          Appasamy Data Explorer
        </NavLink>

        <nav className="arb-header__nav" aria-label="Main navigation">
          <NavLink to="/reports" end className={({isActive})=>`arb-nav-link${isActive?' arb-nav-link--active':''}`}>
            Build Report
          </NavLink>
          <NavLink to="/reports/shared" className={({isActive})=>`arb-nav-link${isActive?' arb-nav-link--active':''}`}>
            Shared
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={({isActive})=>`arb-nav-link${isActive?' arb-nav-link--active':''}`}>
              Admin
            </NavLink>
          )}
        </nav>

        <div className="arb-header__actions">
          <div className="arb-header__search">
            <span aria-hidden="true" style={{fontSize:'.9rem'}}>🔍</span>
            <input placeholder="Search reports…" aria-label="Search reports" />
          </div>
          <div
            className="arb-avatar" title={user ? `${user.name}\n${user.email}` : 'User'}
            onClick={handleLogout} role="button" tabIndex={0} aria-label="User menu — click to sign out"
            onKeyDown={(e)=>e.key==='Enter'&&handleLogout()}
          >
            {user?.name?.slice(0,2).toUpperCase()||'U'}
          </div>
        </div>
      </div>
    </header>
  );
}
