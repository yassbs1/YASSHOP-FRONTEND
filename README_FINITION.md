# YASSHOP Frontend – finition

Cette version conserve les fichiers existants et ajoute les écrans/fonctions manquants en s'appuyant sur les routes API déjà présentes dans le backend.

## Fonctionnalités ajoutées
- Fiche détaillée d'un produit et ajout au panier.
- Panier : affichage, modification de quantité et suppression d'articles.
- Commandes : formulaire de livraison, création de commande, ajout des lignes et historique.
- Espace client : informations du compte et aperçu des commandes.
- Administration : gestion des produits, catégories, images, utilisateurs et rôles selon les endpoints backend existants.
- Navigation vers le panier et les commandes, protection des routes.

## Installation / lancement
1. Ouvrir un terminal dans `frontend`.
2. Exécuter `npm install`.
3. Démarrer le backend séparément depuis le dossier racine avec `npm run dev` ou la commande configurée dans le backend.
4. Exécuter `npm run dev` dans `frontend`.
5. Se connecter avec un compte existant. L'administration exige un utilisateur ayant `role_id = 4`.

Le proxy Vite existant transmet `/api` et `/uploads` à `http://localhost:5000`.

## Limites à connaître
- Le backend ne fournit pas de route client de modification de profil : l'espace client affiche les données conservées à la connexion et les commandes sans proposer une modification qui échouerait côté serveur.
- Le processus de commande utilise les endpoints existants : création de commande, ajout des lignes de commande (qui mettent à jour le total côté serveur), puis suppression des lignes du panier. Si une requête échoue au milieu, vérifier l'historique avant de relancer pour éviter une commande partielle/doublon.
- Le paiement est une sélection de mode enregistrée par l'API, pas un paiement réel par carte.
- Le build de production doit être vérifié sur la machine Windows du projet après `npm install`. Les `node_modules` fournis dans l'archive source sont spécifiques à l'environnement et ne sont pas inclus dans cette livraison.
