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


## Nouvelles Fonctionnalités

- [x] Intégrer l'API Web Speech pour la reconnaissance vocale
- [x] Créer un composant VoiceInput pour capturer l'audio
- [x] Ajouter les boutons de contrôle (démarrer/arrêter l'enregistrement)
- [x] Implémenter la transcription audio en ingrédients
- [x] Ajouter les indicateurs visuels de l'état d'enregistrement
- [ ] Tester la reconnaissance vocale sur différents navigateurs


## Reconnaissance d'Ingrédients par Photo

- [x] Créer un composant ImageUpload pour capturer/uploader une photo
- [x] Intégrer la génération d'images pour analyser les ingrédients
- [x] Créer une procédure tRPC pour analyser une image et extraire les ingrédients
- [x] Ajouter la logique de reconnaissance d'ingrédients via IA
- [x] Intégrer le composant ImageUpload dans la page Home
- [x] Ajouter les indicateurs de chargement et les messages de feedback
- [ ] Tester la reconnaissance sur différents types de photos


## Système de Langue Multilingue

- [x] Créer un contexte React pour gérer la langue globale
- [x] Ajouter un sélecteur de langue dans l'interface (FR, AR, EN)
- [x] Persister la langue choisie dans le localStorage
- [x] Créer des fichiers de traduction pour tous les textes de l'interface
- [x] Modifier le hook useVoiceRecognition pour utiliser la langue sélectionnée
- [x] Modifier les prompts LLM pour générer les recettes dans la langue choisie
- [ ] Modifier l'analyse d'image pour utiliser la langue sélectionnée
- [ ] Tester toutes les langues sur tous les workflows


## Configuration Capacitor pour Apps Mobiles

- [x] Installer Capacitor et ses dépendances
- [x] Configurer capacitor.config.ts avec les paramètres de l'app
- [x] Installer les plugins Capacitor nécessaires (Camera, Filesystem, etc.)
- [x] Générer le projet Android avec Gradle
- [x] Générer le projet iOS avec CocoaPods
- [ ] Créer les icônes et splash screens pour Android et iOS
- [x] Configurer les permissions (caméra, microphone, stockage)
- [ ] Tester l'app sur émulateur Android
- [ ] Tester l'app sur simulateur iOS
- [x] Préparer les instructions de build pour Google Play Store
- [x] Préparer les instructions de build pour Apple App Store
- [x] Créer la documentation de déploiement


## Mode Invité (Guest Mode)

- [x] Créer un contexte pour gérer l'état invité/authentifié
- [x] Ajouter un bouton "Continuer en tant qu'invité" sur la page de connexion
- [x] Implémenter la logique pour permettre l'accès sans authentification
- [x] Adapter l'interface pour le mode invité (sans sauvegarde de favoris)
- [x] Ajouter un bouton de connexion dans le mode invité
- [x] Persister les données temporaires en localStorage pour le mode invité
- [x] Permettre la conversion du compte invité en compte authentifié


## Amélioration du Design de l'Écran de Connexion

- [x] Améliorer le design de l'écran de connexion avec les options de fournisseurs OAuth
- [x] Ajouter les icônes Google, Apple et Microsoft
- [x] Intégrer le bouton "Continuer sans identification" parmi les choix
- [x] Maintenir le design élégant et cohérent avec le reste de l'app


## Correction des Traductions

- [x] Ajouter les traductions manquantes pour l'écran de connexion (loginGoogle, loginApple, loginMicrosoft, continueAsGuest, or, privacyNotice)
- [x] Vérifier que toutes les clés de traduction utilisent les vraies traductions au lieu des clés
- [x] Tester l'affichage des textes en français, arabe et anglais


## Bug - Génération de Recettes en Mode Invité

- [x] Corriger la procédure tRPC recipes.generate pour permettre l'accès en mode invité
- [x] Permettre la génération de recettes sans authentification
- [x] Tester la génération de recettes en mode invité


## Filtres et Précisions de Recettes

- [x] Ajouter des tags/filtres pour les précisions (À la poêle, Faible calories, Repas rapide, etc.)
- [x] Créer un composant pour afficher les filtres disponibles
- [x] Intégrer les filtres dans la génération de recettes
- [ ] Ajouter un bouton "Recette Aléatoire" pour générer sans ingrédients
- [x] Adapter les prompts LLM pour respecter les filtres sélectionnés
- [ ] Tester la génération avec différentes combinaisons de filtres


## Suggestions Rapides et Recettes Aléatoires

- [x] Créer un composant QuickSuggestions avec des plats traditionnels par pays
- [x] Implémenter les suggestions rapides (Couscous, Pasta, Sushi, Tacos, etc.)
- [x] Intégrer les suggestions dans la page Home
- [x] Support multilingue pour les suggestions

## Avertissement Halal

- [x] Créer une liste d'ingrédients non-halal (porc, alcool, etc.)
- [x] Ajouter une procédure pour vérifier si une recette est halal
- [x] Afficher un avertissement si la recette contient des ingrédients non-halal
- [x] Intégrer l'avertissement dans l'affichage des recettes
- [x] Tester l'avertissement halal avec différentes recettes
