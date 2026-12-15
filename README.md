# YASSHOP FRONTEND — Documentation du projet

**Projet :** Développement frontend d'une boutique e-commerce généraliste  

**Équipe de réalisation :**

- Yasser Boussalem
- Benmechta Mohamed
- Ladjouze Zaki
- Abdelmalek Haithem

**Dépôt GitHub :** https://github.com/yassbs1/YASSHOP-FRONTEND  
**Backend associé :** https://github.com/yassbs1/YASSHOP

---

## 1. Présentation du projet

YASSHOP FRONTEND est la partie interface utilisateur du projet YASSHOP, une boutique en ligne généraliste (e-commerce).

Ce projet a été réalisé en équipe de quatre étudiants dans le cadre du développement d'une application web avec Vue.js.

L'objectif principal est de créer une interface moderne, interactive et responsive permettant aux utilisateurs de consulter les produits, gérer leur panier, effectuer des commandes et administrer les différentes données de la boutique.

Le frontend communique avec le backend développé avec Node.js, Express.js et MySQL à travers une API REST.

Le développement a été organisé en plusieurs étapes : configuration du projet, création des services, mise en place de l'authentification, développement des pages, intégration des fonctionnalités et tests.

## 2. Objectifs du projet

Les principaux objectifs sont :

- Développer une interface utilisateur avec Vue.js.
- Créer une navigation entre les différentes pages.
- Communiquer avec le backend à l'aide d'Axios.
- Organiser les appels API dans des services.
- Utiliser Pinia pour la gestion de l'état.
- Mettre en place l'authentification avec JWT.
- Gérer les autorisations selon les rôles.
- Développer les fonctionnalités CRUD.
- Ajouter des validations aux formulaires.
- Adapter l'interface aux différentes tailles d'écran.
- Utiliser Git et GitHub pour la gestion collaborative du code source.

## 3. Technologies et outils utilisés

| Technologie / Outil | Utilisation |
|---|---|
| Vue.js 3 | Développement de l'interface utilisateur |
| Composition API | Organisation de la logique des composants |
| JavaScript | Programmation des fonctionnalités |
| Vue Router | Navigation entre les pages |
| Pinia | Gestion centralisée de l'état |
| Axios | Communication avec l'API backend |
| Bootstrap | Mise en forme et composants visuels |
| HTML5 / CSS3 | Structure et présentation des pages |
| Vite | Configuration et lancement du projet |
| Node.js / Express | Backend et API REST |
| MySQL | Base de données |
| Visual Studio Code | Environnement de développement |
| Git / GitHub | Versionnement et collaboration |

## 4. Architecture générale

Le projet est organisé en plusieurs parties afin de séparer les responsabilités.

### 4.1 Interface utilisateur

Les pages Vue.js permettent à l'utilisateur d'interagir avec la boutique.

### 4.2 Services

Les services regroupent les fonctions responsables de la communication avec les endpoints du backend.

Cette organisation évite de répéter les appels HTTP dans les composants Vue.js.

### 4.3 Gestion de l'état avec Pinia

Pinia permet de centraliser les informations importantes de l'application, notamment les informations de l'utilisateur connecté et son authentification.

### 4.4 Navigation avec Vue Router

Vue Router permet de naviguer entre les différentes pages et de protéger certains accès selon l'authentification et le rôle de l'utilisateur.

## 5. Fonctionnalités développées

### 5.1 Page d'accueil

- Présentation de la boutique YASSHOP.
- Accès aux principales sections.
- Navigation vers le catalogue et les autres pages.

### 5.2 Authentification et inscription

- Création d'un compte utilisateur.
- Connexion avec les identifiants.
- Gestion du token JWT.
- Déconnexion.
- Conservation de la session avec localStorage.

### 5.3 Catalogue des produits

- Affichage des produits.
- Consultation des informations.
- Affichage des images.
- Consultation des détails d'un produit.

### 5.4 Gestion du panier

- Ajout de produits au panier.
- Modification des quantités.
- Suppression d'articles.
- Calcul du sous-total.

### 5.5 Gestion des commandes

- Création d'une commande.
- Saisie des informations de livraison.
- Choix du mode de paiement.
- Affichage de l'historique des commandes.
- Consultation des informations de commande.

### 5.6 Gestion du compte utilisateur

- Affichage des informations du compte.
- Consultation des informations liées aux commandes.

### 5.7 Espace d'administration

L'espace d'administration permet de gérer les principales entités de la boutique :

- Produits.
- Catégories.
- Images des produits.
- Utilisateurs.
- Rôles.

Les opérations CRUD comprennent :

- Create : création.
- Read : consultation.
- Update : modification.
- Delete : suppression.

## 6. Communication avec le backend

Le frontend utilise Axios pour communiquer avec l'API REST développée avec Node.js et Express.js.

Les requêtes passent par les services afin de centraliser les communications avec le serveur.

Le projet utilise notamment les endpoints suivants :

| Endpoint | Fonction |
|---|---|
| `/api/auth` | Authentification |
| `/api/utilisateurs` | Gestion des utilisateurs |
| `/api/roles` | Gestion des rôles |
| `/api/categories` | Gestion des catégories |
| `/api/produits` | Gestion des produits |
| `/api/images-produits` | Gestion des images |
| `/api/paniers` | Gestion des paniers |
| `/api/details-panier` | Détails du panier |
| `/api/commandes` | Gestion des commandes |
| `/api/details-commandes` | Détails des commandes |

Les requêtes protégées utilisent le token JWT transmis dans l'en-tête Authorization.

## 7. Authentification et autorisations

L'authentification repose sur un système JWT.

Lorsqu'un utilisateur se connecte, le frontend récupère le token fourni par le backend et le conserve dans localStorage.

Axios utilise un intercepteur pour ajouter automatiquement le token aux requêtes protégées.

Les autorisations permettent de distinguer les utilisateurs selon leurs rôles.

L'accès à l'administration est réservé aux utilisateurs autorisés.

## 8. Organisation des pages et des composants

Les principales pages développées sont :

| Page | Responsabilité |
|---|---|
| Accueil | Présentation de la boutique |
| Connexion | Authentification |
| Inscription | Création d'un compte |
| Catalogue | Consultation des produits |
| Détails produit | Présentation d'un produit |
| Panier | Gestion des articles |
| Commandes | Création et historique des commandes |
| Mon compte | Informations du compte |
| Administration | Gestion des données |

## 9. Structure du projet

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── router/
│   │   └── index.js
│   ├── services/
│   │   ├── api.js
│   │   ├── produitService.js
│   │   └── boutiqueService.js
│   ├── stores/
│   │   └── auth.js
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── LoginView.vue
│   │   ├── RegisterView.vue
│   │   ├── CatalogueView.vue
│   │   ├── ProduitDetailView.vue
│   │   ├── PanierView.vue
│   │   ├── CommandesView.vue
│   │   ├── MonCompteView.vue
│   │   └── AdminView.vue
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 10. Tests et vérifications

Plusieurs tests fonctionnels ont été réalisés durant le développement.

Les vérifications ont notamment porté sur :

- La connexion et l'inscription.
- La navigation entre les pages.
- L'affichage du catalogue.
- La consultation des détails des produits.
- L'ajout et la modification des articles du panier.
- La création et la consultation des commandes.
- Les opérations CRUD dans l'administration.
- Les validations des formulaires.
- La protection de l'accès à l'administration.
- L'affichage sur différentes tailles d'écran.

La compilation de production a également été vérifiée avec la commande :

```bash
npm run build
```

Résultat : compilation réussie avec Vite.

## 11. Installation et configuration

### Prérequis

- Node.js et npm.
- Backend YASSHOP configuré.
- Base de données MySQL disponible.
- Visual Studio Code ou un autre éditeur.

### Installation

Cloner le dépôt :

```bash
git clone https://github.com/yassbs1/YASSHOP-FRONTEND.git
```

Entrer dans le dossier :

```bash
cd YASSHOP-FRONTEND
```

Installer les dépendances :

```bash
npm install
```

Démarrer le serveur de développement :

```bash
npm run dev
```

Le frontend est accessible à l'adresse :

```text
http://localhost:5173
```

Le backend doit être démarré séparément sur le port configuré, notamment le port 5000 dans l'environnement de développement.

La configuration du proxy Vite permet de rediriger les requêtes API et les fichiers