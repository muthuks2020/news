// ============================================================
// API SERVICE LAYER
// THIS IS THE ONLY FILE THAT CHANGES WHEN BACKEND IS CONNECTED.
// Set MOCK_MODE = false and update BASE_URL to go live.
// ============================================================

import {
  MOCK_FIELD_GROUPS,
  MOCK_PREVIEW_ROWS,
  MOCK_QUICK_REPORTS,
  MOCK_SAVED_COMBINATIONS,
  MOCK_SHARED_REPORTS,
  MOCK_PENDING_USERS,
  MOCK_ALL_USERS,
} from '../mocks/mockData.js';

const MOCK_MODE = true; // ← set to false when backend is ready
const BASE_URL  = import.meta.env.VITE_API_URL || '';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// --------------- internal fetch helper (real mode only) ---------------
async function apiFetch(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const config = {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  };

  let res;
  try {
    res = await fetch(url, config);
  } catch {
    throw new Error('Network error. Check your connection.');
  }

  if (res.status === 401) {
    window.dispatchEvent(new Event('auth:logout'));
    throw new Error('Session expired. Please sign in again.');
  }

  let body;
  try { body = await res.json(); } catch { body = {}; }

  if (!res.ok) {
    if (res.status === 403) throw new Error(body.message || 'Access denied.');
    if (res.status === 500) throw new Error('Server error. Please try again later.');
    throw new Error(body.message || `Request failed (${res.status})`);
  }

  return body;
}

// --------------- public API methods ---------------

export async function getFieldGroups() {
  if (MOCK_MODE) { await delay(600); return { groups: MOCK_FIELD_GROUPS }; }
  return apiFetch('/api/v1/fields/groups');
}

export async function previewReport(fields, filters) {
  if (MOCK_MODE) {
    await delay(800);
    const ids = fields.map((f) => f.id);
    const rows = MOCK_PREVIEW_ROWS.map((r) => {
      const row = {};
      ids.forEach((id) => { row[id] = r[id] ?? ''; });
      return row;
    });
    const labels = {};
    fields.forEach((f) => { labels[f.id] = f.label; });
    return { rows, labels, fieldCount: ids.length, rowCount: rows.length };
  }
  return apiFetch('/api/v1/reports/custom', {
    method: 'POST',
    body: JSON.stringify({ fields: fields.map((f) => f.id), filters, preview: true }),
  });
}

export async function exportReport(fields, filters) {
  if (MOCK_MODE) {
    await delay(1200);
    const ids = fields.map((f) => f.id);
    const rows = MOCK_PREVIEW_ROWS;
    const labels = {};
    fields.forEach((f) => { labels[f.id] = f.label; });
    return { rows, labels, fieldCount: ids.length, rowCount: rows.length };
  }
  return apiFetch('/api/v1/reports/custom', {
    method: 'POST',
    body: JSON.stringify({ fields: fields.map((f) => f.id), filters, preview: false }),
  });
}

export async function saveDownloadLog(payload) {
  if (MOCK_MODE) { await delay(200); return { logged: true }; }
  return apiFetch('/api/v1/reports/download-log', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getSavedCombinations() {
  if (MOCK_MODE) { await delay(500); return { combinations: MOCK_SAVED_COMBINATIONS }; }
  return apiFetch('/api/v1/reports/saved');
}

export async function saveCombination(data) {
  if (MOCK_MODE) {
    await delay(700);
    return { combination: { id: `sc-${Date.now()}`, ...data, created_by: { name: 'Priya Sharma' }, created_at: new Date().toISOString() } };
  }
  return apiFetch('/api/v1/reports/saved', { method: 'POST', body: JSON.stringify(data) });
}

export async function deleteCombination(id) {
  if (MOCK_MODE) { await delay(400); return { deleted: true }; }
  return apiFetch(`/api/v1/reports/saved/${id}`, { method: 'DELETE' });
}

export async function getSharedReports() {
  if (MOCK_MODE) { await delay(500); return { reports: MOCK_SHARED_REPORTS }; }
  return apiFetch('/api/v1/reports/shared');
}

export async function shareReport(payload) {
  if (MOCK_MODE) { await delay(700); return { sharedReportId: `sr-${Date.now()}`, shareUrl: '#' }; }
  return apiFetch('/api/v1/reports/shared', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getQuickReports() {
  if (MOCK_MODE) { await delay(500); return { reports: MOCK_QUICK_REPORTS }; }
  return apiFetch('/api/v1/reports/quick');
}

export async function runQuickReport(id) {
  if (MOCK_MODE) {
    await delay(900);
    const labels = { sales_amount:'Sales Amount', invoice_date:'Invoice Date', region:'Region' };
    return { rows: MOCK_PREVIEW_ROWS, labels, rowCount: MOCK_PREVIEW_ROWS.length };
  }
  return apiFetch(`/api/v1/reports/quick/${id}/run`, { method: 'POST' });
}

export async function getPendingUsers() {
  if (MOCK_MODE) { await delay(500); return { users: MOCK_PENDING_USERS }; }
  return apiFetch('/api/v1/admin/users/pending');
}

export async function getAllUsers(params = {}) {
  if (MOCK_MODE) {
    await delay(500);
    const filtered = params.status && params.status !== 'all'
      ? MOCK_ALL_USERS.filter((u) => u.status === params.status)
      : MOCK_ALL_USERS;
    return { users: filtered };
  }
  const qs = new URLSearchParams(params).toString();
  return apiFetch(`/api/v1/admin/users?${qs}`);
}

export async function approveUser(id) {
  if (MOCK_MODE) { await delay(600); return { success: true }; }
  return apiFetch(`/api/v1/admin/users/${id}/approve`, { method: 'POST' });
}

export async function rejectUser(id, reason) {
  if (MOCK_MODE) { await delay(600); return { success: true }; }
  return apiFetch(`/api/v1/admin/users/${id}/reject`, { method: 'POST', body: JSON.stringify({ reason }) });
}
