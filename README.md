# Liner Notes — Portfolio Vue 3

Un projet **Vue 3 + TypeScript + Vite + Tailwind CSS 4**, autonome et écrit en
composants Vue natifs. Aucune dépendance à React, à Figma Make ou à un générateur.

## Lancer le site

Installez Node.js **22.12 ou plus récent**, puis ouvrez ce dossier dans votre terminal :

```sh
npm install
npm run dev
```

Ouvrez l’adresse affichée par Vite. Avec pnpm, utilisez les commandes équivalentes.

## Par où commencer ?

| Je veux… | Je modifie… |
| --- | --- |
| Renseigner mon identité et mes coordonnées | `src/data/profile.ts` |
| Modifier les projets, liens et résumés | `src/data/projects.ts` |
| Écrire un récit et ajouter des captures | `public/content/projects/identifiant.md` |
| Ajouter mes images | `public/images/` (à créer) |
| Renseigner compétences, formation et veille | `src/data/background.ts` |
| Modifier une page | Son fichier dans `src/pages/` |
| Modifier le menu | `src/data/navigation.ts` et `components/SiteHeader.vue` |
| Ajuster un bouton ou un champ commun | `src/ui.ts` |
| Changer les polices ou les animations | `src/index.css` |
| Modifier le titre SEO et la description | `index.html` |
| Fournir mon vrai CV | Remplacer `public/cv.pdf` |

Remplacez les `[À COMPLÉTER]` par des faits vérifiables. Le PDF livré est un modèle.
Le guide `GUIDE-CONTENU.md` donne des exemples de Markdown.

## Lire le code, simplement

Commencez par `src/App.vue` : il assemble le cadre commun, sans mélanger les pages.

```text
src/
  App.vue                 # Cadre du site et choix de la page
  pages/                  # Une vue par rubrique principale
  components/             # Éléments visuels réutilisables
  composables/            # État et effets propres au navigateur
  data/                   # Informations à personnaliser
  utils/                  # Petites fonctions pures, testables
  types.ts                # Structure d’un projet et du formulaire
  ui.ts                   # Styles Tailwind communs
public/
  content/projects/       # Un récit Markdown par projet
  cv.pdf                  # À remplacer par le CV final
```

Consultez `ARCHITECTURE.md` pour suivre le fonctionnement complet, étape par étape.
Les fichiers sont modifiables directement : aucun script ne reconstruit votre code Vue
depuis une autre technologie.

## Comportement des projets

Les rubriques principales restent des pages distinctes. **Les projets ne sont pas
des pages** : sur `#/projets`, choisir un vinyle met à jour toute la fiche située
juste en dessous, y compris ses captures et son récit Markdown.

Depuis l’accueil, `#/projets?selection=stage` présélectionne un disque sur cette même
page. Les anciennes adresses `#/projets/stage` affichent la collection avec ce disque
sélectionné ; elles ne rendent plus de fiche séparée.

Les fragments d’URL fonctionnent sur un hébergement statique sans réécriture serveur.
Il ne s’agit pas de pages HTML pré-rendues indépendantes.

## Vérifier et publier

```sh
npm test
npm run build
npm run preview
```

- `test` vérifie le Markdown, les liens, la navigation, la sélection et le brouillon e-mail.
- `build` vérifie TypeScript et compile les fichiers de production dans `dist/`.
- `preview` sert cette version compilée localement.

Publiez **le contenu de `dist/`** sur votre hébergement statique, pas `node_modules/`.
Le fichier `public/_headers` propose du cache pour les plateformes compatibles.
Les polices Google nécessitent une connexion internet ; vous pouvez les auto-héberger.

## Ce qui reste volontairement sans serveur

Le formulaire ouvre un brouillon dans la messagerie du visiteur. Aucun message n’est
envoyé ni stocké par le site. Il faut renseigner le destinataire avant de l’utiliser.
Si un envoi direct est exigé, branchez un service sécurisé et adaptez la mention RGPD.
Les textes et images se modifient dans les fichiers, pas dans une interface administrateur.

Les tests automatisés ne garantissent ni l’accessibilité complète, ni un chargement
en moins de 3 secondes. Contrôlez le rendu mobile/tablette, les liens et PageSpeed sur
le domaine réellement publié. La checklist de remise figure dans `RAPPORT.md`.
