// Contenus du formulaire de la landing page Google Ads « Rénovation globale ».
//
// Ce formulaire est distinct du configurateur `/devis` : il ne vise que la
// rénovation globale (groupe d'annonces G1) et pose d'autres questions. Ses
// listes servent aussi de référentiel à `/api/devis`, qui rejette toute valeur
// absente — même règle que `data/devis.ts`.

import type { Choice } from './devis';

/** Valeur du champ caché `source` : c'est elle qui aiguille `/api/devis`. */
export const LP_SOURCE = 'lp-renovation-globale';

/** Étape 1 — l'ampleur des travaux. `bien` alimente le type de bien de l'email. */
export const lpScopes: (Choice & { bien?: string; icon: string })[] = [
	{
		label: 'Maison',
		hint: 'Rénovation complète',
		bien: 'Maison',
		icon: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
	},
	{
		label: 'Appartement',
		hint: 'Rénovation complète',
		bien: 'Appartement',
		icon: 'M5 21V4h14v17M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4',
	},
	{ label: 'Plusieurs pièces', hint: 'Réagencement, un étage…', icon: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5' },
	{ label: 'Une seule pièce', hint: 'Cuisine, salle de bain…', icon: 'M6 21V3h12v18M3 21h18M14 12h.01' },
];

/** Étape 2 — où en est le projet. Repère les acheteurs, cible citée par le client. */
export const lpSituations: Choice[] = [
	{ label: 'Je suis propriétaire', hint: 'Je veux lancer les travaux' },
	{ label: "J'achète un bien à rénover", hint: 'Compromis signé ou achat en cours' },
	{ label: 'Je me renseigne', hint: 'Pas encore de date fixée' },
];

/** Étape 3 — budget. Tranches plus hautes que `/devis` : on vise la rénovation complète. */
export const lpBudgets: Choice[] = [
	{ label: 'Moins de 50 k€' },
	{ label: '50 à 100 k€' },
	{ label: '100 à 200 k€' },
	{ label: 'Plus de 200 k€' },
	{ label: 'Budget à définir' },
];
