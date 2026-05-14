import React, { useState } from 'react';
import { FieldLibrary } from './FieldLibrary';
import { ReportCanvas } from './ReportCanvas';
import { FiltersPanel } from './FiltersPanel';
import { Toolbar } from './Toolbar';
import { PreviewTable } from './PreviewTable';
import { SaveCombinationModal } from './SaveCombinationModal';
import { QuickReports } from './QuickReports';
import { SharedReports } from './SharedReports';
import { SavedCombinations } from './SavedCombinations';
import { useReport } from '../hooks/useReport';
import { useToast } from '../context/ToastContext';
import { shareReport } from '../services/api';

const TABS = [
  { id: 'builder', label: '🔨 Builder' },
  { id: 'quick',   label: '⚡ Quick Reports' },
  { id: 'shared',  label: '🔗 Shared' },
  { id: 'saved',   label: '💾 Saved' },
];

export function ReportBuilder() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab]     = useState('builder');
  const [showSaveModal, setShowSaveModal] = useState(false);
  const {
    selected, addField, removeField, reorderFields, clearAll,
    reportName, setReportName,
    filters, updateFilter, clearFilters,
    previewData, setPreviewData,
    isLoadingPreview, isExporting, error,
    runPreview, runExport, lastExported,
  } = useReport();

  async function handleShare() {
    try {
      await shareReport({ name: reportName, field_ids: selected.map(f => f.id), filters });
      showToast('Report shared with your team', 'success');
    } catch (e) { showToast(e.message, 'error'); }
  }

  function handleLoadCombination(fields) {
    clearAll();
    fields.forEach(f => addField(f));
    setActiveTab('builder');
  }

  return (
    <div>
      <div className="arb-page-header">
        <h1>Custom Report Builder</h1>
        <p>Build, preview, and export tailored reports from your enterprise data.</p>
      </div>

      <div className="arb-tabs" role="tablist">
        {TABS.map(t => (
          <button key={t.id} className={`arb-tab${activeTab === t.id ? ' arb-tab--active' : ''}`}
            role="tab" aria-selected={activeTab === t.id} onClick={() => setActiveTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'builder' && (
        <>
          <Toolbar
            reportName={reportName} setReportName={setReportName}
            onClear={clearAll} onPreview={runPreview}
            onExport={() => runExport(showToast)}
            onSave={() => setShowSaveModal(true)}
            onShare={handleShare}
            isLoadingPreview={isLoadingPreview} isExporting={isExporting}
            hasFields={selected.length > 0} lastExported={lastExported}
          />
          {error && <div style={{padding:'8px 14px',background:'var(--arb-red-dim)',border:'1px solid var(--arb-red)',borderRadius:'8px',color:'var(--arb-red)',fontSize:'.85rem',marginBottom:'12px'}}>⚠ {error}</div>}
          <div className="arb-builder-columns">
            <FieldLibrary selected={selected} onAdd={addField} />
            <ReportCanvas selected={selected} onAdd={addField} onRemove={removeField} onReorder={reorderFields} />
            <FiltersPanel filters={filters} onUpdate={updateFilter} onClear={clearFilters} />
          </div>
          <PreviewTable
            previewData={previewData} selected={selected}
            isLoading={isLoadingPreview}
            onDismiss={() => setPreviewData(null)}
            onExport={() => runExport(showToast)}
          />
        </>
      )}
      {activeTab === 'quick'  && <QuickReports />}
      {activeTab === 'shared' && <SharedReports />}
      {activeTab === 'saved'  && <SavedCombinations onLoad={handleLoadCombination} />}

      {showSaveModal && (
        <SaveCombinationModal
          selected={selected} filters={filters}
          onClose={() => setShowSaveModal(false)}
          onSaved={() => {}}
        />
      )}
    </div>
  );
}
