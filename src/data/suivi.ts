// Mesure d'audience et de conversion.
//
// Tant que `gtmId` est vide, le site garde la balise GA4 directe d'avant GTM :
// on peut fusionner ce code sans perdre la mesure, et basculer en remplissant
// l'identifiant. Une fois GTM en place, c'est lui qui porte GA4 et Google Ads ;
// `ga4Id` ne sert plus qu'au repli.
export const suivi = {
	gtmId: 'GTM-KBNMVZ6B',
	ga4Id: 'G-510PHSG6RD',
	/** Seul domaine dont les événements comptent (pas les previews ni le local). */
	productionHost: 'acre-renovation.fr',
};
