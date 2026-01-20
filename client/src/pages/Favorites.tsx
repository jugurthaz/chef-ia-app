import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Heart, ArrowLeft, Clock, Users } from "lucide-react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState } from "react";

export default function Favorites() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);

  const { data: favorites, isLoading } = trpc.recipes.getFavorites.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );
  const removeFavoriteMutation = trpc.recipes.removeFavorite.useMutation();

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin w-8 h-8 text-orange-600" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Veuillez vous connecter</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="container py-8 md:py-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="px-4"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Mes Recettes Favorites
          </h1>
        </div>

        {favorites && favorites.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Recipes List */}
            <div className="space-y-4">
              {favorites.map((recipe) => (
                <div
                  key={recipe.id}
                  onClick={() => setSelectedRecipe(recipe)}
                  className="card-elegant cursor-pointer"
                >
                  {recipe.imageUrl && (
                    <img
                      src={recipe.imageUrl}
                      alt={recipe.title}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                  )}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {recipe.title}
                  </h3>
                  {recipe.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {recipe.description}
                    </p>
                  )}
                  <div className="flex gap-4 text-sm text-gray-600">
                    {recipe.prepTime && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {recipe.prepTime} min
                      </span>
                    )}
                    {recipe.servings && (
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {recipe.servings} portions
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Recipe Details */}
            <div>
              {selectedRecipe ? (
                <div className="card-elegant sticky top-8 animate-fade-in">
                  {selectedRecipe.imageUrl && (
                    <img
                      src={selectedRecipe.imageUrl}
                      alt={selectedRecipe.title}
                      className="w-full h-64 object-cover rounded-lg mb-6"
                    />
                  )}

                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {selectedRecipe.title}
                  </h2>

                  {selectedRecipe.description && (
                    <p className="text-gray-600 mb-4">
                      {selectedRecipe.description}
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-y border-gray-200">
                    {selectedRecipe.prepTime && (
                      <div>
                        <p className="text-sm text-gray-600">Préparation</p>
                        <p className="font-bold text-gray-900">
                          {selectedRecipe.prepTime} min
                        </p>
                      </div>
                    )}
                    {selectedRecipe.cookTime && (
                      <div>
                        <p className="text-sm text-gray-600">Cuisson</p>
                        <p className="font-bold text-gray-900">
                          {selectedRecipe.cookTime} min
                        </p>
                      </div>
                    )}
                    {selectedRecipe.servings && (
                      <div>
                        <p className="text-sm text-gray-600">Portions</p>
                        <p className="font-bold text-gray-900">
                          {selectedRecipe.servings}
                        </p>
                      </div>
                    )}
                  </div>

                  {selectedRecipe.ingredients && (
                    <div className="mb-6">
                      <h3 className="font-bold text-gray-900 mb-3">
                        Ingrédients
                      </h3>
                      <ul className="space-y-2">
                        {selectedRecipe.ingredients.map((ing: string, i: number) => (
                          <li key={i} className="text-gray-700 flex items-start">
                            <span className="text-orange-600 mr-2">•</span>
                            <span>{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedRecipe.instructions && (
                    <div className="mb-6">
                      <h3 className="font-bold text-gray-900 mb-3">
                        Préparation
                      </h3>
                      <p className="text-gray-700 whitespace-pre-wrap">
                        {selectedRecipe.instructions}
                      </p>
                    </div>
                  )}

                  <Button
                    onClick={async () => {
                      await removeFavoriteMutation.mutateAsync({
                        recipeId: selectedRecipe.id,
                      });
                      setSelectedRecipe(null);
                    }}
                    disabled={removeFavoriteMutation.isPending}
                    variant="destructive"
                    className="w-full"
                  >
                    <Heart className="w-5 h-5 mr-2 fill-current" />
                    Retirer des favoris
                  </Button>
                </div>
              ) : (
                <div className="card-elegant text-center py-12">
                  <p className="text-gray-500">
                    Sélectionnez une recette pour voir les détails
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="card-elegant text-center py-16">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-6">
              Aucune recette favorite pour le moment
            </p>
            <Button
              onClick={() => navigate("/")}
              className="btn-elegant-primary"
            >
              Générer une recette
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
