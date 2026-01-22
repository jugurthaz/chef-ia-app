import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2, Plus, X, Heart, Clock, Users, LogOut } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Streamdown } from "streamdown";
import { useLocation } from "wouter";
import { VoiceInput } from "@/components/VoiceInput";
import { ImageUpload } from "@/components/ImageUpload";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { useGuest } from "@/contexts/GuestContext";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const { language, t } = useLanguage();
  const { isGuest, setIsGuest, guestRecipes, addGuestRecipe } = useGuest();
  const [, navigate] = useLocation();
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [currentIngredient, setCurrentIngredient] = useState("");
  const [generatedRecipe, setGeneratedRecipe] = useState<any>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const generateRecipeMutation = trpc.recipes.generate.useMutation();
  const addFavoriteMutation = trpc.recipes.addFavorite.useMutation();

  const handleAddIngredient = () => {
    if (currentIngredient.trim()) {
      setIngredients([...ingredients, currentIngredient.trim()]);
      setCurrentIngredient("");
    }
  };

  const handleRemoveIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleVoiceTranscript = (text: string) => {
    const voiceIngredients = text
      .split(/[,;et]+/i)
      .map((ing) => ing.trim())
      .filter((ing) => ing.length > 0);

    setIngredients([...ingredients, ...voiceIngredients]);
  };

  const handleGenerateRecipe = async () => {
    if (ingredients.length === 0) return;
    try {
      const recipe = await generateRecipeMutation.mutateAsync({ ingredients, language });
      setGeneratedRecipe(recipe);
      setIsFavorite(false);
      
      // If guest, save to guest recipes
      if (isGuest) {
        addGuestRecipe(recipe);
      }
    } catch (error) {
      console.error("Failed to generate recipe:", error);
    }
  };

  const handleAddToFavorites = async () => {
    if (!generatedRecipe) return;
    
    if (isGuest) {
      // For guests, just mark as favorite locally
      setIsFavorite(true);
      return;
    }
    
    try {
      await addFavoriteMutation.mutateAsync({
        title: generatedRecipe.title,
        description: generatedRecipe.description,
        ingredients: ingredients,
        instructions: generatedRecipe.instructions.join("\n"),
        prepTime: generatedRecipe.prepTime,
        cookTime: generatedRecipe.cookTime,
        servings: generatedRecipe.servings,
        imageUrl: generatedRecipe.imageUrl,
      });
      setIsFavorite(true);
    } catch (error) {
      console.error("Failed to add to favorites:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin w-8 h-8 text-orange-600" />
      </div>
    );
  }

  // Login screen
  if (!isAuthenticated && !isGuest) {
    return (
      <div className="min-h-screen gradient-warm flex flex-col items-center justify-center px-4">
        <div className="absolute top-4 right-4">
          <LanguageSwitcher />
        </div>
        <div className="text-center max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {t("app.title")}
          </h1>
          <p className="text-xl text-gray-700 mb-12">
            {t("app.description")}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a href={getLoginUrl()}>
              <Button className="btn-elegant-primary text-lg w-full sm:w-auto px-8 py-6">
                {t("auth.login")}
              </Button>
            </a>
            <Button
              onClick={() => setIsGuest(true)}
              variant="outline"
              className="text-lg w-full sm:w-auto px-8 py-6"
            >
              {t("auth.continueAsGuest")}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Main app
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="container py-8 md:py-12">
        {/* Header with Language Switcher and Auth */}
        <div className="flex justify-between items-center mb-4">
          <LanguageSwitcher />
          <div className="flex gap-2">
            {isGuest && (
              <>
                <span className="text-sm text-gray-600 px-3 py-2 bg-orange-100 rounded-lg">
                  {t("auth.guestMode")}
                </span>
                <a href={getLoginUrl()}>
                  <Button className="btn-elegant-primary text-sm">
                    {t("auth.login")}
                  </Button>
                </a>
              </>
            )}
          </div>
        </div>

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            {isGuest ? t("home.welcomeGuest") : `${t("home.welcome")}, ${user?.name}!`}
          </h1>
          <p className="text-lg text-gray-600">
            {t("home.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Ingredient Input */}
          <div className="card-elegant">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {t("ingredients.title")}
            </h2>

            {/* Ingredient Input */}
            <div className="flex gap-2 mb-4">
              <Input
                type="text"
                placeholder={t("ingredients.placeholder")}
                value={currentIngredient}
                onChange={(e) => setCurrentIngredient(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddIngredient()}
                className="input-elegant"
              />
              <Button
                onClick={handleAddIngredient}
                className="btn-elegant-primary"
              >
                <Plus className="w-5 h-5" />
              </Button>
            </div>

            {/* Voice Input */}
            <div className="mb-6">
              <VoiceInput
                onTranscript={handleVoiceTranscript}
                disabled={generateRecipeMutation.isPending}
              />
            </div>

            {/* Image Upload for ingredient recognition */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("ingredients.or")}</h3>
              <ImageUpload
                onIngredientsDetected={(detectedIngredients) => {
                  setIngredients([...ingredients, ...detectedIngredients]);
                }}
                disabled={generateRecipeMutation.isPending}
              />
            </div>

            {/* Ingredients List */}
            <div className="space-y-2 mb-6">
              {ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200"
                >
                  <span className="text-gray-700">{ingredient}</span>
                  <button
                    onClick={() => handleRemoveIngredient(index)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerateRecipe}
              disabled={ingredients.length === 0 || generateRecipeMutation.isPending}
              className="w-full btn-elegant-primary text-lg py-6"
            >
              {generateRecipeMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  {t("ingredients.generating")}
                </>
              ) : (
                t("ingredients.generate")
              )}
            </Button>
          </div>

          {/* Right: Recipe Display */}
          <div>
            {generatedRecipe ? (
              <div className="card-elegant animate-fade-in">
                {/* Recipe Image */}
                {generatedRecipe.imageUrl && (
                  <img
                    src={generatedRecipe.imageUrl}
                    alt={generatedRecipe.title}
                    className="w-full h-64 object-cover rounded-lg mb-6"
                  />
                )}

                {/* Recipe Title */}
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  {generatedRecipe.title}
                </h3>

                {/* Recipe Description */}
                {generatedRecipe.description && (
                  <p className="text-gray-600 mb-4">
                    {generatedRecipe.description}
                  </p>
                )}

                {/* Recipe Info */}
                <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-gray-200">
                  <div className="text-center">
                    <Clock className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                    <p className="text-sm text-gray-600">
                      {generatedRecipe.prepTime} {t("recipe.min")}
                    </p>
                  </div>
                  <div className="text-center">
                    <Users className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                    <p className="text-sm text-gray-600">
                      {generatedRecipe.servings} {t("recipe.servings")}
                    </p>
                  </div>
                  <div className="text-center">
                    <Clock className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                    <p className="text-sm text-gray-600">
                      {generatedRecipe.cookTime} {t("recipe.min")}
                    </p>
                  </div>
                </div>

                {/* Ingredients */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 mb-3">{t("recipe.ingredients")}</h4>
                  <ul className="space-y-2">
                    {generatedRecipe.ingredients.map((ing: any, i: number) => (
                      <li key={i} className="text-gray-700 flex items-start">
                        <span className="text-orange-600 mr-2">•</span>
                        <span>
                          {ing.quantity} {ing.unit} {ing.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 mb-3">{t("recipe.instructions")}</h4>
                  <ol className="space-y-3">
                    {generatedRecipe.instructions.map((instruction: string, i: number) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-bold text-orange-600 flex-shrink-0">
                          {i + 1}.
                        </span>
                        <span className="text-gray-700">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Favorite Button */}
                <Button
                  onClick={handleAddToFavorites}
                  disabled={addFavoriteMutation.isPending}
                  variant={isFavorite ? "default" : "outline"}
                  className="w-full"
                >
                  <Heart
                    className={`w-5 h-5 mr-2 ${isFavorite ? "fill-current" : ""}`}
                  />
                  {isFavorite ? t("recipe.addedFavorite") : t("recipe.addFavorite")}
                </Button>
              </div>
            ) : (
              <div className="card-elegant text-center py-12">
                <p className="text-gray-500 text-lg">
                  {t("recipe.placeholder")}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-12 flex justify-center gap-4">
          {!isGuest && (
            <>
              <Button
                variant="outline"
                onClick={() => navigate("/favorites")}
                className="px-6 py-3"
              >
                {t("nav.favorites")}
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/history")}
                className="px-6 py-3"
              >
                {t("nav.history")}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
