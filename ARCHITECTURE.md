# Comprendre le projet Vue

## 1. Le point d’entrée

`src/main.ts` importe le CSS puis monte `App.vue`.
`App.vue` contient seulement le cadre commun : bandeau, en-tête, contenu et pied de page.
Chaque rubrique est importée depuis `src/pages/`.

## 2. La navigation

`data/navigation.ts` décrit les pages.
`utils/navigation.ts` lit une adresse comme `#/projets?selection=stage`.
`composables/useNavigation.ts` écoute les changements d’adresse, met à jour le titre
de l’onglet et déplace le focus sur le contenu après une navigation.

Les vues sont choisies dans le petit tableau `views` de `App.vue`.
La page Projets reçoit en plus l’identifiant éventuel du vinyle à présélectionner.
Une adresse inconnue affiche `NotFoundPage.vue`.

## 3. Du clic sur un vinyle à la fiche affichée

1. `ProjectsPage.vue` possède l’index du projet sélectionné : `selectedIndex`.
2. `VinylCarousel.vue` reçoit cet index avec `v-model`.
3. Un clic, une flèche ou le défilement émet un nouvel index.
4. La propriété calculée `selectedProject` retrouve les données correspondantes.
5. `ProjectDetails.vue` affiche cette réalisation **dans la même page**.
6. La clé `project.id` remet à zéro les détails dépliés lors du changement de projet.

Le carrousel n’ouvre aucune route. Le défilement programmatique évite d’afficher
brièvement tous les projets intermédiaires et respecte la réduction du mouvement.
Un redimensionnement réaligne le disque courant.

## 4. Les données courtes et le récit long

- `data/profile.ts` : informations personnelles.
- `data/projects.ts` : projets typés par l’interface `Project` de `types.ts`.
- `data/background.ts` : compétences, formation et notes de veille.
- `public/content/projects/identifiant.md` : récit libre de chaque projet.

Il n’y a pas deux copies des mêmes données entre les composants d’une page.
Le nom du fichier Markdown correspond à l’identifiant du projet.

## 5. Le chargement du Markdown

`ProjectArticle.vue` s’occupe de l’affichage : chargement, erreur, bouton Réessayer et récit.
`useProjectMarkdown.ts` effectue la requête et annule la précédente si le disque change.
Cela empêche une réponse lente d’un ancien projet de remplacer le projet courant.

`utils/markdown.ts` analyse le sous-ensemble Markdown documenté.
`RichContent.vue` rend les blocs ; `InlineText.vue` rend le gras, les liens, etc.
Ces composants utilisent des nœuds Vue, **jamais `v-html`**.
Les adresses sont filtrées. `ProjectMedia.vue` gère le lazy loading et le secours d’image.

## 6. Les liens et le contact

`ExternalLink.vue` affiche un vrai lien quand sa destination est valide.
Sinon, il explique qu’elle reste à compléter, sans ouvrir une fausse adresse.
`utils/links.ts` vérifie les destinations autorisées.
`useNotice.ts` et `NotificationToast.vue` partagent uniquement un message temporaire.

`ContactPage.vue` utilise `v-model`, un objet `reactive` et la validation HTML native.
`utils/contact.ts` construit un `mailto:` encodé : il ne fait aucun envoi serveur.
Aucune donnée de formulaire n’est persistée.

## 7. Les styles

Les styles sont des classes Tailwind. `ui.ts` regroupe les quelques styles partagés
(boutons, focus, champs, largeur du contenu) pour éviter les répétitions.
`index.css` ne contient que les imports, le breakpoint et les animations.
Il n’y a pas de feuille de styles de composants à démêler.

## 8. Les tests

`scripts/test-content.mjs` teste le parseur Markdown.
`scripts/test-app.mjs` teste les fonctions de navigation, la sélection, le filtrage
des liens, le brouillon d’e-mail et la présence des fichiers de récit.
Les tests utilisent les fonctions pures de `utils/`, sans navigateur ni service externe.
`npm run build` ajoute le contrôle TypeScript des composants Vue.

Les contrôles visuels, le clavier, le tactile et la réception réelle des e-mails
restent à vérifier manuellement sur le site final.
