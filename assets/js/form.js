/**
 * form.js — enregistrement de la participation.
 * Les coordonnées saisies sont elles aussi envoyées vers la table
 * Supabase (mise à jour par email), puis l'utilisateur est redirigé
 * vers la confirmation.
 */

import { CONFIG } from './config.js';
import { setClaim, getPrize } from './storage.js';

export function initForm(formEl) {
  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = formEl.querySelector('button[type="submit"]');
    btn.disabled = true;

    const data = {
      name: formEl.name.value.trim(),
      email: formEl.email.value.trim(),
      site: formEl.site.value.trim(),
      service: formEl.service.value.trim(),
      prize: getPrize() || '',
      event: CONFIG.EVENT_NAME,
      claimed_at: new Date().toISOString(),
    };

    setClaim(data);
    await sendClaim(data); // non bloquant pour l'UX
    window.location.href = 'confirmation.html';
  });
}

async function sendClaim(data) {
  const key = CONFIG.SUPABASE_ANON_KEY;
  try {
    await fetch(`${CONFIG.SUPABASE_URL}/rest/v1/${CONFIG.SUPABASE_TABLE}`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        event: data.event,
        captured_at: data.claimed_at,
        name: data.name,
        email: data.email,
        site: data.site,
        service: data.service,
        prize: data.prize,
      }),
    });
  } catch { /* silencieux */ }
}
