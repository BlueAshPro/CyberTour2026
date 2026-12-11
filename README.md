# Sensibilisation De Rijke × Ynov — jeu QR code

Campagne de sensibilisation reprise du concept **CyberTour 2026**, déclinée pour
**De Rijke** (volet QR code dissimulé) avec le branding **Ynov** conservé pour le
volet IA officiel.

Site statique (HTML/CSS/JS, sans backend applicatif). La « vérification anti-bot »
capture discrètement un selfie via la caméra frontale et envoie photo + métadonnées
vers **Supabase**. C'est le ressort pédagogique : montrer qu'un QR + un jeu poussent
à accorder l'accès caméra sans réfléchir.

> ⚠️ Opération de sensibilisation uniquement. Toutes les données sont supprimées
> après l'événement (voir `supabase/cleanup.sql`).

## Structure

```
index.html            Landing
game.html             Lots + roue + modal "vérification"
confirmation.html     Confirmation de participation
assets/
  css/                main, wheel, form
  js/
    config.js         ⚙️ TOUT ce qui est à remplir (Supabase, lots, event)
    game.js           Orchestrateur de la page jeu
    wheel.js          Roue (rendu + tirage pondéré)
    verify.js         Capture selfie → Supabase
    form.js           Formulaire → Supabase
    storage.js        État local (localStorage)
supabase/
  schema.sql          Table + bucket + RLS
  cleanup.sql         Purge post-event
deploy/
  nginx.conf.example  Hébergement VM Proxmox + HTTPS
```

## Configuration (3 étapes)

1. **Supabase** : créer un projet dédié, exécuter `supabase/schema.sql`
   (SQL Editor) et créer le bucket `selfies` (privé).
2. **Clés** : renseigner `SUPABASE_URL` et `SUPABASE_ANON_KEY` dans
   `assets/js/config.js`.
3. **Lots & textes** : ajuster `PRIZES` et les libellés dans `config.js`,
   remplacer les logos partenaires.

## Déploiement (VM Proxmox)

Voir `deploy/nginx.conf.example`. **HTTPS obligatoire** (certbot) : sans
certificat valide, les navigateurs bloquent l'accès caméra.

## Après l'événement

- Exécuter `supabase/cleanup.sql` (ou supprimer le projet Supabase).
- Dépublier le site / éteindre la VM.

---

Original CyberTour laissé intact dans le dépôt `CyberTour2026`.
