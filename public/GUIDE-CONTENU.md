# Compléter les fiches projets — Liner Notes

## Modifier une fiche

Les informations affichées sur la page Projets sont regroupées dans
`src/data/projects.ts`. Chaque objet du tableau `projects` correspond à un vinyle.
Renseignez son titre, son résumé, son contexte, ses dates, son équipe, ses outils,
ses fonctionnalités, votre contribution, le résultat et le lien vers le dépôt.

Les champs encore inconnus peuvent rester à `[À COMPLÉTER]`. Remplacez-les par des
informations vérifiables avant publication. Le dépôt est le seul lien externe affiché.

## Ajouter une capture

1. Placez la capture dans `public/content/screenshots/`.
2. Dans l’objet du projet, indiquez son chemin dans `screenshot`, par exemple
   `./content/screenshots/mon-projet.webp`.
3. Rédigez `alt` pour décrire l’image aux personnes qui utilisent un lecteur d’écran.

Privilégiez WebP ou AVIF, évitez les espaces dans les noms de fichiers et gardez un
poids raisonnable. La capture est chargée en différé. Si elle est absente, la fiche
affiche un visuel de remplacement.

## Ajouter un projet

1. Dupliquez un objet dans `src/data/projects.ts`.
2. Attribuez-lui un `id` unique composé de lettres minuscules, chiffres et tirets.
3. Remplissez les informations affichées, puis vérifiez le résumé, les liens et
   la capture.

Aucun fichier Markdown complémentaire n’est nécessaire : l’objet du projet contient
toutes les informations de sa fiche.

## Vérifier les changements

Lancez `npm test` puis `npm run build`. Pendant le développement, `npm run dev`
permet de vérifier la fiche dans le navigateur.
