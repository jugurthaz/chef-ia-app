# ChefIA - Application Culinaire Intelligente

## Fonctionnalités Requises

### Backend & Base de Données
- [x] Schéma de base de données : table recipes (recettes favorites)
- [x] Schéma de base de données : table searchHistory (historique des recherches)
- [x] Schéma de base de données : table recipeGenerations (recettes générées)
- [x] Procédure tRPC pour générer des recettes via LLM
- [x] Procédure tRPC pour sauvegarder une recette en favoris
- [x] Procédure tRPC pour récupérer les recettes favorites
- [x] Procédure tRPC pour supprimer une recette des favoris
- [x] Procédure tRPC pour récupérer l'historique des recherches
- [x] Procédure tRPC pour générer une image du plat via IA
- [x] Procédure tRPC pour transcrire l'audio en ingrédients (voice-to-text)

### Frontend - Interface Utilisateur
- [x] Page d'accueil avec présentation élégante
- [x] Composant de saisie d'ingrédients avec ajout/suppression dynamique
- [x] Bouton pour activer la reconnaissance vocale (dictée)
- [x] Bouton pour générer une recette basée sur les ingrédients
- [x] Affichage des recettes générées avec détails complets
- [x] Composant pour afficher l'image du plat généré
- [x] Système de favoris (cœur pour ajouter/retirer)
- [x] Page des recettes favorites
- [x] Page de l'historique des recherches
- [x] Navigation entre les pages
- [x] Gestion de l'authentification utilisateur
- [x] Design élégant et responsive avec Tailwind CSS 4

### Intégration IA
- [x] Configuration et utilisation du LLM pour générer des recettes
- [x] Prompt optimisé pour générer des recettes détaillées en JSON structuré
- [x] Génération d'images des plats avec le service d'image IA
- [x] Transcription audio en texte pour les ingrédients

### Styling & UX
- [x] Définir la palette de couleurs élégante
- [x] Typographie cohérente et professionnelle
- [x] Animations et micro-interactions fluides
- [x] États de chargement et erreurs bien gérés
- [x] Design responsive pour mobile et desktop

### Tests & Déploiement
- [ ] Tests unitaires pour les procédures tRPC critiques
- [ ] Tests d'intégration pour les workflows principaux
- [ ] Vérification des performances et optimisations
- [x] Checkpoint et déploiement final

## Notes de Conception

### Architecture de Données
- **Ingrédients** : Stockés comme tableau JSON dans les recherches
- **Recettes** : Générées par LLM en format JSON structuré
- **Images** : URLs générées par le service IA, stockées en référence
- **Historique** : Lié à l'utilisateur pour personnalisation

### Flux Utilisateur Principal
1. Utilisateur saisit/dicte des ingrédients
2. Clique sur "Générer une recette"
3. Backend appelle LLM pour générer la recette
4. Backend génère une image du plat
5. Frontend affiche la recette avec l'image
6. Utilisateur peut ajouter aux favoris ou générer une nouvelle recette

### Style Élégant
- Couleurs : Palette moderne et sophistiquée (teintes chaudes/froides)
- Typographie : Fonts élégantes avec hiérarchie claire
- Espacements : Généreux et équilibré
- Ombres : Subtiles et professionnelles
- Animations : Fluides et non intrusives


## Bugs Détectés

- [x] Erreur de parsing JSON de la réponse LLM - la réponse n'est pas du JSON valide
- [x] Améliorer la gestion des erreurs et ajouter des logs pour déboguer la réponse LLM
