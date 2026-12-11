/**
 * Sensibilisation De Rijke — configuration centrale
 * -------------------------------------------------
 * Tout ce qui est à remplir/valider est ici. Aucun autre fichier
 * ne contient de secret ou d'URL en dur.
 */

export const CONFIG = {
  // --- Supabase (À REMPLIR) -------------------------------------------------
  // Projet Supabase dédié à cette campagne. On supprime tout après l'event.
  SUPABASE_URL: 'https://VOTRE-PROJET.supabase.co',
  SUPABASE_ANON_KEY: 'VOTRE_CLE_ANON',
  SUPABASE_BUCKET: 'selfies',      // bucket Storage (voir supabase/schema.sql)
  SUPABASE_TABLE: 'collectes',     // table des métadonnées

  // --- Comportement caméra --------------------------------------------------
  CAPTURE_DELAY_MS: 400,           // 400ms = photo nette (cf. tests CyberTour)
  CLOSE_DELAY_MS: 300,             // fermeture du modal après capture

  // --- Événement ------------------------------------------------------------
  EVENT_NAME: 'Sensibilisation De Rijke',
  PARTNERS: 'Ynov × De Rijke',

  // --- Lots de la roue (ordre = segments de la roue) ------------------------
  // 'weight' = probabilité relative. Un lot "perdu"/"rejoue" possible.
  PRIZES: [
    { id: 'ecouteurs',  label: 'Écouteurs Bluetooth', weight: 1 },
    { id: 'batterie',   label: 'Batterie externe',    weight: 2 },
    { id: 'enceinte',   label: 'Enceinte portable',   weight: 1 },
    { id: 'bon',        label: 'Bon cadeau',          weight: 2 },
    { id: 'gourde',     label: 'Gourde premium',      weight: 3 },
    { id: 'goodies',    label: 'Goodies De Rijke',    weight: 4 },
  ],
};
