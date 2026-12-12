# Adaptation De Rijke — ce qui a changé & ce qu'il reste à valider

Base : code réel du CyberTour 2026 (celui du VPS). Ci-dessous, les modifs déjà
faites sur cette branche `derijke`, puis la liste de ce que **tu** dois valider
ou compléter.

## Déjà fait

- **Discord entièrement retiré** : `verify.js` et `register.js` nettoyés,
  `form.js` (code mort contenant un webhook en dur) supprimé. Seul l'envoi
  **Supabase** subsiste (selfie dans le bucket + coordonnées dans `participants`).
- **Rebranding De Rijke × Ynov** sur les textes visibles (nav, titres, hero,
  footers, page de confirmation, dashboard `display.html`), DA bleue Ynov
  conservée.
- Lots brandés « Cybertour » renommés « De Rijke » (T-Shirt, Sweat).
- Branche `main` laissée intacte (CyberTour d'origine).

## À valider / compléter de ton côté

### Bloquant pour que ça tourne
1. **Projet Supabase dédié De Rijke** : créer un nouveau projet, un bucket
   (public en lecture pour le dashboard) et la table `participants`
   (`prenom, nom, email, tel`). Garder le CyberTour hors de cette campagne.
2. **Clés Supabase** à remplacer aux 3 endroits : `assets/js/db.js`,
   `assets/js/verify.js`, `display.html` (`SUPABASE_URL`, `SUPABASE_ANON_KEY`,
   `BUCKET`). Elles pointent encore sur le projet CyberTour (`tvwaydivmequylqdhvun`,
   bucket `cybertour-selfies`).
3. **HTTPS** sur la VM Proxmox (certbot) — sinon pas de caméra.
4. **Test complet** iPhone + Android : inscription → selfie → arrivée dans
   Supabase → dashboard `display.html`.

### Contenu / DA
5. **Logos réels** De Rijke + Ynov (actuellement en texte).
6. **Couleur De Rijke** si on veut l'introduire (la DA est 100 % bleu Ynov pour l'instant).
7. **Lots définitifs** + probabilité de gain dans `assets/js/wheel.js` (12 segments,
   20 % de gain par défaut) et cartes de lots dans `game.html`. Lots proposés :
   écouteurs, batterie externe, enceinte, bon cadeau, gourde, goodies De Rijke.
8. **Date & compte à rebours** dans `game.html` (encore calé sur le 9/10/2026).
9. **Textes** : lieu, mentions, nom exact de l'opération.

### Infra / orga
10. **Nom de domaine** De Rijke (achat + DNS vers la VM).
11. **RGPD** : valider le message anti-robot et la purge post-event avec Sébastien.
12. Décider si le dashboard `display.html` est projeté en direct pendant le talk.
