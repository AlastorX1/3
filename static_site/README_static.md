 - index.html — page d'accueil avec 10 produits en vedette
 - all-products.html — page unique contenant toutes les fiches produits
 - styles.css — styles globaux
 - assets/images/ — dossier pour placer vos images
 
 Modifier les produits:
 - La page `all-products.html` rassemble toutes les fiches produit. Ouvrez ce fichier et éditez les sections correspondant à chaque produit (ancrées `#p1`..`#p10`).
 - Pour ajouter/remplacer une image : placez-la dans `assets/images/` et modifiez le `src` de l'`<img>` vers `/assets/images/monimage.jpg`.

Déployer:
- Vous pouvez simplement copier le dossier `static_site` sur un hébergement ou utiliser GitHub Pages / Netlify.

Si vous voulez, je peux :
- Ajouter un formulaire de recherche côté client (JS) ou pagination statique.
- Générer automatiquement les pages produit depuis un seul template.
- Ajouter l'upload d'images côté serveur.
