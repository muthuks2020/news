import { useCallback, useState } from 'react';
import { exportReport, previewReport, saveDownloadLog } from '../services/api.js';
import { downloadCsv } from '../utils/csv.js';

const DEFAULT_FILTERS = {
  dateFrom: '', dateTo: '', category: '', status: '', region: '', userId: '', rowLimit: 'all',
};

export function useReport(showToast) {
  const [selected,         setSelected]         = useState([]);
  const [reportName,       setReportName]        = useState('Custom Report');
  const [filters,          setFilters]           = useState(DEFAULT_FILTERS);
  const [previewData,      setPreviewData]       = useState(null);
  const [isLoadingPreview, setIsLoadingPreview]  = useState(false);
  const [isExporting,      setIsExporting]       = useState(false);
  const [exportDone,       setExportDone]        = useState(false);

  const addField = useCallback((field) => {
    setSelected((prev) => {
      if (prev.find((f) => f.id === field.id)) return prev;
      return [...prev, field];
    });
    setPreviewData(null);
  }, []);

  const removeField = useCallback((id) => {
    setSelected((prev) => prev.filter((f) => f.id !== id));
    setPreviewData(null);
  }, []);

  const reorderFields = useCallback((fromIdx, toIdx) => {
    setSelected((prev) => {
      const arr = [...prev];
      const [moved] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, moved);
      return arr;
    });
  }, []);

  const clearAll = useCallback(() => {
    setSelected([]);
    setPreviewData(null);
    setExportDone(false);
  }, []);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPreviewData(null);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setPreviewData(null);
  }, []);

  const handlePreview = useCallback(async () => {
    if (!selected.length) return;
    setIsLoadingPreview(true);
    try {
      const data = await previewReport(selected, filters);
      setPreviewData(data);
    } catch (err) {
      showToast(err.message || 'Preview failed. Please try again.', 'error');
    } finally {
      setIsLoadingPreview(false);
    }
  }, [selected, filters, showToast]);

  const handleExport = useCallback(async () => {
    if (!selected.length) return;
    setIsExporting(true);
    try {
      const data = await exportReport(selected, filters);
      const ok   = downloadCsv(data.rows, data.labels, selected.map((f) => f.id), reportName);
      if (ok) {
        await saveDownloadLog({
          reportName,
          fieldIds:      selected.map((f) => f.id),
          filters,
          rowCount:      data.rowCount,
          fileSizeBytes: 0,
        });
        setExportDone(true);
        showToast('Report exported successfully!', 'success');
      } else {
        showToast('No data to download.', 'warning');
      }
    } catch (err) {
      showToast(err.message || 'Export failed. Please try again.', 'error');
    } finally {
      setIsExporting(false);
    }
  }, [selected, filters, reportName, showToast]);

  return {
    selected, addField, removeField, reorderFields, clearAll,
    reportName, setReportName,
    filters, updateFilter, clearFilters,
    previewData, setPreviewData,
    isLoadingPreview, isExporting, exportDone,
    handlePreview, handleExport,
  };
}
