import React, { useState, useEffect } from 'react';
import { getSavedCombinations, deleteCombination } from '../services/api';
import { formatDate } from '../utils/formatters';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { MOCK_FIELD_GROUPS } from '../mocks/mockData';

export function SavedCombinations({ onLoad }) {
  const { showToast } = useToast();
  const { user } = useAuth();
  const [combos, setCombos]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [confirming, setConfirming] = useState(null);

  useEffect(() => { getSavedCombinations().then(d => { setCombos(d.combinations || []); setLoading(false); }); }, []);

  async function handleDelete(id) {
    try {
      await deleteCombination(id);
      setCombos(p => p.filter(c => c.id !== id));
      showToast('Combination deleted', 'success');
    } catch (e) { showToast(e.message, 'error'); }
    setConfirming(null);
  }

  function handleLoad(combo) {
    const allFields = MOCK_FIELD_GROUPS.flatMap(g => g.fields.map(f => ({ ...f, groupId: g.id, groupColor: g.color })));
    const fields = combo.field_ids.map(id => allFields.find(f => f.id === id)).filter(Boolean);
    onLoad(fields);
    showToast(`"${combo.name}" loaded into builder`, 'success');
  }

  return (
    <div>
      <div className="arb-page-header">
        <h1>Saved Combinations</h1>
        <p>Reuse saved field sets — load any combination into the report builder.</p>
      </div>
      {loading ? <div className="arb-skeleton" style={{height:'200px',borderRadius:'14px'}} /> : (
        combos.length === 0 ? (
          <div className="arb-card arb-empty"><span className="arb-empty-icon">📦</span>No saved combinations yet.</div>
        ) : (
          <div className="arb-card arb-table-wrap">
            <table className="arb-table">
              <thead><tr><th>Name</th><th>Description</th><th>Created By</th><th>Date</th><th>Fields</th><th>Actions</th></tr></thead>
              <tbody>{combos.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.name}</strong></td>
                  <td style={{color:'var(--arb-text-muted)',fontSize:'.83rem'}}>{c.description}</td>
                  <td>{c.created_by?.name}</td>
                  <td>{formatDate(c.created_at)}</td>
                  <td><span className="arb-badge arb-badge--muted">{c.field_ids?.length || 0}</span></td>
                  <td>
                    <div style={{display:'flex',gap:'6px',alignItems:'center'}}>
                      <button className="arb-btn arb-btn--teal arb-btn--sm" onClick={() => handleLoad(c)}>Load</button>
                      {(c.created_by?.name === user?.name) && (
                        confirming === c.id
                          ? <span className="arb-confirm">
                              Are you sure?
                              <button className="arb-btn arb-btn--danger arb-btn--sm" onClick={() => handleDelete(c.id)}>Yes</button>
                              <button className="arb-btn arb-btn--ghost arb-btn--sm" onClick={() => setConfirming(null)}>No</button>
                            </span>
                          : <button className="arb-btn arb-btn--ghost arb-btn--sm" onClick={() => setConfirming(c.id)}>Delete</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}
