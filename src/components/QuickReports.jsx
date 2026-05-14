import React, { useState, useEffect } from 'react';
import { getQuickReports, runQuickReport } from '../services/api';
import { downloadCsv } from '../utils/csv';
import { formatRelativeTime } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

const ICONS = ['📊','📈','🚚','👥'];

export function QuickReports() {
  const { showToast } = useToast();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState({});

  useEffect(() => { getQuickReports().then(d => { setReports(d.reports || []); setLoading(false); }); }, []);

  async function handleDownload(report, idx) {
    setDownloading(p => ({ ...p, [report.id]: true }));
    try {
      const data = await runQuickReport(report.id);
      downloadCsv(data.rows, data.labels, Object.keys(data.labels), report.name);
      showToast(`"${report.name}" downloaded`, 'success');
    } catch (e) { showToast(e.message, 'error'); }
    finally { setDownloading(p => ({ ...p, [report.id]: false })); }
  }

  if (loading) return (
    <div className="arb-quick-grid">
      {[1,2,3,4].map(i => <div key={i} className="arb-skeleton" style={{height:'160px',borderRadius:'14px'}} />)}
    </div>
  );

  return (
    <div>
      <div className="arb-page-header">
        <h1>Quick Reports</h1>
        <p>Pre-built reports ready to download. Click to run and export as CSV.</p>
      </div>
      <div className="arb-quick-grid">
        {reports.map((r, i) => (
          <div className="arb-quick-card" key={r.id}>
            <div className="arb-quick-card__icon">{ICONS[i % ICONS.length]}</div>
            <div className="arb-quick-card__name">{r.name}</div>
            <div className="arb-quick-card__desc">{r.description}</div>
            <div className="arb-quick-card__footer">
              <div className="arb-quick-card__meta">Last run: {formatRelativeTime(r.last_run_at)}</div>
              <button className="arb-btn arb-btn--teal arb-btn--sm" onClick={() => handleDownload(r, i)} disabled={downloading[r.id]}>
                {downloading[r.id] ? <span className="arb-spinner" /> : '⬇'} Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
