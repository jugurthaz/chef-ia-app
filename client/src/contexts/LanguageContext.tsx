import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "fr" | "ar" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Traductions pour tous les textes de l'interface
const translations: Record<Language, Record<string, string>> = {
  fr: {
    "app.title": "ChefIA",
    "app.subtitle": "Votre Assistant Culinaire Intelligent",
    "app.description": "Découvrez des recettes délicieuses basées sur les ingrédients que vous avez à disposition",
    "app.start": "Commencer",
    "home.welcome": "Bienvenue",
    "home.subtitle": "Entrez vos ingrédients et laissez l'IA générer une recette parfaite",
    "ingredients.title": "Mes Ingrédients",
    "ingredients.placeholder": "Ajouter un ingrédient...",
    "ingredients.voice": "Dicter les ingrédients",
    "ingredients.stop": "Arrêter",
    "ingredients.or": "Ou prenez une photo",
    "ingredients.camera": "Appareil photo",
    "ingredients.upload": "Importer une photo",
    "ingredients.generate": "Générer une Recette",
    "ingredients.generating": "Génération...",
    "ingredients.listening": "Écoute en cours...",
    "ingredients.transcription": "Transcription:",
    "ingredients.detected": "Enregistré:",
    "ingredients.error": "Erreur:",
    "ingredients.no_speech": "Aucune parole détectée. Veuillez réessayer.",
    "ingredients.unsupported": "La reconnaissance vocale n'est pas supportée par votre navigateur",
    "image.analyzing": "Analyse de l'image en cours...",
    "image.detected": "ingrédient(s) détecté(s):",
    "image.error": "Impossible d'analyser l'image. Veuillez réessayer.",
    "recipe.title": "Recette",
    "recipe.description": "Description",
    "recipe.ingredients": "Ingrédients",
    "recipe.instructions": "Préparation",
    "recipe.prepTime": "Préparation",
    "recipe.cookTime": "Cuisson",
    "recipe.servings": "portions",
    "recipe.min": "min",
    "recipe.addFavorite": "Ajouter aux favoris",
    "recipe.addedFavorite": "Ajouté aux favoris",
    "recipe.placeholder": "Entrez vos ingrédients et générez une recette",
    "nav.favorites": "Mes Favoris",
    "nav.history": "Historique",
    "language": "Langue",
    "language.fr": "Français",
    "language.ar": "العربية",
    "language.en": "English",
    "auth.loginGoogle": "Continuer avec Google",
    "auth.loginApple": "Continuer avec Apple",
    "auth.loginMicrosoft": "Continuer avec Microsoft",
    "auth.continueAsGuest": "Continuer sans identification",
    "auth.or": "OU",
    "auth.privacyNotice": "Vos données sont protégées et sécurisées",
    "auth.guestMode": "Mode Invité",
    "home.welcomeGuest": "Bienvenue, Invité!",
  },
  ar: {
    "app.title": "شيفيا",
    "app.subtitle": "مساعدك الطهي الذكي",
    "app.description": "اكتشف وصفات لذيذة بناءً على المكونات المتوفرة لديك",
    "app.start": "ابدأ",
    "home.welcome": "أهلا وسهلا",
    "home.subtitle": "أدخل المكونات الخاصة بك واترك الذكاء الاصطناعي يولد وصفة مثالية",
    "ingredients.title": "مكوناتي",
    "ingredients.placeholder": "أضف مكون...",
    "ingredients.voice": "إملاء المكونات",
    "ingredients.stop": "إيقاف",
    "ingredients.or": "أو التقط صورة",
    "ingredients.camera": "الكاميرا",
    "ingredients.upload": "تحميل صورة",
    "ingredients.generate": "توليد وصفة",
    "ingredients.generating": "جاري التوليد...",
    "ingredients.listening": "جاري الاستماع...",
    "ingredients.transcription": "النص المكتوب:",
    "ingredients.detected": "تم التسجيل:",
    "ingredients.error": "خطأ:",
    "ingredients.no_speech": "لم يتم الكشف عن أي كلام. يرجى المحاولة مرة أخرى.",
    "ingredients.unsupported": "التعرف على الكلام غير مدعوم في متصفحك",
    "image.analyzing": "جاري تحليل الصورة...",
    "image.detected": "تم الكشف عن المكونات:",
    "image.error": "لا يمكن تحليل الصورة. يرجى المحاولة مرة أخرى.",
    "recipe.title": "الوصفة",
    "recipe.description": "الوصف",
    "recipe.ingredients": "المكونات",
    "recipe.instructions": "التحضير",
    "recipe.prepTime": "التحضير",
    "recipe.cookTime": "الطهي",
    "recipe.servings": "حصة",
    "recipe.min": "دقيقة",
    "recipe.addFavorite": "إضافة إلى المفضلة",
    "recipe.addedFavorite": "تمت الإضافة إلى المفضلة",
    "recipe.placeholder": "أدخل المكونات وولد وصفة",
    "nav.favorites": "المفضلة",
    "nav.history": "السجل",
    "language": "اللغة",
    "language.fr": "Français",
    "language.ar": "العربية",
    "language.en": "English",
    "auth.loginGoogle": "المتابعة مع جوجل",
    "auth.loginApple": "المتابعة مع أبل",
    "auth.loginMicrosoft": "المتابعة مع مايكروسوفت",
    "auth.continueAsGuest": "المتابعة بدون تسجيل",
    "auth.or": "أو",
    "auth.privacyNotice": "بيانات آمنة ومحمية",
    "auth.guestMode": "وضع الضيف",
    "home.welcomeGuest": "أهلا وسهلا، ضيف!",
  },
  en: {
    "app.title": "ChefIA",
    "app.subtitle": "Your Intelligent Culinary Assistant",
    "app.description": "Discover delicious recipes based on the ingredients you have available",
    "app.start": "Get Started",
    "home.welcome": "Welcome",
    "home.subtitle": "Enter your ingredients and let AI generate the perfect recipe",
    "ingredients.title": "My Ingredients",
    "ingredients.placeholder": "Add an ingredient...",
    "ingredients.voice": "Dictate ingredients",
    "ingredients.stop": "Stop",
    "ingredients.or": "Or take a photo",
    "ingredients.camera": "Camera",
    "ingredients.upload": "Upload photo",
    "ingredients.generate": "Generate Recipe",
    "ingredients.generating": "Generating...",
    "ingredients.listening": "Listening...",
    "ingredients.transcription": "Transcription:",
    "ingredients.detected": "Recorded:",
    "ingredients.error": "Error:",
    "ingredients.no_speech": "No speech detected. Please try again.",
    "ingredients.unsupported": "Speech recognition is not supported by your browser",
    "image.analyzing": "Analyzing image...",
    "image.detected": "ingredient(s) detected:",
    "image.error": "Unable to analyze image. Please try again.",
    "recipe.title": "Recipe",
    "recipe.description": "Description",
    "recipe.ingredients": "Ingredients",
    "recipe.instructions": "Instructions",
    "recipe.prepTime": "Prep Time",
    "recipe.cookTime": "Cook Time",
    "recipe.servings": "servings",
    "recipe.min": "min",
    "recipe.addFavorite": "Add to Favorites",
    "recipe.addedFavorite": "Added to Favorites",
    "recipe.placeholder": "Enter your ingredients and generate a recipe",
    "nav.favorites": "My Favorites",
    "nav.history": "History",
    "language": "Language",
    "language.fr": "Français",
    "language.ar": "العربية",
    "language.en": "English",
    "auth.loginGoogle": "Continue with Google",
    "auth.loginApple": "Continue with Apple",
    "auth.loginMicrosoft": "Continue with Microsoft",
    "auth.continueAsGuest": "Continue without signing in",
    "auth.or": "OR",
    "auth.privacyNotice": "Your data is safe and secure",
    "auth.guestMode": "Guest Mode",
    "home.welcomeGuest": "Welcome, Guest!",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("fr");

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language | null;
    if (savedLanguage && ["fr", "ar", "en"].includes(savedLanguage)) {
      setLanguageState(savedLanguage);
      document.documentElement.lang = savedLanguage;
      document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
