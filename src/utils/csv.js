// ============================================================
// CSV DOWNLOAD UTILITY
// ============================================================

export function downloadCsv(rows, labels, selectedIds, filename) {
  if (!rows || rows.length === 0) {
    console.warn('No data to download');
    return false;
  }
  try {
    const headers = selectedIds.map((id) => labels[id] || id).join(',');
    const body = rows
      .map((row) =>
        selectedIds
          .map((id) => {
            const val = row[id] ?? '';
            const str = String(val).replace(/"/g, '""');
            return `"${str}"`;
          })
          .join(',')
      )
      .join('\n');
    const blob = new Blob([headers + '\n' + body], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = Object.assign(document.createElement('a'), {
      href:     url,
      download: `${filename || 'report'}.csv`,
    });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  } catch (err) {
    console.error('CSV export error:', err);
    return false;
  }
}
