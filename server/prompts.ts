export type Language = "fr" | "ar" | "en";

export function getRecipePrompt(ingredients: string[], language: Language): { system: string; user: string } {
  const prompts: Record<Language, { system: string; user: string }> = {
    fr: {
      system: "Tu es un chef professionnel qui génère des recettes. Réponds toujours avec du JSON valide uniquement, sans texte supplémentaire. Réponds UNIQUEMENT en français.",
      user: `Tu es un chef professionnel. Basé sur les ingrédients suivants: ${ingredients.join(", ")}, génère une recette délicieuse et créative.

IMPORTANT: Retourne UNIQUEMENT du JSON valide, rien d'autre. Pas de markdown, pas de blocs de code, pas de texte supplémentaire. Réponds en français.

Structure JSON:
{"title": "Nom de la recette", "description": "Brève description", "ingredients": [{"name": "ingrédient", "quantity": "1", "unit": "tasse"}], "instructions": ["Étape 1", "Étape 2"], "prepTime": 15, "cookTime": 30, "servings": 4}`,
    },
    ar: {
      system: "أنت طاهي محترف يولد الوصفات. رد دائماً بـ JSON صحيح فقط، بدون نص إضافي. رد باللغة العربية فقط.",
      user: `أنت طاهي محترف. بناءً على المكونات التالية: ${ingredients.join(", ")}، قم بإنشاء وصفة لذيذة وإبداعية.

مهم: أرجع JSON صحيح فقط، لا شيء آخر. لا markdown، لا كود، لا نص إضافي. أجب باللغة العربية.

هيكل JSON:
{"title": "اسم الوصفة", "description": "وصف موجز", "ingredients": [{"name": "مكون", "quantity": "1", "unit": "كوب"}], "instructions": ["خطوة 1", "خطوة 2"], "prepTime": 15, "cookTime": 30, "servings": 4}`,
    },
    en: {
      system: "You are a professional chef who generates recipes. Always respond with valid JSON only, no additional text. Respond ONLY in English.",
      user: `You are a professional chef. Based on the following ingredients: ${ingredients.join(", ")}, generate a delicious and creative recipe.

IMPORTANT: Return ONLY valid JSON, nothing else. No markdown, no code blocks, no extra text. Respond in English.

JSON structure:
{"title": "Recipe Name", "description": "Brief description", "ingredients": [{"name": "ingredient", "quantity": "1", "unit": "cup"}], "instructions": ["Step 1", "Step 2"], "prepTime": 15, "cookTime": 30, "servings": 4}`,
    },
  };

  return prompts[language];
}

export function getImageAnalysisPrompt(language: Language): { system: string; user: string } {
  const prompts: Record<Language, { system: string; user: string }> = {
    fr: {
      system: "Tu es un expert en reconnaissance alimentaire. Analyse les images et extrais les ingrédients. Réponds toujours avec du JSON valide uniquement. Réponds UNIQUEMENT en français.",
      user: `Tu es un expert en reconnaissance alimentaire. Analyse cette image et identifie tous les ingrédients alimentaires ou articles visibles.

Retourne UNIQUEMENT un objet JSON valide avec cette structure:
{"ingredients": ["ingrédient1", "ingrédient2"], "description": "Brève description"}

IMPORTANT: Retourne UNIQUEMENT du JSON valide, rien d'autre.`,
    },
    ar: {
      system: "أنت خبير في التعرف على الطعام. حلل الصور واستخرج المكونات. رد دائماً بـ JSON صحيح فقط. رد باللغة العربية فقط.",
      user: `أنت خبير في التعرف على الطعام. حلل هذه الصورة وحدد جميع المكونات الغذائية أو العناصر المرئية.

أرجع كائن JSON صحيح فقط بهذا الهيكل:
{"ingredients": ["مكون1", "مكون2"], "description": "وصف موجز"}

مهم: أرجع JSON صحيح فقط، لا شيء آخر.`,
    },
    en: {
      system: "You are a food recognition expert. Analyze images and extract ingredients. Always respond with valid JSON only. Respond ONLY in English.",
      user: `You are a food recognition expert. Analyze this image and identify all visible food ingredients or items.

Return ONLY a valid JSON object with this structure:
{"ingredients": ["ingredient1", "ingredient2"], "description": "Brief description"}

IMPORTANT: Return ONLY valid JSON, nothing else.`,
    },
  };

  return prompts[language];
}
