# Bloc — salle d'escalade (projet Tailwind CSS v4)

Site vitrine fictif d'une salle d'escalade de bloc : accueil, planning filtrable, réservation en 3 étapes, espace membre et contact/FAQ, en thème clair et sombre.

## Stack

- **Vite 8** : serveur de dev et build, en HTML multi-pages.
- **Tailwind CSS v4** via `@tailwindcss/vite`. Toute la config est dans `src/style.css` (pas de `tailwind.config.js`).
- **Alpine.js** pour l'interactivité (burger, thème, filtres, formulaire), écrit directement dans le HTML.
- **Données en JSON** dans `src/data/`.

## Installation et lancement

Il faut **Node.js 26** (la version utilisée par la CI et par Netlify).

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
| `with-aside` | contenu principal + panneau latéral (passe dessous sur mobile) |
| `plan-day`, `plan-slot` | planning : titre d'un jour, cours cliquable (`aria-pressed="true"` = sélectionné) |
| `resa-steps` | indicateur d'étapes (`aria-current="step"` = en cours, `is-done` = passée) |
| `resa-step`, `resa-fields` | étape du formulaire (`fieldset` + `legend`), champs côte à côte |
| `resa-slot`, `resa-check` | bouton radio en pilule, case à cocher + texte |
| `resa-alert`, `resa-done`, `resa-nav`, `resa-recap` | bandeau d'erreur, carte de succès, boutons Retour/Continuer, récapitulatif |

Niveaux : Débutant = vert, Intermédiaire = orange, Confirmé = noir.

### Règle du projet : pas de classes répétées

Si la même suite de classes Tailwind apparaît deux fois, on en fait un composant `@utility` dans `src/style.css`. `npm run check:classes` le vérifie, et la CI le lance sur chaque pull request.

## Répartition

### Déjà fait (socle commun)

- [x] Projet Vite 8 + Tailwind v4 + Alpine, pages rangées dans `pages/`
- [x] Design system dans `src/style.css` : tokens, mode sombre, composants (voir le tableau plus haut)
- [x] Page `pages/design-system.html` qui montre tous les composants
- [x] Partials : `<head>`, header (menu burger, bouton de thème, lien actif), footer
- [x] Thème clair/sombre mémorisé dans le navigateur, sans flash au chargement
- [x] Planning : grille de la semaine, filtres niveau et type, panneau de détail (Personne 2)
- [x] Réservation : formulaire en 3 étapes avec validation, récapitulatif et total (Personne 2)
- [x] CI GitHub Actions (`check:classes` + build) et déploiement Netlify (Node 26)

### Reste à faire

| Qui | À faire | Fichiers |
| --- | --- | --- |
| **Personne 1** — vitrine et design system | Accueil : seul le hero existe. Reste : les 6 circuits, les tarifs (`table-bloc`), les avis et le bandeau CTA. Ajouter dans `src/style.css` les composants dont les autres ont besoin. | `index.html`, `src/style.css`, `partials/` |
| **Personne 2** — planning et réservation | Planning : passer de la liste d'exemple à une vraie grille de la semaine, ajouter le filtre par type de cours et compléter les données. Réservation : formulaire en 3 étapes (créneau, coordonnées, récapitulatif) avec validation. | `pages/planning.html`, `src/pages/planning.js`, `src/data/`, `pages/reservation.html`, `src/pages/reservation.js` (à créer) |
| **Personne 3** — espace membre et contact | Espace membre : sidebar, statistiques, graphique de progression, historique (`table-bloc`). Contact : FAQ en accordéon, formulaire de contact, infos pratiques. Audit d'accessibilité et PDF de rendu. | `pages/espace.html`, `src/pages/espace.js` (à créer), `pages/contact.html` |
| **Tout le monde** | Responsive et mode sombre de ses pages, relecture de la PR d'un autre. | |

Un nouveau composant de page (`src/pages/xxx.js`) s'enregistre dans `src/main.js` avec `Alpine.data('xxx', xxx)`, comme `planning`.

Un commentaire `<!-- PERSONNE X -->` en haut de chaque page rappelle ce qu'il reste à faire.


## Déploiement

Le site est déployé sur **Netlify** depuis le repo GitHub. La config est dans `netlify.toml` : commande `npm run build`, dossier `dist`, Node 26. Chaque push sur `master` est déployé, et chaque pull request reçoit un lien de prévisualisation.
