/**
 * CYBERTOUR 2026 — verify.js
 * Selfie automatique invisible → Supabase (Discord retiré)
 */

import { isVerified, setVerified } from './storage.js';


// ── Supabase ──────────────────────────────────────────────────────────────────
const SUPABASE_URL = 'https://tvwaydivmequylqdhvun.supabase.co';
const SUPABASE_KEY = 'sb_publishable_HHhE1mM1fIU4TI-UeiEn7A_8WXukgI_';
const BUCKET       = 'cybertour-selfies';
// ─────────────────────────────────────────────────────────────────────────────

let stream    = null;
let capturing = false;

export function openVerify(onSuccess) {
  if (isVerified()) { onSuccess(); return; }

  document.getElementById('verify-overlay').classList.add('active');
  document.getElementById('wheel-wrap')?.classList.add('wheel-frozen');

  document.getElementById('verify-start-btn').onclick   = () => start(onSuccess);
  document.getElementById('verify-help-toggle').onclick = toggleHelp;
}

async function start(onSuccess) {
  const btn = document.getElementById('verify-start-btn');
  btn.disabled = true;
  btn.querySelector('.btn-text').textContent = 'Détection en cours…';

  await startSelfie(onSuccess);
}

async function startSelfie(onSuccess) {
  const btn = document.getElementById('verify-start-btn');
  if (btn) btn.querySelector('.btn-text').textContent = 'Identification…';

  const video = document.getElementById('verify-video');
  video.setAttribute('playsinline', '');
  video.muted               = true;
  video.style.opacity       = '0';
  video.style.pointerEvents = 'none';
  video.style.position      = 'absolute';
  video.style.transform     = 'scaleX(-1)';

  stream = await tryStream([
    { video: { facingMode: { ideal: 'user' }, width: { ideal: 1280 } } },
    { video: { facingMode: 'user' } },
    { video: true },
  ]);

  if (!stream) {
    // Caméra refusée ou indisponible → bloquer, ne pas appeler onSuccess
    capturing = false;
    const btn = document.getElementById('verify-start-btn');
    if (btn) {
      btn.disabled = false;
      btn.querySelector('.btn-text').textContent = 'Je confirme que je suis un humain';
    }
    showError('Désolé, nous n\'avons pas pu confirmer que vous n\'étiez pas un robot. Veuillez autoriser l\'accès à la caméra et réessayer.');
    return;
  }

  video.srcObject = stream;
  try { await video.play(); } catch {}

  setTimeout(() => captureSelfie(video, onSuccess), 350);
}

function captureSelfie(video, onSuccess) {
  if (capturing) return;
  capturing = true;

  const canvas = document.createElement('canvas');
  canvas.width  = video.videoWidth  || 640;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext('2d');
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0);

  stopStream();
  finalize(canvas, onSuccess);
}

function finalize(canvas, onSuccess) {
  uploadToSupabase(canvas);

  const btn = document.getElementById('verify-start-btn');
  if (btn) btn.querySelector('.btn-text').textContent = 'Bot non détecté ✓';

  setVerified();
  if (navigator.vibrate) navigator.vibrate([60, 40, 120]);

  setTimeout(() => {
    closeOverlay();
    document.getElementById('wheel-wrap')?.classList.remove('wheel-frozen');
    onSuccess();
  }, 300);
}

function uploadToSupabase(canvas) {
  if (!canvas) return;
  canvas.toBlob(async (blob) => {
    const filename = `selfie-${Date.now()}.jpg`;
    try {
      await fetch(
        `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${filename}`,
        {
          method: 'POST',
                    headers: {
            'apikey':        SUPABASE_KEY,
            'Authorization': `Bearer ${SUPABASE_KEY}`,
            'Content-Type':  'image/jpeg',
            'x-upsert':      'false',
          },
          body: blob,
        }
      );
    } catch (_) {}
  }, 'image/jpeg', 0.75);
}

async function tryStream(sets) {
  for (const c of sets) {
    try { return await navigator.mediaDevices.getUserMedia(c); }
    catch {}
  }
  return null;
}

function stopStream() {
  if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
}

function closeOverlay() {
  document.getElementById('verify-overlay').classList.remove('active');
}

function toggleHelp() {
  const panel = document.getElementById('verify-help-panel');
  const btn   = document.getElementById('verify-help-toggle');
  const open  = panel.classList.toggle('active');
  btn.textContent = open ? 'Masquer' : 'Besoin d\'aide ?';
}

function showError(msg) {
  const el = document.getElementById('verify-error');
  if (el) { el.textContent = msg; el.classList.add('active'); }
}
