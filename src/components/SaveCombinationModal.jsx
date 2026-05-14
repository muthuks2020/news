import React, { useState, useEffect, useRef } from 'react';
import { saveCombination } from '../services/api';
import { validateCombinationName } from '../utils/validation';
import { useToast } from '../context/ToastContext';

export function SaveCombinationModal({ selected, filters, onClose, onSaved }) {
  const { showToast } = useToast();
  const [name, setName]         = useState('');
  const [desc, setDesc]         = useState('');
  const [shared, setShared]     = useState(true);
  const [saving, setSaving]     = useState(false);
  const [nameErr, setNameErr]   = useState(null);
  const firstRef = useRef(null);

  useEffect(() => { firstRef.current?.focus(); }, []);
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function handleSave() {
    const err = validateCombinationName(name);
    if (err) { setNameErr(err); return; }
    setSaving(true);
    try {
      await saveCombination({ name, description: desc, field_ids: selected.map(f => f.id), filters, is_shared: shared });
      showToast(`"${name}" saved successfully`, 'success');
      onSaved && onSaved();
      onClose();
    } catch (e) { showToast(e.message, 'error'); }
    finally { setSaving(false); }
  }

  return (
    <div className="arb-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="arb-modal">
        <div className="arb-modal__header">
          <span className="arb-modal__title" id="modal-title">💾 Save Combination</span>
          <button className="arb-btn arb-btn--ghost arb-btn--icon" onClick={onClose} aria-label="Close modal">×</button>
        </div>
        <div className="arb-modal__body">
          <div className="arb-field">
            <label htmlFor="combo-name">Name <span style={{color:'var(--arb-red)'}}>*</span></label>
            <input id="combo-name" ref={firstRef} className={`arb-input${nameErr ? ' arb-input--error' : ''}`} value={name} onChange={e => { setName(e.target.value); setNameErr(null); }} maxLength={60} placeholder="e.g. Invoice + Customer View" />
            {nameErr && <span className="arb-field-error">{nameErr}</span>}
          </div>
          <div className="arb-field">
            <label htmlFor="combo-desc">Description <span style={{fontSize:'.75rem',fontWeight:400}}>(optional)</span></label>
            <textarea id="combo-desc" className="arb-textarea" value={desc} onChange={e => setDesc(e.target.value)} maxLength={200} placeholder="Brief description of this field combination…" />
          </div>
          <label className="arb-toggle">
            <input type="checkbox" checked={shared} onChange={e => setShared(e.target.checked)} />
            <span className="arb-toggle__track" />
            <span className="arb-toggle__label">Share with team</span>
          </label>
          <div style={{fontSize:'.8rem',color:'var(--arb-text-muted)',background:'var(--arb-bg)',borderRadius:'6px',padding:'8px 10px'}}>
            <strong>{selected.length}</strong> field{selected.length !== 1 ? 's' : ''}: {selected.map(f => f.label).join(', ')}
          </div>
        </div>
        <div className="arb-modal__footer">
          <button className="arb-btn arb-btn--ghost" onClick={onClose}>Cancel</button>
          <button className="arb-btn arb-btn--primary" onClick={handleSave} disabled={saving}>
            {saving ? <span className="arb-spinner" /> : '💾'} Save Combination
          </button>
        </div>
      </div>
    </div>
  );
}
