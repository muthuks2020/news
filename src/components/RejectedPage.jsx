import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function RejectedPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="arb-status-page">
      <div className="arb-status-card">
        <div className="arb-status-card__icon arb-status-card__icon--rejected">🚫</div>
        <h2 className="arb-status-card__title">Access Denied</h2>
        <p className="arb-status-card__text">
          Your account access has been denied. Please contact your administrator if you believe this is an error.
        </p>
        <button className="arb-btn arb-btn--outline" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}
