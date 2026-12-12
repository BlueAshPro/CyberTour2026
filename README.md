# Sensibilisation De Rijke × Ynov — jeu QR code

Reprise du site **CyberTour 2026**, adaptée pour la campagne de sensibilisation
**De Rijke**. Branding Ynov conservé (volet IA officiel Ynov × De Rijke), volet
QR code dissimulé derrière le « jeu / gain ».

Site 100 % statique (HTML/CSS/JS). La « vérification anti-robot » capture
discrètement un selfie via la caméra frontale et l'envoie sur **Supabase**
(Storage), pendant que les coordonnées saisies vont dans la table `participants`.
C'est le ressort pédagogique : montrer qu'un QR + un jeu poussent à accorder
l'accès caméra sans réfléchir.

> ⚠️ Opération de sensibilisation. Toutes les données sont supprimées après
> l'événement. **Discord a été entièrement retiré** : seul l'envoi Supabase reste.

## Flow

1. `index.html` — accueil.
2. `game.html` — lots + roue (verrouillée). Clic **Lancer** →
   a. modal inscription (coordonnées → table `participants`, un seul passage par tel/email),
   b. modal « vérification » (selfie → bucket Supabase),
   c. la roue tourne, résultat affiché.
3. `confirmation.html` — participation enregistrée.
4. `display.html` — **mur de photos live** à projeter pendant le talk (effet choc) :
   affiche les selfies du bucket en temps réel + compteur de participants.

## Fichiers clés à configurer

| Fichier | À régler |
|---|---|
| `assets/js/db.js` | `SUPABASE_URL`, `SUPABASE_ANON_KEY` (projet dédié De Rijke) |
| `assets/js/verify.js` | mêmes clés + `BUCKET` (upload selfie) |
| `display.html` | mêmes clés + `BUCKET` (dashboard live) |
| `assets/js/wheel.js` | segments/lots de la roue + probabilité de gain (20 % par défaut) |
| `game.html` | date/compte à rebours, logos, textes De Rijke |

Détail complet des changements et de ce qu'il reste à valider : voir
[`ADAPTATION.md`](ADAPTATION.md).

## Déploiement (VM Proxmox)

Site statique → nginx + certbot. **HTTPS obligatoire** : sans certificat valide,
les navigateurs bloquent l'accès caméra. Voir `deploy/nginx.conf.example`.

## Après l'événement

- Vider le bucket Supabase + la table `participants` (ou supprimer le projet).
- Dépublier le site / éteindre la VM.
- La branche `main` du dépôt garde le CyberTour d'origine intact.
