# Bloc — salle d'escalade (projet Tailwind CSS v4)

Site vitrine fictif d'une salle d'escalade de bloc : accueil, planning filtrable, réservation en 3 étapes, espace membre et contact/FAQ, en thème clair et sombre.

Maquette de référence : https://claude.ai/artifact/P26eSG8pV1fXwoi1rmxVpq

## Stack

- **Vite 8** : serveur de dev et build, en HTML multi-pages.
- **Tailwind CSS v4** via `@tailwindcss/vite`. Toute la config est dans `src/style.css` (pas de `tailwind.config.js`).
- **Alpine.js** pour l'interactivité (burger, thème, filtres, formulaire), écrit directement dans le HTML.
- **Données en JSON** dans `src/data/`.

## Installation et lancement

Il faut Node.js 20 ou plus.

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # génère dist/
npm run preview        # sert dist/ en local
npm run check:classes  # vérifie qu'aucune suite de classes Tailwind n'est répétée
```

## Structure

```
index.html             page d'accueil (reste à la racine)
pages/                 planning, reservation, espace, contact
pages/design-system.html  page de référence de tous les composants (hors menu)
partials/              head, header, footer : inclus dans chaque page
src/style.css          design system : tokens (@theme), mode sombre, composants (@utility)
src/main.js            Alpine : thème, navigation, composants de page
src/pages/*.js         un composant Alpine par page (ex. planning.js)
src/data/*.json        cours et séances
scripts/check-classes.js
```

### Les partials

Dans une page, `<!-- include: header.html -->` est remplacé par `partials/header.html` (mini-plugin dans `vite.config.js`). Le header, le footer et le `<head>` ne sont donc écrits qu'une fois. Chaque page déclare son nom avec `<body data-page="planning">`, ce qui met le bon lien du menu en surbrillance.

Pour ajouter une page : copier une page existante de `pages/`, changer `data-page` et le `<title>`, puis l'ajouter à la liste `pages` de `vite.config.js` (ex. `'pages/tarifs'`). Les liens pointent vers `/pages/tarifs.html`.

## Design system

Les couleurs sont des tokens `@theme` : `bg`, `surface`, `surface-2`, `ink`, `muted`, `line`, `accent` (lime), `primary` (pétrole), `on-primary`, `ok`, `err`, et les 6 circuits `circuit-jaune` … `circuit-noir`. Ils donnent directement des classes Tailwind : `bg-surface`, `text-muted`, `border-line`…

Le mode sombre redéfinit seulement ces tokens sur `.dark` : **pas besoin d'écrire `dark:` sur les couleurs du thème**. La variante `dark:` reste disponible pour les cas particuliers. Police : Archivo, titres condensés (`h1`, `h2`, `h3` déjà stylés).

| Composant | Usage |
| --- | --- |
| `page-section` | une section de page (largeur max, marges) |
| `page-wrap` | conteneur centré sans marge verticale |
| `section-head` | titre de section + texte aligné à droite |
| `lead` | paragraphe d'intro gris |
| `actions` | rangée de boutons |
| `btn` + `btn-accent` / `btn-primary` / `btn-ghost` (+ `btn-icon`) | boutons |
| `card` (+ `card-link` si cliquable) | cartes |
| `badge` (+ `badge-accent`) | étiquettes |
| `lvl circuit-vert` | niveau = pastille en forme de prise |
| `num` | chiffres condensés (prix, stats) |
| `navl` | lien de menu (`aria-current="page"` = actif) |
| `field-label`, `field`, `field-error` | formulaires (`aria-invalid="true"` = bordure rouge) |
| `table-bloc` | tableau (dans un `div.overflow-x-auto`) |

Niveaux : Débutant = vert, Intermédiaire = orange, Confirmé = noir.

### Règle du projet : pas de classes répétées

Si la même suite de classes Tailwind apparaît deux fois, on en fait un composant `@utility` dans `src/style.css`. `npm run check:classes` le vérifie, et la CI le lance sur chaque pull request.

## Répartition

| Qui | Quoi | Fichiers |
| --- | --- | --- |
| **Personne 1** — design system et vitrine | compléter les composants, header/burger, footer, bouton de thème, page Accueil (hero, circuits, tarifs, avis, CTA) | `src/style.css`, `partials/`, `index.html` |
| **Personne 2** — planning et réservation | grille de la semaine filtrable, formulaire en 3 étapes avec validation | `pages/planning.html`, `pages/reservation.html`, `src/pages/planning.js`, `src/pages/reservation.js`, `src/data/` |
| **Personne 3** — espace membre et contact | dashboard (sidebar, stats, graphique, historique), FAQ en accordéon et formulaire de contact, audit d'accessibilité, PDF | `pages/espace.html`, `pages/contact.html`, `src/pages/espace.js` |
| **Tout le monde** | responsive et mode sombre de ses pages, relecture de la PR d'un autre | |

Un commentaire `<!-- PERSONNE X -->` en haut de chaque page rappelle ce qu'il reste à faire.

## Git

```bash
git checkout -b prenom/planning   # une branche par personne ou par fonctionnalité
git add . && git commit -m "Planning : filtre par niveau"
git push -u origin prenom/planning
```

Puis ouvrir une pull request vers `master`. Un autre membre la relit avant le merge. Si deux personnes ont besoin d'un nouveau composant, la Personne 1 l'ajoute dans `src/style.css` pour éviter les conflits.

## Déploiement

**Netlify** ou **Vercel** : importer le repo GitHub, la config est déjà là (`netlify.toml`, `vercel.json` : commande `npm run build`, dossier `dist`). Chaque push sur `master` est déployé, et chaque pull request reçoit un lien de prévisualisation.

**GitHub Pages** : mettre `base: '/nom-du-repo/'` dans `vite.config.js` et utiliser des liens relatifs.
