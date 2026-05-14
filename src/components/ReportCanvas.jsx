import React, { useState } from 'react';
import { useDragDrop } from '../hooks/useDragDrop';

export function ReportCanvas({ selected, onAdd, onRemove, onReorder }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const { onDragStart, onDragOver, onDrop, onDragEnd } = useDragDrop(onReorder);

  function handleLibraryDrop(e) {
    e.preventDefault();
    setIsDragOver(false);
    try {
      const data = JSON.parse(e.dataTransfer.getData('application/json'));
      if (data && data.id) onAdd(data);
    } catch {}
  }

  const trail = selected.map(f => f.label).join(' → ');

  return (
    <div className="arb-canvas">
      <div className="arb-canvas__header">
        <h3>📋 Report Canvas <span style={{fontWeight:400,color:'var(--arb-text-faint)',fontSize:'.75rem'}}>drop fields here · drag to reorder</span></h3>
        <span className="arb-badge arb-badge--navy">{selected.length} column{selected.length !== 1 ? 's' : ''}</span>
      </div>
      <div
        className={`arb-canvas__drop${isDragOver ? ' arb-canvas__dragover' : ''}`}
        onDragOver={e => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleLibraryDrop}
        aria-label="Report columns drop zone"
      >
        {selected.length === 0 ? (
          <div className="arb-canvas__empty">
            <span className="arb-canvas__empty-icon">📥</span>
            <div>Drag fields here or click <strong>+</strong> to add them</div>
          </div>
        ) : selected.map((field, idx) => (
          <div
            key={field.id}
            className="arb-chip"
            draggable
            onDragStart={e => { e.stopPropagation(); onDragStart(e, idx); }}
            onDragOver={e => onDragOver(e, idx)}
            onDrop={e => { e.stopPropagation(); onDrop(e, idx); }}
            onDragEnd={onDragEnd}
            aria-label={`Column ${idx + 1}: ${field.label}`}
          >
            <span className="arb-chip__num">{idx + 1}</span>
            <span className="arb-chip__grip" aria-hidden="true">⠿</span>
            <span className="arb-chip__label">{field.label}</span>
            <button className="arb-chip__remove" onClick={() => onRemove(field.id)} aria-label={`Remove ${field.label}`}>×</button>
          </div>
        ))}
      </div>
      <div className="arb-canvas__trail">
        {trail ? <><strong style={{color:'var(--arb-text-muted)'}}>COLUMN ORDER: </strong>{trail}</> : <span style={{opacity:.5}}>No columns selected</span>}
      </div>
    </div>
  );
}
