// Copie tarteaucitron.js de node_modules vers public/, avant `dev` et `build`.
//
// Le bandeau charge lui-même sa langue, ses services et sa feuille de style
// depuis le dossier de son script : il doit donc être servi par le site, pas
// importé par Astro. Pas de CDN tiers, même logique que les polices
// self-hostées (RGPD). Le dossier copié n'est pas versionné : la version fait
// foi dans package.json.
import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const from = fileURLToPath(new URL('../node_modules/tarteaucitronjs/', import.meta.url));
const to = fileURLToPath(new URL('../public/tarteaucitron/', import.meta.url));

rmSync(to, { recursive: true, force: true });
for (const path of [
	'tarteaucitron.min.js',
	'tarteaucitron.services.min.js',
	'lang/tarteaucitron.fr.min.js',
	'css/tarteaucitron.min.css',
	'LICENSE',
]) {
	cpSync(from + path, to + path);
}
