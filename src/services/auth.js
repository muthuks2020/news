// ============================================================
// AUTH SERVICE
// TODO Stage 2: replace getMockUser with MSAL.js Azure SSO
// ============================================================

import { MOCK_USER } from '../mocks/mockData.js';

export function getCurrentUser() {
  // TODO Stage 2: replace with MSAL.js Azure SSO token profile
  const stored = sessionStorage.getItem('arb_user');
  if (stored) {
    try { return JSON.parse(stored); } catch { /* fall through */ }
  }
  return null;
}

export function initiateLogin() {
  // TODO Stage 2: replace with MSAL.js redirect
  const user = MOCK_USER;
  sessionStorage.setItem('arb_user', JSON.stringify(user));
  return user;
}

export function logout() {
  // TODO Stage 2: replace with MSAL.js logout
  sessionStorage.removeItem('arb_user');
}
