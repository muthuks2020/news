import React from 'react';

export function Toolbar({ reportName, setReportName, onClear, onPreview, onExport, onSave, isLoadingPreview, isExporting, hasFields, lastExported, onShare }) {
  const charCount = reportName.length;
  return (
    <div className="arb-builder-toolbar">
      <div className="arb-builder-name-wrap">
        <span className="arb-builder-name-icon">✏️</span>
        <input
          value={reportName}
          maxLength={80}
          onChange={e => setReportName(e.target.value)}
          placeholder="Report name…"
          aria-label="Report name"
        />
        {charCount > 60 && <span className="arb-builder-name-count">{charCount}/80</span>}
      </div>
      <div className="arb-toolbar-sep" aria-hidden="true" />
      <button className="arb-btn arb-btn--ghost arb-btn--sm" onClick={onClear} title="Clear all fields">🗑 Clear</button>
      <button
        className="arb-btn arb-btn--outline arb-btn--sm"
        onClick={onPreview}
        disabled={!hasFields || isLoadingPreview}
        title={!hasFields ? 'Select at least one field' : 'Preview report data'}
        aria-label="Preview report"
      >
        {isLoadingPreview ? <span className="arb-spinner" aria-label="Loading preview" /> : '👁'} Preview
      </button>
      <button
        className="arb-btn arb-btn--teal arb-btn--sm"
        onClick={onExport}
        disabled={!hasFields || isExporting}
        aria-label="Export CSV"
        title={!hasFields ? 'Select at least one field' : 'Export full CSV'}
      >
        {isExporting ? <span className="arb-spinner" aria-label="Exporting" /> : '⬇'} Export CSV
      </button>
      <button className="arb-btn arb-btn--outline arb-btn--sm" onClick={onSave} disabled={!hasFields} aria-label="Save combination">💾 Save</button>
      {lastExported && (
        <button className="arb-btn arb-btn--ghost arb-btn--sm" onClick={onShare} aria-label="Share report">🔗 Share</button>
      )}
    </div>
  );
}
