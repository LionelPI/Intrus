# L’Intrus

Décompresse le ZIP, ouvre ce dossier dans WebStorm, puis ouvre index.html dans Chrome. Aucun serveur ou paquet à installer. Sur téléphone, ouvre le lien hébergé puis touche le bouton plein écran en haut à droite.

Pour tester rapidement, laisse les prénoms vides. Touche un portrait pour le changer. Le bouton avec les curseurs sous les modes ouvre les options. Sur chaque carte, maintiens le bouton pendant au moins une demi-seconde, lis ton mot puis relâche.

## Organisation

- index.html charge les styles et les scripts classiques dans l’ordre.
- style.css gère le format mobile, les animations, les illustrations et la typographie Barlow Condensed sous licence OFL.
- images contient les deux planches graphiques utilisées comme sprites CSS. Conserve leurs dimensions et la position des éléments.
-  contient 15 thèmes. Chaque ligne correspond à un niveau et les trios sont séparés par un point-virgule.
-  gère la partie, les votes, le synthétiseur Web Audio et le classement. Les fonctions start, deal, draw, vote, resolveVote et finish suivent le déroulement d’une manche.

Les réglages et le classement sont locaux au navigateur. Actualiser pendant la partie met fin à la manche. Le bouton Classement permet de repartir de zéro. Les événements sont des consignes de jeu à appliquer entre joueurs.
