import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function PendingPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login', {replace:true}); return; }
    if (user.status === 'approved') { navigate('/reports', {replace:true}); return; }
    if (user.status === 'rejected') { navigate('/rejected', {replace:true}); return; }
    const id = setInterval(() => {
      if (user.status === 'approved') navigate('/reports', {replace:true});
    }, 30000);
    return () => clearInterval(id);
  }, [user, navigate]);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="arb-status-page">
      <div className="arb-status-card">
        <div className="arb-status-card__icon arb-status-card__icon--pending">⏳</div>
        <h2 className="arb-status-card__title">Awaiting Approval</h2>
        <p className="arb-status-card__text">
          Your account is awaiting admin approval. You will be notified once your access has been granted.
        </p>
        {user?.email && (
          <div className="arb-status-card__email">📧 {user.email}</div>
        )}
        <p style={{fontSize:'.78rem', color:'#94a3b8', marginBottom:'24px'}}>
          This page automatically checks your status every 30 seconds.
        </p>
        <button className="arb-btn arb-btn--outline" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}
