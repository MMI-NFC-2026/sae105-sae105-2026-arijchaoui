# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

Je me suis appuyé sur la maquette Figma pour organiser les pages et définir la hiérarchie des titres, des textes et des cartes. Le fichier `CONTENU.md` m’a aidé à reprendre les textes et les informations prévus sans les réécrire.

## Le HTML

J’ai structuré les pages avec des éléments adaptés à leur rôle (`header`, `nav`, `main`, `section` et `footer`). Les cours sont présentés sous forme de listes et les images ont un texte alternatif. J’ai retenu que la structure HTML aide à la fois la navigation et la compréhension du contenu.

## Le CSS

J’ai regroupé les couleurs, les espacements et quelques styles communs dans des variables CSS. J’utilise notamment Grid pour organiser l’accueil et les cartes, avec des règles adaptées aux petits écrans. Cela m’a appris à séparer la structure du contenu de sa présentation.

## Le défi de ma charte

Le défi était de créer le quadrillage et les titres en dégradé uniquement en CSS. J’ai utilisé des `repeating-linear-gradient` pour le fond et `background-clip: text` pour le titre. Il faut garder un contraste suffisant pour que ces effets décoratifs ne nuisent pas à la lecture.

## L’accessibilité

J’ai ajouté un lien d’accès direct au contenu, des repères de navigation, des textes alternatifs et des styles de focus visibles. La galerie d’images peut aussi être utilisée au clavier et tient compte de la préférence de réduction des animations pour le défilement du carrousel. 

## Le poids des pages

Les photos utilisées sont en AVIF ; dans le dossier, elles pèsent environ 5 à 12 Ko chacune. Cela aide à limiter le poids des images. Il reste utile de vérifier le poids total des pages et leur affichage sur plusieurs navigateurs.

## Le JavaScript

Le JavaScript ajoute les commandes du carrousel de cours et une visionneuse pour agrandir les images. J’ai appris à rendre ces commandes utilisables au clavier et à ne pas imposer un défilement animé aux personnes qui préfèrent réduire les animations.

## L’IA

J’ai utilisé l’IA comme aide ponctuelle pour ajuster le CSS, notamment l’étiquette « Escalade associative » de l’accueil afin qu’elle reprenne le style des étiquettes de cours sans s’étirer sur toute la largeur. J’ai vérifié la règle ajoutée et le résultat du diff, mais je dois aussi contrôler le rendu dans le navigateur.
