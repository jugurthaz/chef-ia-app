# Guide de Déploiement ChefIA - Apps Mobiles

## Configuration Capacitor Complétée ✅

Votre projet ChefIA a été configuré avec Capacitor pour générer des applications natives Android et iOS. Les projets natifs sont maintenant disponibles dans les dossiers `android/` et `ios/`.

## Structure du Projet

```
chef-ia-app/
├── android/          # Projet Android (Gradle)
├── ios/              # Projet iOS (Xcode)
├── capacitor.config.ts
├── dist/public/      # Assets web compilés
└── package.json
```

## Prérequis pour le Build

### Pour Android
- **Android Studio** : Télécharger depuis https://developer.android.com/studio
- **Java Development Kit (JDK)** : Version 11 ou supérieure
- **Android SDK** : API level 24 ou supérieure

### Pour iOS
- **Xcode** : Télécharger depuis l'App Store (macOS uniquement)
- **CocoaPods** : Installer via `sudo gem install cocoapods`
- **iOS Deployment Target** : iOS 13.0 ou supérieure

## Étapes de Build

### 1. Synchroniser les Changements Web

Après chaque modification du code React, synchronisez les assets web :

```bash
pnpm build
npx cap sync
```

### 2. Build Android

#### Développement
```bash
cd android
./gradlew assembleDebug
```

#### Production (Release)
```bash
cd android
./gradlew assembleRelease
```

L'APK généré sera disponible à :
- Debug: `android/app/build/outputs/apk/debug/app-debug.apk`
- Release: `android/app/build/outputs/apk/release/app-release.apk`

### 3. Build iOS

#### Développement
Ouvrir le projet dans Xcode :
```bash
cd ios/App
open App.xcworkspace
```

Puis : `Product > Build` (ou `Cmd + B`)

#### Production (Archive)
1. Ouvrir `ios/App/App.xcworkspace` dans Xcode
2. Sélectionner `Product > Archive`
3. Exporter l'archive pour App Store

## Configuration des Permissions

### Android (`android/app/src/main/AndroidManifest.xml`)

Les permissions suivantes sont déjà configurées :
- `CAMERA` : Pour capturer les photos d'ingrédients
- `RECORD_AUDIO` : Pour la reconnaissance vocale
- `READ_EXTERNAL_STORAGE` : Pour accéder aux photos
- `WRITE_EXTERNAL_STORAGE` : Pour sauvegarder les photos

### iOS (`ios/App/App/Info.plist`)

Les permissions suivantes sont déjà configurées :
- `NSCameraUsageDescription` : Accès à la caméra
- `NSMicrophoneUsageDescription` : Accès au microphone
- `NSPhotoLibraryUsageDescription` : Accès à la galerie photo

## Publication sur les App Stores

### Google Play Store

1. **Créer un compte Google Play Developer** : https://play.google.com/console
2. **Générer une clé de signature** :
   ```bash
   keytool -genkey -v -keystore release.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias chefiakey
   ```
3. **Signer l'APK Release** :
   ```bash
   jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore release.keystore app-release.apk chefiakey
   ```
4. **Créer une fiche app** dans Google Play Console
5. **Uploader l'APK signé** et remplir les informations requises
6. **Soumettre pour révision**

### Apple App Store

1. **Créer un compte Apple Developer** : https://developer.apple.com
2. **Créer un certificat de signature** dans Xcode
3. **Créer un identifiant App ID** dans Apple Developer Portal
4. **Créer un profil de provisioning** pour App Store
5. **Archive l'app** dans Xcode (`Product > Archive`)
6. **Exporter pour App Store** et uploader via Transporter
7. **Remplir les informations de l'app** dans App Store Connect
8. **Soumettre pour révision**

## Icônes et Splash Screens

Pour générer automatiquement les icônes et splash screens pour tous les formats :

```bash
npx @capacitor/assets generate --iconBackgroundColor '#FFF8F0' --splashBackgroundColor '#FFF8F0'
```

Placez vos images source dans `assets/` :
- `icon.png` : 1024x1024 (icône de l'app)
- `splash.png` : 2732x2732 (écran de démarrage)

## Commandes Utiles

```bash
# Synchroniser les changements web avec les apps natives
npx cap sync

# Copier uniquement les assets web
npx cap copy

# Mettre à jour les plugins
npx cap update

# Ouvrir Android Studio
npx cap open android

# Ouvrir Xcode
npx cap open ios

# Lister les plugins installés
npx cap plugin list
```

## Dépannage

### L'app ne se charge pas
- Vérifier que `dist/public/index.html` existe
- Exécuter `pnpm build && npx cap sync`
- Vérifier la console du navigateur pour les erreurs

### La caméra ne fonctionne pas
- Vérifier les permissions dans `AndroidManifest.xml` et `Info.plist`
- Accorder les permissions à l'app lors du premier lancement
- Tester sur un vrai appareil (l'émulateur peut avoir des limitations)

### Erreurs de build Gradle
- Mettre à jour Android Studio
- Exécuter `./gradlew clean` dans le dossier `android/`
- Supprimer le cache : `rm -rf ~/.gradle/caches`

## Support Capacitor

Documentation officielle : https://capacitorjs.com/docs

Pour plus d'aide, consultez la documentation Capacitor ou les forums de la communauté.

---

**ChefIA - Votre Assistant Culinaire Intelligent** 🍳
