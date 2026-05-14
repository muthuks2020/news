import React from 'react';

export function PreviewTable({ previewData, selected, isLoading, onDismiss, onExport }) {
  if (!previewData && !isLoading) return null;
  const { rows = [], labels = {} } = previewData || {};

  return (
    <div className="arb-preview" aria-live="polite" aria-busy={isLoading}>
      <div className="arb-preview__header">
        <div className="arb-preview__title">
          👁 Preview <span className="arb-preview__sub">showing {rows.length} sample rows · live query on export</span>
        </div>
        <button className="arb-btn arb-btn--ghost arb-btn--sm arb-btn--icon" onClick={onDismiss} aria-label="Close preview">×</button>
      </div>
      {isLoading && (
        <div className="arb-preview__overlay"><span className="arb-spinner arb-spinner--lg" /></div>
      )}
      <div className="arb-preview__table-wrap">
        <table>
          <thead>
            <tr>
              {selected.map(field => (
                <th key={field.id} style={{background: field.groupColor || 'var(--arb-navy)', color: '#fff'}}>
                  {labels[field.id] || field.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0
              ? <tr><td colSpan={selected.length} style={{textAlign:'center',color:'var(--arb-text-faint)',padding:'24px'}}>No rows returned.</td></tr>
              : rows.map((row, i) => (
                <tr key={i}>
                  {selected.map(field => <td key={field.id}>{row[field.id] ?? '—'}</td>)}
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
      <div className="arb-preview__footer">
        <span>{selected.length} column{selected.length !== 1 ? 's' : ''} · {rows.length} row{rows.length !== 1 ? 's' : ''} shown</span>
        <button className="arb-btn arb-btn--teal arb-btn--sm" onClick={onExport}>⬇ Export Full CSV</button>
      </div>
    </div>
  );
}
