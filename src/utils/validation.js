// ============================================================
// FORM VALIDATION UTILITIES — pure functions, no side effects
// ============================================================

export function validateReportName(value) {
  if (!value || !value.trim()) return 'Report name is required.';
  if (value.trim().length > 80) return 'Report name must be 80 characters or fewer.';
  return null;
}

export function validateCombinationName(value) {
  if (!value || !value.trim()) return 'Name is required.';
  if (value.trim().length < 3) return 'Name must be at least 3 characters.';
  if (value.trim().length > 60) return 'Name must be 60 characters or fewer.';
  return null;
}

export function validateDateRange(from, to) {
  if (!from || !to) return null;
  if (new Date(to) < new Date(from)) return '"Date To" must be on or after "Date From".';
  return null;
}

export function isFieldAlreadySelected(id, list) {
  return list.some((f) => f.id === id);
}
