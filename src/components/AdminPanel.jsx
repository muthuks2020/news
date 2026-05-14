import React, { useState, useEffect } from 'react';
import { getPendingUsers, getAllUsers, approveUser, rejectUser } from '../services/api';
import { formatDate } from '../utils/formatters';
import { useToast } from '../context/ToastContext';

function StatusBadge({ status }) {
  return <span className={`arb-status arb-status--${status}`}>{status}</span>;
}

export function AdminPanel() {
  const { showToast } = useToast();
  const [pending, setPending]     = useState([]);
  const [allUsers, setAllUsers]   = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading]     = useState(true);
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    setLoading(true);
    const [p, a] = await Promise.all([getPendingUsers(), getAllUsers()]);
    setPending(p.users || []);
    setAllUsers(a.users || []);
    setLoading(false);
  }

  async function handleApprove(user) {
    try {
      await approveUser(user.id);
      setPending(p => p.filter(u => u.id !== user.id));
      setAllUsers(p => p.map(u => u.id === user.id ? { ...u, status: 'approved' } : u));
      showToast(`${user.name} approved`, 'success');
    } catch (e) { showToast(e.message, 'error'); }
  }

  async function handleReject(user) {
    if (rejectReason.trim().length < 10) { showToast('Reason must be at least 10 characters', 'warning'); return; }
    try {
      await rejectUser(user.id, rejectReason);
      setPending(p => p.filter(u => u.id !== user.id));
      setAllUsers(p => p.map(u => u.id === user.id ? { ...u, status: 'rejected' } : u));
      showToast(`${user.name} rejected`, 'success');
    } catch (e) { showToast(e.message, 'error'); }
    setRejectingId(null); setRejectReason('');
  }

  const filteredUsers = statusFilter === 'all' ? allUsers : allUsers.filter(u => u.status === statusFilter);

  return (
    <div>
      <div className="arb-page-header">
        <h1>Admin Panel</h1>
        <p>Manage user approvals and view all platform users.</p>
      </div>
      <div className="arb-admin-grid">
        {/* Pending Approvals */}
        <div className="arb-card" style={{padding:'20px'}}>
          <div className="arb-admin-section-title">
            ⏳ Pending Approvals
            <span className="arb-badge arb-badge--amber">{pending.length}</span>
          </div>
          {loading ? <div className="arb-skeleton" style={{height:'120px',borderRadius:'8px'}} /> : (
            pending.length === 0
              ? <div className="arb-empty"><span className="arb-empty-icon">✓</span>No pending approvals.</div>
              : pending.map(u => (
                <div key={u.id} style={{borderBottom:'1px solid var(--arb-border)',paddingBottom:'14px',marginBottom:'14px'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                    <div>
                      <div style={{fontWeight:700,color:'var(--arb-navy)'}}>{u.name}</div>
                      <div style={{fontSize:'.8rem',color:'var(--arb-text-muted)'}}>{u.email}</div>
                      <div style={{fontSize:'.75rem',color:'var(--arb-text-faint)',marginTop:'2px'}}>Registered {formatDate(u.created_at)}</div>
                    </div>
                    <div style={{display:'flex',gap:'6px'}}>
                      <button className="arb-btn arb-btn--success arb-btn--sm" onClick={() => handleApprove(u)}>✓ Approve</button>
                      <button className="arb-btn arb-btn--danger arb-btn--sm" onClick={() => setRejectingId(u.id)}>✕ Reject</button>
                    </div>
                  </div>
                  {rejectingId === u.id && (
                    <div className="arb-reject-form">
                      <label style={{fontSize:'.78rem',fontWeight:600,color:'var(--arb-red)',display:'block',marginBottom:'4px'}}>Rejection reason (min 10 chars)</label>
                      <textarea placeholder="Reason for rejection…" value={rejectReason} onChange={e => setRejectReason(e.target.value)} />
                      <div className="arb-reject-actions">
                        <button className="arb-btn arb-btn--ghost arb-btn--sm" onClick={() => { setRejectingId(null); setRejectReason(''); }}>Cancel</button>
                        <button className="arb-btn arb-btn--danger arb-btn--sm" onClick={() => handleReject(u)}>Submit Rejection</button>
                      </div>
                    </div>
                  )}
                </div>
              ))
          )}
        </div>

        {/* All Users */}
        <div className="arb-card" style={{padding:'20px'}}>
          <div className="arb-admin-section-title" style={{justifyContent:'space-between'}}>
            <span>👥 All Users</span>
            <select className="arb-select" style={{width:'auto',fontSize:'.8rem'}} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          {loading ? <div className="arb-skeleton" style={{height:'200px',borderRadius:'8px'}} /> : (
            <div className="arb-table-wrap" style={{maxHeight:'400px',overflow:'auto'}}>
              <table className="arb-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Registered</th></tr></thead>
                <tbody>{filteredUsers.map(u => (
                  <tr key={u.id}>
                    <td><strong>{u.name}</strong></td>
                    <td style={{fontSize:'.82rem',color:'var(--arb-text-muted)'}}>{u.email}</td>
                    <td><span className="arb-badge arb-badge--muted">{u.role}</span></td>
                    <td><StatusBadge status={u.status} /></td>
                    <td style={{fontSize:'.8rem',color:'var(--arb-text-faint)'}}>{formatDate(u.created_at)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
