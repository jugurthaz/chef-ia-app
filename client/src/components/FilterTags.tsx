import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Flame, Clock, Utensils, Leaf, Zap, Sparkles } from "lucide-react";

export interface RecipeFilter {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
}

interface FilterTagsProps {
  selectedFilters: string[];
  onFilterChange: (filters: string[]) => void;
}

export function FilterTags({ selectedFilters, onFilterChange }: FilterTagsProps) {
  const { language } = useLanguage();

  const filters: RecipeFilter[] = [
    {
      id: "stovetop",
      label: language === "fr" ? "À la poêle" : language === "ar" ? "على الموقد" : "Stovetop",
      icon: <Utensils className="w-4 h-4" />,
      description: language === "fr" ? "Uniquement à la poêle, pas au four" : language === "ar" ? "على الموقد فقط، بدون فرن" : "Stovetop only, no oven",
    },
    {
      id: "low-calories",
      label: language === "fr" ? "Faible calories" : language === "ar" ? "سعرات منخفضة" : "Low calories",
      icon: <Flame className="w-4 h-4" />,
      description: language === "fr" ? "Moins de 500 calories par portion" : language === "ar" ? "أقل من 500 سعرة حرارية لكل حصة" : "Less than 500 calories per serving",
    },
    {
      id: "quick",
      label: language === "fr" ? "Repas rapide" : language === "ar" ? "وجبة سريعة" : "Quick meal",
      icon: <Clock className="w-4 h-4" />,
      description: language === "fr" ? "Moins de 30 minutes" : language === "ar" ? "أقل من 30 دقيقة" : "Less than 30 minutes",
    },
    {
      id: "vegetarian",
      label: language === "fr" ? "Végétarien" : language === "ar" ? "نباتي" : "Vegetarian",
      icon: <Leaf className="w-4 h-4" />,
      description: language === "fr" ? "Sans viande" : language === "ar" ? "بدون لحم" : "No meat",
    },
    {
      id: "vegan",
      label: language === "fr" ? "Vegan" : language === "ar" ? "نباتي تماما" : "Vegan",
      icon: <Leaf className="w-4 h-4" />,
      description: language === "fr" ? "Sans produits d'origine animale" : language === "ar" ? "بدون منتجات حيوانية" : "No animal products",
    },
    {
      id: "easy",
      label: language === "fr" ? "Facile" : language === "ar" ? "سهل" : "Easy",
      icon: <Zap className="w-4 h-4" />,
      description: language === "fr" ? "Recette simple et accessible" : language === "ar" ? "وصفة بسيطة وسهلة" : "Simple and easy recipe",
    },
  ];

  const toggleFilter = (filterId: string) => {
    if (selectedFilters.includes(filterId)) {
      onFilterChange(selectedFilters.filter(f => f !== filterId));
    } else {
      onFilterChange([...selectedFilters, filterId]);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-gray-700">
        {language === "fr" ? "Précisions (optionnel)" : language === "ar" ? "تحديد دقيق (اختياري)" : "Specifications (optional)"}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => toggleFilter(filter.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all ${
              selectedFilters.includes(filter.id)
                ? "border-orange-600 bg-orange-50 text-orange-600"
                : "border-gray-200 bg-white text-gray-600 hover:border-orange-300"
            }`}
            title={filter.description}
          >
            {filter.icon}
            <span className="text-xs font-medium">{filter.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
