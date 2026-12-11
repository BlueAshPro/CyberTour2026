/**
 * game.js — orchestrateur de la page jeu.
 * Flow : lots + roue (verrouillée) → clic Lancer → modal vérification
 * → spin → résultat → formulaire.
 */

import { renderPrizeList, drawWheel, spin } from './wheel.js';
import { openVerify } from './verify.js';
import { initForm } from './form.js';
import { setPrize } from './storage.js';

const canvas = document.getElementById('wheel-canvas');
const spinBtn = document.getElementById('spin-btn');

renderPrizeList(document.getElementById('prize-list'));
drawWheel(canvas);
initForm(document.getElementById('claim-form'));

// Le clic Lancer ouvre d'abord la "vérification" ; la roue ne tourne
// qu'une fois la vérification passée (onSuccess).
spinBtn.addEventListener('click', () => {
  spinBtn.disabled = true;
  openVerify(async () => {
    const { label } = await spin(canvas);
    onWin(label);
  });
});

function onWin(label) {
  setPrize(label);

  if (window.confetti) {
    window.confetti({ particleCount: 140, spread: 70, origin: { y: 0.6 } });
  }

  document.getElementById('result-prize').textContent = `Vous avez gagné : ${label}`;
  setTimeout(() => {
    document.getElementById('step-game').classList.add('hidden');
    document.getElementById('step-form').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 1200);
}
