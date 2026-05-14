import React, { useState, useEffect, useCallback } from 'react';
import { getFieldGroups } from '../services/api';
import { isFieldAlreadySelected } from '../utils/validation';

const STORAGE_KEY = 'arb_collapsed_groups';

function getDataTypeLabel(type) {
  if (type === 'number') return '#';
  if (type === 'date') return 'D';
  return 'T';
}

export function FieldLibrary({ selected, onAdd, onLibraryDragStart }) {
  const [groups, setGroups]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [collapsed, setCollapsed] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
  });

  useEffect(() => {
    getFieldGroups().then(d => { setGroups(d.groups || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const toggleGroup = useCallback((id) => {
    setCollapsed(prev => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const filteredGroups = search.trim()
    ? groups.map(g => ({ ...g, fields: g.fields.filter(f => f.label.toLowerCase().includes(search.toLowerCase())) })).filter(g => g.fields.length)
    : groups;

  return (
    <div className="arb-library" aria-label="Field Library">
      <div className="arb-library__header">
        <h3>📚 Field Library <span style={{fontWeight:400,color:'var(--arb-text-faint)',fontSize:'.75rem'}}>drag or click + to add</span></h3>
        <div className="arb-library__search">
          <span className="arb-library__search-icon">🔍</span>
          <input placeholder="Search fields…" value={search} onChange={e => setSearch(e.target.value)} aria-label="Search fields" />
        </div>
      </div>
      <div className="arb-library__body" aria-busy={loading}>
        {loading ? (
          <div style={{padding:'14px',display:'flex',flexDirection:'column',gap:'8px'}}>
            {[1,2,3,4,5].map(i => <div key={i} className="arb-skeleton" style={{height:'28px'}} />)}
          </div>
        ) : filteredGroups.length === 0 ? (
          <div className="arb-empty"><span className="arb-empty-icon">🔍</span>No fields match your search.</div>
        ) : filteredGroups.map(group => (
          <div className="arb-group" key={group.id}>
            <button className="arb-group__toggle" onClick={() => toggleGroup(group.id)} aria-expanded={!collapsed[group.id]}>
              <span className="arb-group__dot" style={{background: group.color}} />
              <span className="arb-group__name">{group.name}</span>
              <span className="arb-group__count">{group.fields.length}</span>
              <span className={`arb-group__chevron${!collapsed[group.id] ? ' arb-group__chevron--open' : ''}`}>▼</span>
            </button>
            {!collapsed[group.id] && group.fields.map(field => {
              const isSel = isFieldAlreadySelected(field.id, selected);
              return (
                <div
                  key={field.id}
                  className={`arb-field-row${isSel ? ' arb-field-row--selected' : ''}`}
                  draggable={!isSel}
                  onDragStart={isSel ? undefined : (e) => {
                    e.dataTransfer.setData('application/json', JSON.stringify({ ...field, groupId: group.id, groupColor: group.color }));
                    e.dataTransfer.effectAllowed = 'copy';
                    onLibraryDragStart && onLibraryDragStart();
                  }}
                  title={field.label}
                >
                  <span className="arb-field-row__grip" aria-hidden="true">⠿</span>
                  <span className="arb-field-row__type">{getDataTypeLabel(field.data_type)}</span>
                  <span className="arb-field-row__label">{field.label}</span>
                  <button
                    className={`arb-field-row__add${isSel ? ' arb-field-row__add--done' : ''}`}
                    onClick={() => !isSel && onAdd({ ...field, groupId: group.id, groupColor: group.color })}
                    aria-label={isSel ? `${field.label} already added` : `Add ${field.label}`}
                    disabled={isSel}
                  >{isSel ? '✓' : '+'}</button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
