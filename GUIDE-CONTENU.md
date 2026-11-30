# Compléter les fiches projets — Liner Notes

## Où écrire ?

Chaque projet dispose de son propre fichier Markdown, modifiable dans un éditeur de texte :

| Vinyle sélectionné | Fichier |
| --- | --- |
| Stage / apprentissage | `public/content/projects/stage.md` |
| Projet universitaire | `public/content/projects/universitaire.md` |
| Projet personnel | `public/content/projects/personnel.md` |

Le nom du fichier correspond à l’`id` du projet dans `src/data/projects.ts` (export Vue).
Les informations courtes (titre, dates, résumé, équipe, démo et dépôt) se renseignent
dans cet objet. Le récit libre et les captures se renseignent dans le fichier `.md`.
Sur la page Projets, le choix d’un vinyle affiche automatiquement la fiche complète
juste en dessous : il n’y a plus de page séparée par projet.

Il n’y a pas d’éditeur administrateur ni de sauvegarde en ligne. Modifiez les fichiers
du projet téléchargé. Pendant `npm run dev`, actualisez la page après modification
d’un Markdown. Après mise en production, republiez le fichier Markdown changé ou
reconstruisez et republiez `dist/`. Aucune base de données n’est nécessaire.

## Titres et texte

```text
## Une grande section
Un paragraphe clair. Une idée principale par paragraphe.

### Une sous-section
Une autre explication.
```

Le titre du projet vient de `src/data/projects.ts`. Dans la fiche Vue, les titres
Markdown deviennent des titres de niveau 3 ou 4 : le niveau 1 est le titre de la
page Projets, et le niveau 2 est le titre de la réalisation sélectionnée.

## Mise en forme

```text
**Un passage en gras**
++Un passage souligné++
_Un passage en italique_
`unNomDeFonction()`
```

`++texte++` produit du souligné. Réservez-le aux passages importants : les liens
restent eux aussi soulignés, mais se distinguent par leur couleur et une flèche.
Ne croisez pas les syntaxes à l’intérieur d’un même passage.

## Ajouter autant de screenshots que nécessaire

1. Créez le dossier `public/images/` si besoin.
2. Ajoutez un fichier, par exemple `stage-tableau-de-bord.webp`.
3. Dans le Markdown, écrivez sur une ligne indépendante :

```text
![Tableau de bord : filtres de recherche et liste des résultats](./images/stage-tableau-de-bord.webp)

Ce tableau permet à [À COMPLÉTER] de [À COMPLÉTER].
```

Le texte entre crochets décrit la capture pour les lecteurs d’écran et sert de légende.
Ne mettez pas `public/` dans l’URL. Évitez les espaces dans les noms de fichiers.
Privilégiez WebP/AVIF, une largeur adaptée (par exemple 1200 px) et un poids maîtrisé.
Les images sont chargées en différé ; un fichier absent affiche un secours visible.
Les URL HTTPS d’images sont aussi acceptées, mais les images locales sont plus durables.

## Listes, citations, liens et séparateurs

```text
- Première fonctionnalité et utilité
- Deuxième fonctionnalité et utilité

> Une observation personnelle, une idée importante ou un retour autorisé.

[Consulter le dépôt](https://github.com/votre-compte/votre-projet)

---
```

Remplacez les exemples d’URL par des liens réels. Les adresses relatives doivent
commencer par `./` ou `/`. Les liens de navigation internes utilisent `#/...`.
Les liens Markdown s’ouvrent dans un nouvel onglet.

## Code

Entourez un bloc de code de trois accents graves sur une ligne avant et après le code.
Le code est affiché tel quel, sans exécution ni coloration syntaxique complexe.

## Ajouter un nouveau vinyle et sa fiche

1. Dans `src/data/projects.ts`, dupliquez un objet du tableau `projects`.
2. Donnez-lui un `id` unique, sans espace ni accent, par exemple `mon-outil`.
3. Renseignez ses champs, notamment `title`, `subtitle`, `type`, `dates`, `demo` et `repo`.
4. Créez `public/content/projects/mon-outil.md`.
5. Le vinyle apparaît automatiquement dans la collection. En le sélectionnant,
   sa fiche et son récit s’affichent sur la même page.
6. Vérifiez le résumé, les liens réels, les captures et la navigation au clavier.

## Navigation

Accueil, Projets, À propos, Parcours et Contact sont des vues séparées. La veille a
également sa page, accessible depuis À propos et le pied de page.
Le CV reste un lien PDF direct. Chaque rubrique a une URL partageable, un titre
d’onglet et une gestion du retour/précédent du navigateur.
La page `#/projets` contient tous les vinyles : le changement de disque ne change
pas de page. Le lien `#/projets?selection=stage` permet seulement de présélectionner
le disque du stage depuis l’accueil. Les anciennes URL `#/projets/stage` ouvrent
la collection avec cette sélection, pas une page individuelle.
Le routage utilise `#/` pour rester compatible avec un hébergement statique sans
configuration serveur. Les fichiers HTML ne sont pas pré-rendus séparément.

## Sécurité et contenu

Le rendu n’accepte pas le HTML brut, les scripts, les iframes ou les URL `javascript:`.
Le Markdown supporté est volontairement limité à la syntaxe présentée dans ce guide.
Les contenus sont publics : ne publiez aucune donnée confidentielle.
Le formulaire de contact reste un préparateur d’e-mail, sans backend ni stockage.

## Où se trouve le code ?

- `src/App.vue` : cadre général du site.
- `src/pages/ProjectsPage.vue` : projet actuellement sélectionné.
- `src/components/VinylCarousel.vue` : défilement et choix du disque.
- `src/components/ProjectDetails.vue` : présentation de la fiche.
- `src/components/ProjectArticle.vue` : état de chargement et récit Markdown.
- `src/data/profile.ts` : identité et coordonnées.
- `src/data/projects.ts` : informations courtes de chaque réalisation.
- `src/data/background.ts` : formation, compétences et veille.
- `src/ui.ts` : styles partagés des boutons, champs et focus.

Lisez `README.md` puis `ARCHITECTURE.md` dans le projet téléchargé pour comprendre
le cheminement du code. Les composants Vue sont écrits directement, sans conversion
depuis React et sans outil qui écrase vos modifications.
