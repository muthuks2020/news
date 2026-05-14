import React, { useState, useEffect } from 'react';
import { getSharedReports } from '../services/api';
import { formatRelativeTime } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

export function SharedReports() {
  const { showToast } = useToast();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');

  useEffect(() => { getSharedReports().then(d => { setReports(d.reports || []); setLoading(false); }); }, []);

  const filtered = reports.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="arb-page-header">
        <h1>Shared Reports</h1>
        <p>Reports shared across your team — ready to view or download.</p>
      </div>
      <div className="arb-list-toolbar">
        <div className="arb-list-search">
          <span className="arb-list-search-icon">🔍</span>
          <input placeholder="Search reports…" value={search} onChange={e => setSearch(e.target.value)} aria-label="Search shared reports" />
        </div>
      </div>
      {loading ? <div className="arb-skeleton" style={{height:'200px',borderRadius:'14px'}} /> : (
        filtered.length === 0 ? (
          <div className="arb-card arb-empty"><span className="arb-empty-icon">📭</span>No reports have been shared yet.</div>
        ) : (
          <div className="arb-card arb-table-wrap">
            <table className="arb-table">
              <thead><tr>
                <th>Report Name</th><th>Shared By</th><th>Date</th><th>Fields</th><th>Rows</th><th>Actions</th>
              </tr></thead>
              <tbody>{filtered.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.name}</strong></td>
                  <td>{r.shared_by?.name}</td>
                  <td>{formatRelativeTime(r.shared_at)}</td>
                  <td><span className="arb-badge arb-badge--muted">{r.field_ids?.length || 0} fields</span></td>
                  <td>{r.row_count?.toLocaleString()}</td>
                  <td><button className="arb-btn arb-btn--teal arb-btn--sm" onClick={() => showToast('Download not available in mock mode', 'info')}>⬇ Download</button></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}
