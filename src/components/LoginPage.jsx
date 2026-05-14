import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      if (user.status === 'pending')  navigate('/pending',  {replace:true});
      else if (user.status === 'rejected') navigate('/rejected', {replace:true});
      else navigate('/reports', {replace:true});
    }
  }, [user, navigate]);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const u = login();
      if (u.status === 'pending')  navigate('/pending',  {replace:true});
      else if (u.status === 'rejected') navigate('/rejected', {replace:true});
      else navigate('/reports', {replace:true});
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="arb-login-page">
      {/* Left panel */}
      <div className="arb-login-left">
        <div className="arb-login-brand">
          <div className="arb-login-brand__logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#0d1b3e"/>
              <path d="M5 24L10 12L16 19L20 14L27 24H5Z" fill="#14b8a6"/>
            </svg>
          </div>
          <div>
            <div className="arb-login-brand__name">Appasamy Associates</div>
            <div style={{color:'rgba(255,255,255,.45)', fontSize:'.75rem'}}>Empowering Vision</div>
          </div>
        </div>

        <div className="arb-login-hero">
          <h1 className="arb-login-hero__title">
            Enterprise<br /><em>Data Explorer</em>
          </h1>
          <p className="arb-login-hero__desc">
            Centralised self-service analytics platform enabling business users, analysts,
            and leadership teams to explore enterprise datasets and generate actionable insights.
          </p>
        </div>

        <div className="arb-login-features">
          {[
            { icon:'📊', text:'Self-Service Analytics & Reporting' },
            { icon:'✅', text:'Enterprise Dataset Marketplace' },
            { icon:'📅', text:'Sales, Customer & Opportunity Insights' },
          ].map(f => (
            <div className="arb-login-feature" key={f.text}>
              <div className="arb-login-feature__icon">{f.icon}</div>
              <div className="arb-login-feature__text">{f.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="arb-login-right">
        <div className="arb-login-card">
          <h2 className="arb-login-card__title">Welcome Back</h2>
          <p className="arb-login-card__sub">Sign in to access the Enterprise Data Explorer</p>

          <div className="arb-login-notice">
            <span className="arb-login-notice__icon">🛡</span>
            <div className="arb-login-notice__text">
              <strong>Governed enterprise data access</strong><br />
              Restricted to authorised Appasamy Associates business users and analysts only.
            </div>
          </div>

          <div className="arb-login-card__divider"><span>Sign in with</span></div>

          <button className="arb-btn--ms" onClick={handleLogin} disabled={loading} aria-busy={loading}>
            {loading ? (
              <span className="arb-spinner" aria-hidden="true" />
            ) : (
              <svg width="20" height="20" viewBox="0 0 21 21" aria-hidden="true">
                <rect x="1" y="1" width="9" height="9" fill="#f25022"/>
                <rect x="11" y="1" width="9" height="9" fill="#00a4ef"/>
                <rect x="1" y="11" width="9" height="9" fill="#7fba00"/>
                <rect x="11" y="11" width="9" height="9" fill="#ffb900"/>
              </svg>
            )}
            Access Enterprise Data Explorer
          </button>

          <div className="arb-login-card__divider"><span>OR</span></div>

          <button className="arb-btn--launch" onClick={handleLogin} disabled={loading}>
            {loading ? <span className="arb-spinner" aria-hidden="true" /> : null}
            Launch Analytics Workspace →
          </button>

          <div className="arb-login-notice arb-login-notice--trust" style={{marginTop:20}}>
            <span className="arb-login-notice__icon">🏢</span>
            <div className="arb-login-notice__text">
              <strong>Enterprise Data Platform</strong><br />
              Access governed datasets including Sales Mart, Customer Mart, and enterprise reporting views.
            </div>
          </div>

          <p className="arb-login-footer">
            © 2026 Appasamy Associates · Enterprise Data Explorer
          </p>
        </div>
      </div>
    </div>
  );
}
