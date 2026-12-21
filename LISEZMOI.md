# Site Urgences Débarras Brest

Site statique de 26 pages, design « place nette » (validé le 20/11/2026) : blanc net, noir franc, bleu du logo (#0b2a8c) en couleur principale, jaune (#ffd60a) pour les boutons et les petites touches. Titres en Bricolage Grotesque, texte en Instrument Sans, animations Framer Motion. Le design précédent (« sobre », crème et orange) reste dans l'historique git.

## Organisation

| Dossier / fichier | Rôle |
|---|---|
| `build.py` | Générateur : assemble les pages, le menu, le pied de page, les données structurées, le sitemap |
| `src/config.json` | Coordonnées, mentions légales, avis clients à afficher, numéro de version des fichiers |
| `src/pages/*.html` | Contenu de chaque page (bloc `meta` en tête : titre, description, FAQ…) |
| `src/static/` | CSS, JavaScript, polices, images, `_worker.js` (formulaire), `_headers`, `_redirects`, `_routes.json` |
| `src/data/finistere.json` | Contours simplifiés du Finistère et des villes desservies, pour la carte de la zone d'intervention |
| `dist/` | **Le site prêt à mettre en ligne** (généré, ne pas modifier à la main) |

## Régénérer le site

```bash
python -I build.py
```

Après une modification du CSS ou du JavaScript, augmenter `asset_version` dans `src/config.json` pour que les navigateurs rechargent les fichiers.

## Animations : Framer Motion

`src/static/assets/js/motion.js` contient Framer Motion 11.11.17 (API DOM : `animate`, `inView`, `scroll`, `stagger`, licence MIT), servi depuis le site lui-même : la politique de sécurité (`_headers`) n'autorise aucun script externe, hormis Microsoft Clarity. `site.js` s'en sert pour toutes les animations. Si le visiteur préfère moins de mouvement, ou si le fichier ne charge pas, rien n'est animé et tout le contenu reste visible.

Pour régénérer `motion.js` (seulement pour changer de version) :

```bash
npm i framer-motion@11.11.17 esbuild
echo 'export { animate, inView, scroll, stagger } from "framer-motion/dom";' > entry.mjs
npx esbuild entry.mjs --bundle --minify --format=iife --global-name=Motion --target=es2018 --outfile=motion.js
```

Puis remettre l'en-tête de licence en première ligne.

## Mesure d'audience : Microsoft Clarity

`clarity_id` dans `src/config.json` active Clarity et le bandeau de cookies (`consent.js`). Laissé vide, ni l'un ni l'autre n'apparaît. Clarity n'est chargé qu'après « Accepter » ; le choix est gardé six mois et se modifie par « Gérer les cookies » en pied de page. `_headers` bloque volontairement l'image `c.clarity.ms/c.gif`, qui synchronise les cookies avec Bing : l'erreur correspondante dans la console est normale. Le bloc du formulaire est masqué (`data-clarity-mask`). Si l'outil est retiré, mettre à jour aussi `src/pages/91-confidentialite.html` et `_headers`.

## Polices

Bricolage Grotesque et Instrument Sans (licence SIL Open Font License), réduites aux caractères latins et aux graisses utilisées (`src/static/assets/fonts/`). Bricolage est figée en taille optique 72, graisses 600 à 800, chasse 75 à 90 %.

## Avant la mise en ligne

1. **Mentions légales** : complètes (entrepreneur individuel Jessie Fauveau, SIRET, TVA, hébergeur Cloudflare). À relire une fois avant la mise en ligne.
2. **Formulaire et hébergement** : le site est prévu pour Cloudflare Pages (gratuit). `dist/_worker.js` envoie les demandes par la messagerie OVH (SMTP). Suivre pas à pas `DEPLOIEMENT.md` (domaine chez OVH, compte Cloudflare, variables SMTP OVH, essai réel d'envoi, DNS). L'ancienne version Apache/PHP est dans `../hebergement-apache/`.
3. **Avis clients** : pour afficher des avis sur le site, les recopier tels quels depuis la fiche Google dans `src/config.json` → `reviews` (`{"author": "Prénom N.", "text": "..."}`). Sans avis renseignés, le site affiche un lien vers la fiche Google.
4. **Confidentialité** : la page indique une conservation des demandes de trois ans au plus après le dernier échange. À respecter, ou à modifier dans `src/pages/91-confidentialite.html`.
5. **Mise en ligne** : envoyer le contenu de `dist/` à Cloudflare Pages (voir `DEPLOIEMENT.md`). Les en-têtes et les redirections sont dans `_headers` et `_redirects`.
6. **Google** : déclarer `https://urgencesdebarras.fr/sitemap.xml` dans la Search Console, et ajouter le lien du site sur la fiche Google Business Profile.

## Contenu : règles suivies

- Aucun prix affiché. Le message porte sur la valeur des biens revendables, déduite d'un devis ferme établi lors d'une visite gratuite faite avec le client.
- Circuit de revalorisation mis en avant sur toutes les pages : revente, dons à chaque chantier (Emmaüs, Le Triporteur, Un peu d'R), recyclage.
- Les associations sont présentées comme bénéficiaires de dons, jamais comme partenaires.
- Aucune affirmation non confirmée : pas d'ancienneté, pas de nombre d'avis, pas de délai d'intervention.
