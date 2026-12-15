// Identité de l'entreprise pour les données structurées (JSON-LD).
//
// Un seul objet décrit Acre pour tout le site, identifié par `entrepriseId`.
// Les autres balisages (service, fil d'ariane) y renvoient par cet identifiant
// au lieu de répéter la description : c'est ce qui permet à Google et aux
// moteurs d'IA de relier toutes les pages à la même entité.
//
// ⚠️ Pas d'adresse postale : le 16 place des Quinconces est une domiciliation,
// aucun client n'y est reçu (voir « Contraintes de contenu » dans AGENTS.md).
// L'entreprise est décrite comme une entreprise de zone desservie : `areaServed`
// seulement. Conséquence connue : l'outil de test des résultats enrichis de
// Google signale « address » manquant sur le type LocalBusiness. C'est un
// avertissement sur l'éligibilité à un affichage enrichi local, pas une erreur
// de balisage — et c'est la fiche Google, pas le site, qui porte le local.
//
// Les villes viennent de la même liste que le pied de page : le balisage ne
// peut pas promettre une zone que la page n'affiche pas, ni l'inverse.

import { footer, phoneCta } from './settings';

export const siteUrl = 'https://acre-renovation.fr';
export const entrepriseId = `${siteUrl}/#entreprise`;
export const websiteId = `${siteUrl}/#site`;

const zones = footer.zones.links.map((link) => link.label);

export const entreprise = {
	'@type': 'GeneralContractor',
	'@id': entrepriseId,
	name: 'Acre Rénovation',
	url: `${siteUrl}/`,
	logo: `${siteUrl}/logo-acre.webp`,
	image: `${siteUrl}/logo-acre.webp`,
	description: footer.baseline,
	foundingDate: '2018',
	telephone: phoneCta.href.replace(/^tel:/, ''),
	areaServed: [
		...zones.map((name) => ({ '@type': 'City', name })),
		{ '@type': 'AdministrativeArea', name: 'Gironde' },
	],
	knowsAbout: [
		'Rénovation globale de maison',
		"Rénovation d'appartement",
		'Extension de maison',
		'Surélévation de maison',
	],
} as const;

export const website = {
	'@type': 'WebSite',
	'@id': websiteId,
	url: `${siteUrl}/`,
	name: 'Acre Rénovation',
	inLanguage: 'fr-FR',
	publisher: { '@id': entrepriseId },
} as const;

/** Balisage d'une page de service (expertise), rattaché à l'entreprise. */
export function serviceSchema(opts: { name: string; url: string; description?: string }) {
	return {
		'@type': 'Service',
		'@id': `${opts.url}#service`,
		name: opts.name,
		url: opts.url,
		...(opts.description ? { description: opts.description } : {}),
		serviceType: opts.name,
		provider: { '@id': entrepriseId },
		areaServed: entreprise.areaServed,
	};
}
