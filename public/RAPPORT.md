# Liner Notes — Rapport de transformation et checklist de remise

## 1. Écarts du template initial

| Critère | État initial | Intervention |
| --- | --- | --- |
| Positionnement recruteur | Accroche créative, objectif peu visible | Objectif, localisation, disponibilité et accès entretien dès l’accueil |
| Navigation | Non sticky, libellés métaphoriques | Menu fixe, rubriques explicites et lien d’évitement |
| Projets | 4 concepts, pas d’expérience imposée | 3 emplacements, premier réservé au stage/apprentissage S4 ou S6 |
| Preuves | Détails communs, liens et captures absents | Données distinctes par projet : contexte, dates, équipe, rôle, fonctionnalités, technologies, tests, résultats, démo, dépôt, capture et alternative textuelle |
| Hiérarchie des fiches | Technique trop tôt | Résumé compréhensible, démo/code, capture, fonctionnalités/contribution, puis technique dépliable |
| Compétences | Synthèse peu étayée | Développement, qualité/méthodes et savoir-être avec exemples à renseigner |
| Formation | Parcours générique | Rubrique Formation & expérience explicite |
| Veille | Absente | Méthode et 2 emplacements de notes originales, sources et application personnelle |
| Contact | E-mail et réseaux seulement | Formulaire validé par le navigateur et mention données personnelles |
| CV | Impression du site seulement | Fichier PDF téléchargeable, explicitement modèle à remplacer |
| SEO | Métadonnées non personnalisées | Langue française, titre, description, titres structurés |
| Performance | Aucune mesure fournie | Images différées dimensionnées, secours visible, décoration CSS/SVG, build minifié et recommandations de cache |
| Export | Première version Vue | Nouvel export Vue 3 natif avec les mêmes rubriques et interactions |

## 2. Ce qui fonctionne

- Sélection des vinyles au toucher, par clic, avec les flèches et au clavier.
- Animation courte à la sélection, désactivée si le système demande moins de mouvement.
- Fiche complète actualisée sous le carrousel et détails techniques dépliables.
- Pages principales distinctes, menu mobile, menu sticky et lien d’évitement.
- Notes de veille dépliables via des éléments HTML natifs.
- Validation native du formulaire : nom, e-mail, message et lecture de la mention.
- Préparation d’un e-mail via `mailto:` après configuration du destinataire.
- Téléchargement du modèle de CV PDF et du projet Vue.
- Le site ne stocke aucune soumission. Pas de localStorage ni base de données pour le contact.

## 3. Limites à ne pas masquer

Ce portfolio est un **socle à compléter**, pas une candidature prête à envoyer.
Aucune identité, expérience, réalisation, source ou statistique n’a été inventée.

### Contact

Le formulaire **prépare un brouillon dans le logiciel de messagerie du visiteur**.
Il n’envoie aucun message depuis un serveur et ne confirme jamais un envoi.
Tant que l’adresse destinataire est `[À COMPLÉTER]`, il affiche un message explicite
et préserve la saisie en mémoire. Aucun stockage des champs par le site.
Pour une réception directement depuis le formulaire sans logiciel de messagerie,
connecter avant remise un service d’envoi sécurisé : validation serveur, anti-spam,
protection des secrets, information RGPD adaptée et test de réception.
Vérifier auprès de l’enseignant si le fonctionnement `mailto:` répond au critère demandé.

La mention décrit le comportement actuel du site. Compléter le responsable, son
contact et une durée de conservation réaliste pour les messages reçus.
Elle n’est pas une certification juridique. Les polices Google sont chargées depuis
un tiers ; les auto-héberger si nécessaire selon la politique de confidentialité retenue.

### CV et liens

`public/cv.pdf` est un **modèle**, pas le véritable CV de l’étudiant.
Le remplacer par un PDF final portant le nom, les coordonnées, la formation,
les compétences, les expériences et **un lien cliquable vers le vrai portfolio**.
Le modèle ne contient aucun lien fictif. Adapter également le nom du téléchargement.

Les boutons de démo, dépôt et réseaux non renseignés montrent une instruction
plutôt qu’un faux lien. Ils doivent être configurés et testés avant une candidature.
Pour un projet confidentiel, obtenir l’accord de l’entreprise et présenter
une preuve publique autorisée (dépôt documentaire, démo anonymisée, étude de cas).
Ne jamais publier de secrets, données clients ou code appartenant à une entreprise.

### Performances et accessibilité

Le build minifie les fichiers JavaScript/CSS ; la configuration Vite compacte également
le HTML de production. Les images, une fois ajoutées, sont chargées en différé,
dimensionnées et disposent d’un secours graphique. Le cache dépend de l’hébergeur.
Un exemple `_headers` est fourni pour les plateformes compatibles ; l’adapter ailleurs.
Privilégier WebP/AVIF et des captures de taille appropriée.

**Aucune mesure PageSpeed, aucun temps garanti inférieur à 3 secondes, aucune
certification WCAG et aucun audit multi-navigateur ne sont revendiqués.**
Les contrôles de compilation ne remplacent pas les tests en navigateur.

## 4. Personnaliser le projet Vue

1. Dans `src/data/`, remplacer les `[À COMPLÉTER]` dans `profile.ts`, `projects.ts` et `background.ts`.
2. Vérifier chaque objet projet : les informations et liens sont indépendants.
3. Ajouter les captures dans `public/` et renseigner `screenshot` et `alt`.
4. Rédiger les notes de veille dans ses propres mots, dater et citer les sources.
5. Réviser les formulations à la première personne pour qu’elles soient personnelles.
6. Remplacer `public/cv.pdf` et son nom de téléchargement dans `components/SiteHeader.vue` et `pages/JourneyPage.vue`.
7. Compléter titre et description dans `index.html`, puis ajouter l’URL canonique
   seulement quand le nom de domaine est connu.
8. Adapter le formulaire et la mention données personnelles au mode d’envoi retenu.
9. Retirer avant candidature les liens de documentation du composant `SiteFooter.vue`,
   présents pour les besoins de cette livraison. Le lien ZIP n’est présent que dans la preview.

## 5. Tests avant dépôt

- [ ] Identité, objectif (stage S6 / apprentissage / emploi) et disponibilité renseignés.
- [ ] À propos bref, personnel et sans jargon inutile.
- [ ] Trois projets authentiques, dont le stage ou apprentissage S4/S6.
- [ ] Dates, structure, taille d’équipe et contribution individuelle de chaque projet.
- [ ] Démonstration ou dépôt réel, public, accessible en navigation privée.
- [ ] Captures réelles compressées, alt utile, autorisation de publication obtenue.
- [ ] Fonctionnalités, langages, frameworks, tests et résultats renseignés.
- [ ] Hard skills et soft skills prouvés par un exemple.
- [ ] Formation renseignée.
- [ ] Méthode de veille et notes originales avec sources réelles.
- [ ] Véritable CV PDF téléchargé et contrôlé, avec lien cliquable vers le portfolio.
- [ ] Lien du portfolio également inscrit dans le CV transmis au recruteur.
- [ ] GitHub/GitLab à jour, README clairs, pas de dépôt privé inaccessible.
- [ ] Formulaire testé : erreurs, destinataire, ouverture du client mail ou service réel.
- [ ] Mention données personnelles complétée et cohérente avec le traitement réel.
- [ ] Navigation Tab / Shift+Tab / Entrée / Espace / flèches et focus visibles.
- [ ] Lecteur d’écran vérifié, titres et noms des contrôles compréhensibles.
- [ ] Tests à 360, 800, 1024 et 1280 px, zoom à 200 %, sans débordement horizontal.
- [ ] Test mobile tactile et tablette, réduction du mouvement activée puis désactivée.
- [ ] Tous les liens vérifiés, aucune erreur console et orthographe relue.
- [ ] PageSpeed Insights mobile/ordinateur mesuré sur l’URL publique ; viser < 3 s,
  optimiser selon les résultats réels, noter date et conditions de mesure.
- [ ] Domaine court et sérieux, HTTPS et cache configurés.
- [ ] Site ouvert en navigation privée depuis un autre appareil.
- [ ] URL finale déposée sur Moodle avant le lundi 1/12 à 23h59.
  **L’année n’est pas indiquée dans la consigne : la confirmer auprès de l’enseignant.**

## 6. Livraison et contrôles techniques

La preview Figma reste en React ; l’archive est un projet **Vue 3 natif** autonome
avec composants `.vue`, Composition API, TypeScript, Vite et Tailwind.
L’archive inclut les sources, le rapport, le modèle de CV et `dist/` prêt à héberger.
Les contrôles TypeScript et le build de production sont exécutés lors de l’export.
Le déploiement réel, le nom de domaine et le dépôt Moodle ne sont pas effectués.

## 7. Pages principales et sélection intégrée des projets

- Accueil, Projets, À propos, Parcours et Contact deviennent des vues distinctes ;
  la veille possède aussi sa page.
- Les projets n’ont plus de page individuelle : sélectionner un vinyle affiche
  sa fiche complète directement sur la page Projets, y compris son récit Markdown.
- Les liens de l’accueil présélectionnent un disque via `#/projets?selection=identifiant`.
- Les anciennes adresses de fiches ouvrent cette collection avec le disque sélectionné.
- Menu actif, titre d’onglet par page, focus repositionné sur le contenu après navigation,
  retour/précédent du navigateur et état « page introuvable ».
- Le carrousel est conservé sur la page Projets et actualise le contenu placé dessous.
- Chaque récit est un fichier Markdown indépendant dans `public/content/projects/`.
- Titres, gras, souligné, italique, listes, citations, liens, code et plusieurs captures.
- Le rendu n’injecte pas de HTML brut et filtre les protocoles des liens.
- `GUIDE-CONTENU.md` explique comment compléter ou créer une fiche.

Ce sont des routes rendues côté client avec fragments d’URL, pas des pages HTML
pré-rendues. Ce choix permet l’actualisation des rubriques sur un hébergement
statique sans réécriture serveur. Il n’y a ni CMS, ni compte éditeur, ni sauvegarde
administrateur : les fichiers se modifient dans le projet exporté.

## 8. Lisibilité du projet Vue après refonte

- `App.vue` limité à l’assemblage des composants de mise en page.
- Une vue lisible par rubrique dans `src/pages/`.
- Composants spécialisés : en-tête, pied de page, notifications, carrousel, fiche,
  capture, chargement du récit et rendu Markdown.
- Données personnelles et projets déplacés vers des fichiers typés de `src/data/`.
- Effets navigateur isolés dans `src/composables/`.
- Fonctions testables de navigation, contact, liens et Markdown dans `src/utils/`.
- `v-model`, `computed` et éléments HTML natifs employés directement, sans
  wrappers de setters imitant React ni templates générés sans indentation.
- Le script de livraison ne génère plus le code Vue depuis React : il synchronise
  les documents publics, teste, compile et archive le projet écrit à la main.
- `README.md` et `ARCHITECTURE.md` expliquent le rôle des fichiers et les flux.
- Tests sur la sélection intégrée, les liens, le brouillon, le Markdown et la
  présence des récits ; contrôle TypeScript et compilation de production.
