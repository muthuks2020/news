// /src/components/MyReports.jsx
import { useState } from 'react';
import NavBar from './NavBar.jsx';
import SharedReports from './SharedReports.jsx';
import SavedCombinations from './SavedCombinations.jsx';
import QuickReports from './QuickReports.jsx';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext.jsx';

const TABS = [
  { id: 'saved', label: 'My Combinations' },
  { id: 'shared', label: 'Shared with Me' },
  { id: 'quick', label: 'Quick Reports' },
];

export default function MyReports() {
  const [activeTab, setActiveTab] = useState('saved');
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleLoadCombination = (combo) => {
    showToast(`"${combo.name}" loaded. Redirecting to builder…`, 'info');
    setTimeout(() => navigate('/reports'), 800);
  };

  return (
    <div className="arb-layout">
      <NavBar />
      <main className="arb-my-reports">
        <div className="arb-my-reports__hero">
          <div>
            <h1 className="arb-my-reports__title">My Reports</h1>
            <p className="arb-my-reports__sub">Manage your saved combinations and shared reports</p>
          </div>
          <button
            className="arb-btn arb-btn--primary"
            onClick={() => navigate('/reports')}
          >
            + New Report
          </button>
        </div>

        <div className="arb-tabs" role="tablist" aria-label="Report sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`arb-tab${activeTab === tab.id ? ' arb-tab--active' : ''}`}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`arb-tabpanel-${tab.id}`}
              id={`arb-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          className="arb-tab-panel"
          id={`arb-tabpanel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`arb-tab-${activeTab}`}
        >
          {activeTab === 'saved'  && <SavedCombinations onLoad={handleLoadCombination} />}
          {activeTab === 'shared' && <SharedReports />}
          {activeTab === 'quick'  && <QuickReports />}
        </div>
      </main>
    </div>
  );
}
