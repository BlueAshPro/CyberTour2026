/**
 * storage.js — état local de la session (localStorage)
 */

const K_VERIFIED = 'dr_verified';
const K_PRIZE = 'dr_prize';
const K_CLAIM = 'dr_claim';

export function isVerified() { return localStorage.getItem(K_VERIFIED) === '1'; }
export function setVerified() { localStorage.setItem(K_VERIFIED, '1'); }

export function setPrize(label) { localStorage.setItem(K_PRIZE, label); }
export function getPrize() { return localStorage.getItem(K_PRIZE); }

export function setClaim(data) { localStorage.setItem(K_CLAIM, JSON.stringify(data)); }
export function getClaim() {
  try { return JSON.parse(localStorage.getItem(K_CLAIM) || 'null'); }
  catch { return null; }
}

export function resetSession() {
  [K_VERIFIED, K_PRIZE, K_CLAIM].forEach((k) => localStorage.removeItem(k));
}
