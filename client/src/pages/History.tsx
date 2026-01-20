import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, Clock } from "lucide-react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState } from "react";

export default function History() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [selectedSearch, setSelectedSearch] = useState<any>(null);

  const { data: history, isLoading } = trpc.recipes.getHistory.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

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
            Historique des Recherches
          </h1>
        </div>

        {history && history.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Search History List */}
            <div className="space-y-4">
              {history.map((search) => (
                <div
                  key={search.id}
                  onClick={() => setSelectedSearch(search)}
                  className="card-elegant cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-gray-900 flex-1">
                      Recherche #{search.id}
                    </h3>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {new Date(search.createdAt).toLocaleDateString("fr-FR")}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {search.ingredients.map((ing: string, i: number) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Search Details */}
            <div>
              {selectedSearch ? (
                <div className="card-elegant sticky top-8 animate-fade-in">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Ingrédients utilisés
                  </h2>

                  <div className="space-y-3 mb-6">
                    {selectedSearch.ingredients.map((ing: string, i: number) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <span className="text-orange-600 font-bold">
                          {i + 1}.
                        </span>
                        <span className="text-gray-700">{ing}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-700">
                      <strong>Date:</strong>{" "}
                      {new Date(selectedSearch.createdAt).toLocaleString(
                        "fr-FR"
                      )}
                    </p>
                  </div>

                  <Button
                    onClick={() => {
                      navigate("/");
                    }}
                    className="w-full btn-elegant-primary"
                  >
                    Générer une recette avec ces ingrédients
                  </Button>
                </div>
              ) : (
                <div className="card-elegant text-center py-12">
                  <p className="text-gray-500">
                    Sélectionnez une recherche pour voir les détails
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="card-elegant text-center py-16">
            <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-6">
              Aucune recherche dans l'historique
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
