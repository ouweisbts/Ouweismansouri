# Le Sésame, au 131 : proposition de site

Maquette complète du futur site du Sésame (snack, grill et pizzeria, 131 rue de la République, Vaulx-en-Velin), conçue par Ouweis Mansouri pour être présentée au restaurant. **Site non officiel** : les pages sont marquées `noindex`, et le pied de page comme les pages légales le précisent.

Site statique, sans étape de compilation et sans bibliothèque extérieure :
- `index.html` : accueil, la maison, la carte complète, commander, horaires et accès ;
- `mentions-legales.html` : éditeur, hébergement, crédits, photos, prix et allergènes, accessibilité ;
- `confidentialite.html` : données, services tiers, cookies, droits ;
- `assets/css/style.css`, `assets/js/app.js` (sans dépendance) ;
- `assets/img` : logo, monogramme, mot « sesame », favicon, icône d'écran d'accueil, image de partage ;
- `assets/fonts` : Archivo et Quicksand (licence SIL OFL), hébergées sur le site ;
- `PROMPTS.md` : les prompts Midjourney des 22 visuels.

## L'identité

- **Le logo du restaurant, redessiné en vectoriel** à partir de sa carte, sans changer le dessin : graine de sésame avec le S, mot « sesame », cercle, sourire et RESTAURANT. Trois versions : le logo complet, le monogramme (en-tête et favicon), le mot seul (grand format en pied de page).
- **Les couleurs de la carte** : noir, orange du logo (`#F39200`), crème pour la carte, comme un menu imprimé.
- **La graine de sésame** sert de motif : séparateurs du bandeau défilant, texture des fonds.
- **Typographie** : Archivo très condensé pour les titres, Quicksand en capitales espacées pour les petits titres, en écho au mot RESTAURANT du logo.
- **Le ton** : sobre et factuel. Chaque phrase s'appuie sur la carte du restaurant (« toutes les viandes à la grillade », « tacos cuit au barbecue », « pâte fraîche maison », « pain maison », « frite maison », « desserts faits maison »).

## Ce qui fonctionne

- **Horaires en direct**, à l'heure de Paris : « Ouvert jusqu'à minuit », « Ferme bientôt, à 14h30 », « Fermé, ouvre demain à 11h », jour actuel mis en avant, et le grand bandeau qui devient « Le grill est chaud. » ou « Le grill rallume à 18h. ».
- **La carte complète** : 10 catégories, tous les produits et tous les prix de la carte papier, avec une barre de catégories qui suit la lecture.
- **Appeler** depuis chaque section, et une barre « La carte / Appeler » en bas de l'écran sur téléphone.
- **Itinéraire et avis Google** en liens directs.
- **Plan Google Maps** chargé seulement après un clic d'accord.

## Les photos

Les emplacements des photos affichent pour l'instant un fond aux couleurs du Sésame (braise orange et graines), avec le nom du plat. Chaque emplacement porte un attribut `data-photo` qui donne le nom du fichier attendu (voir `PROMPTS.md`).

Pour poser une photo, ajouter l'image dans l'emplacement :

```html
<figure class="cat__media shot" data-photo="tacos-braise">
  <img src="assets/photos/tacos-braise.webp" width="1200" height="1500" alt="Tacos à la braise coupé en deux, sauce fromagère" loading="lazy">
</figure>
```

L'image couvre alors le fond et le nom du plat. Les PNG de Midjourney seront recadrés et compressés en AVIF et WebP, avec une version téléphone pour l'accueil.

**Les vraies photos à faire sur place** : la devanture, la salle rénovée (vue d'ensemble et détail), le grill en service. Liste et conseils dans `PROMPTS.md`.

## À confirmer avec le gérant

1. **La société qui exploite le restaurant** : dénomination, SIRET, capital, siège, directeur de la publication, e-mail. Les registres publics indiquent que l'ancienne société LE SESAME (SIREN 518 659 123) est en liquidation et inactive depuis juillet 2026 : il faut les informations de la société actuelle.
2. **Ce que comprend « en menu »** : le site indique « les frites et une boisson ».
3. **Livraison** : aucune page Uber Eats ou Deliveroo du Sésame n'a été trouvée. La carte « En livraison » est prête dans `index.html`, masquée : il suffit d'y mettre les deux liens et de retirer l'attribut `hidden`.
4. **Snapchat et TikTok** : les noms sont affichés (« LeSesame Vaulx », « Le Sesame Vaulx »), les liens sont à ajouter.
5. **Halal** : le mot n'est pas utilisé tant que ce n'est pas confirmé. C'est pourtant une recherche importante pour leur clientèle.
6. **Orthographe corrigée** par rapport à la carte papier : Margherita (Marguarita), Chèvre, Boisée, Américaine, Végétarienne, Norvégienne, Fruits de mer, Fromagère, samoussas, anchois marinés. La pizza Grecque est écrite en orange sur la carte papier sans la mention « base crème » : vérifier sa base.
7. **L'année d'ouverture** : « depuis 20XX » serait un vrai argument de confiance pour un snack de quartier.
8. **Les photos de plats** générées par IA doivent être validées une par une par le gérant.

## SEO

- Titre de 61 caractères et description de 148 caractères.
- Un seul `h1`, hiérarchie de titres sans saut, tableaux de prix avec en-têtes.
- Données structurées schema.org `Restaurant` : adresse, téléphone, horaires (y compris le vendredi en continu), type de cuisine, gamme de prix.
- Image de partage 1200 × 630 (`og-image.jpg`) pour WhatsApp, Snapchat et les réseaux.
- À la mise en ligne : retirer `noindex`, ajouter `canonical` et `og:url` vers le domaine du restaurant, mettre `robots.txt` à la racine avec l'adresse du `sitemap.xml`.

## Sécurité

- **Politique de sécurité des contenus (CSP)** dans chaque page : scripts et styles limités au site, aucun script ni style en ligne, cadre limité à Google Maps, `object-src 'none'`, `base-uri 'self'`.
- **Fichier `_headers`** prêt pour un hébergeur qui le lit (Netlify, Cloudflare Pages) : CSP, `frame-ancestors 'none'`, HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`. GitHub Pages l'ignore.
- **Aucune donnée collectée**, aucun cookie, aucun stockage sur l'appareil du visiteur.

## Écran : la page ne bouge jamais sur les côtés

Les mêmes protections que pour Regnum et La Casa Blanca :
- `html` refuse le défilement horizontal et le rebond (`overflow-x:hidden`, `overscroll-behavior-x:none`) ;
- au doigt, la page n'accepte que le défilement vertical et le zoom (`touch-action:pan-y pinch-zoom`) ;
- seule la barre des catégories de la carte se balaie horizontalement.

## Tests réalisés

- **Largeurs** de 320 à 1920 px (13 tailles) : aucun débordement, aucun élément hors de l'écran.
- **Balayage au doigt simulé** sur iPhone SE, iPhone 13, Pixel 7 et Galaxy S9+, à quatre hauteurs de la page : la page ne se décale pas.
- **Accessibilité** : axe-core (WCAG 2.1 AA et bonnes pratiques) sur les trois pages, ordinateur et téléphone : aucune erreur. Navigation au clavier, lien d'évitement, menu mobile qui garde le clavier et se ferme avec Échap, animations coupées si l'appareil le demande.
- **Horaires** : 11 cas testés avec une horloge fixée (midi, fermeture proche, après minuit, vendredi, dimanche, heure d'été).
- **Réseau** : aucune requête vers un autre site avant le clic sur le plan, aucun cookie.
