/**
 * wheel.js — rendu de la roue + tirage pondéré + animation.
 * Ne gère AUCUN listener de clic : le lancement est déclenché
 * depuis game.js après la "vérification" (évite le double listener
 * et les confettis prématurés rencontrés sur le CyberTour).
 */

import { CONFIG } from './config.js';

const COLORS = ['#2563eb', '#1e3a8a', '#3b82f6', '#1d4ed8', '#60a5fa', '#172554'];
let rotation = 0;
let spinning = false;

export function renderPrizeList(el) {
  el.innerHTML = '';
  CONFIG.PRIZES.forEach((p, i) => {
    const row = document.createElement('div');
    row.className = 'prize';
    row.innerHTML = `<span class="pin">${i + 1}</span><span class="pname">${p.label}</span>`;
    el.appendChild(row);
  });
}

export function drawWheel(canvas) {
  const ctx = canvas.getContext('2d');
  const n = CONFIG.PRIZES.length;
  const size = canvas.width;
  const cx = size / 2, cy = size / 2, r = size / 2;
  const slice = (2 * Math.PI) / n;

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);

  for (let i = 0; i < n; i++) {
    const start = i * slice - Math.PI / 2 - slice / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = COLORS[i % COLORS.length];
    ctx.fill();

    // label
    ctx.save();
    ctx.rotate(start + slice / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#fff';
    ctx.font = '600 20px Inter, sans-serif';
    ctx.fillText(CONFIG.PRIZES[i].label, r - 24, 7);
    ctx.restore();
  }
  ctx.restore();
}

function pickIndex() {
  const total = CONFIG.PRIZES.reduce((s, p) => s + (p.weight || 1), 0);
  let roll = Math.random() * total;
  for (let i = 0; i < CONFIG.PRIZES.length; i++) {
    roll -= CONFIG.PRIZES[i].weight || 1;
    if (roll <= 0) return i;
  }
  return CONFIG.PRIZES.length - 1;
}

/**
 * Lance la roue et résout le lot gagné.
 * @returns {Promise<{index:number,label:string}>}
 */
export function spin(canvas) {
  return new Promise((resolve) => {
    if (spinning) return;
    spinning = true;

    const n = CONFIG.PRIZES.length;
    const slice = (2 * Math.PI) / n;
    const index = pickIndex();

    // position cible : le segment `index` sous le pointeur (haut)
    const target = (2 * Math.PI * 5) + (2 * Math.PI - index * slice);
    const start = rotation;
    const delta = target - (start % (2 * Math.PI));
    const duration = 4200;
    const t0 = performance.now();

    function frame(now) {
      const t = Math.min((now - t0) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3); // easeOutCubic
      rotation = start + delta * ease;
      drawWheel(canvas);
      if (t < 1) requestAnimationFrame(frame);
      else {
        spinning = false;
        resolve({ index, label: CONFIG.PRIZES[index].label });
      }
    }
    requestAnimationFrame(frame);
  });
}
