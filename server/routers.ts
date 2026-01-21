import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";
import { generateImage } from "./_core/imageGeneration";
import { getUserRecipes, addRecipeToFavorites, removeRecipeFromFavorites, getSearchHistory, addSearchHistory, saveRecipeGeneration, getUserRecipeGenerations } from "./db";
import { transcribeAudio } from "./_core/voiceTranscription";
import { imageAnalysisRouter } from "./routers/imageAnalysis";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Image analysis for ingredient recognition
  images: imageAnalysisRouter,

  // Recipe generation and management
  recipes: router({
    // Generate a recipe based on ingredients
    generate: protectedProcedure
      .input(z.object({
        ingredients: z.array(z.string()).min(1, "At least one ingredient is required"),
      }))
      .mutation(async ({ input, ctx }) => {
        const { ingredients } = input;
        const userId = ctx.user.id;

        // Save to search history
        await addSearchHistory({
          userId,
          ingredients,
        });

        // Call LLM to generate recipe
        const prompt = `You are a professional chef. Based on the following ingredients: ${ingredients.join(", ")}, generate a delicious and creative recipe.

IMPORTANT: Return ONLY valid JSON, nothing else. No markdown, no code blocks, no extra text.

JSON structure:
{"title": "Recipe Name", "description": "Brief description", "ingredients": [{"name": "ingredient", "quantity": "1", "unit": "cup"}], "instructions": ["Step 1", "Step 2"], "prepTime": 15, "cookTime": 30, "servings": 4}`;

        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are a professional chef assistant that generates recipes. Always respond with valid JSON only, no additional text.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
        });

        let recipeData;
        try {
          const content = (response.choices[0]?.message.content || "") as string;
          console.log("[LLM Response]", content.substring(0, 500));
          
          // Try to extract JSON from the response if it contains extra text
          let jsonStr = content;
          const jsonMatch = content.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            jsonStr = jsonMatch[0];
          }
          
          recipeData = JSON.parse(jsonStr);
        } catch (error) {
          const errorContent = (response.choices[0]?.message.content || "") as string;
          console.error("[LLM Parse Error]", error, "Content:", errorContent.substring(0, 200));
          throw new Error(`Failed to parse recipe from AI response: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }

        // Generate image for the recipe
        let imageUrl = null;
        try {
          const imageResponse = await generateImage({
            prompt: `A beautiful, appetizing photo of ${recipeData.title}, professional food photography, high quality, well-lit, on a nice plate`,
          });
          imageUrl = imageResponse.url;
        } catch (error) {
          console.error("Image generation failed:", error);
          // Continue without image if generation fails
        }

        // Save recipe generation to database
        const savedRecipe = await saveRecipeGeneration({
          userId,
          title: recipeData.title,
          description: recipeData.description,
          ingredients: recipeData.ingredients,
          instructions: recipeData.instructions,
          prepTime: recipeData.prepTime,
          cookTime: recipeData.cookTime,
          servings: recipeData.servings,
          imageUrl,
          inputIngredients: ingredients,
        });

        return {
          ...recipeData,
          imageUrl,
          id: savedRecipe?.id,
        };
      }),

    // Get user's favorite recipes
    getFavorites: protectedProcedure.query(async ({ ctx }) => {
      return getUserRecipes(ctx.user.id);
    }),

    // Add recipe to favorites
    addFavorite: protectedProcedure
      .input(z.object({
        title: z.string(),
        description: z.string().optional(),
        ingredients: z.array(z.string()),
        instructions: z.string(),
        prepTime: z.number().optional(),
        cookTime: z.number().optional(),
        servings: z.number().optional(),
        imageUrl: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return addRecipeToFavorites({
          userId: ctx.user.id,
          ...input,
        });
      }),

    // Remove recipe from favorites
    removeFavorite: protectedProcedure
      .input(z.object({ recipeId: z.number() }))
      .mutation(async ({ input }) => {
        await removeRecipeFromFavorites(input.recipeId);
        return { success: true };
      }),

    // Get search history
    getHistory: protectedProcedure.query(async ({ ctx }) => {
      return getSearchHistory(ctx.user.id, 30);
    }),

    // Get recent recipe generations
    getRecent: protectedProcedure.query(async ({ ctx }) => {
      return getUserRecipeGenerations(ctx.user.id, 20);
    }),

    // Transcribe audio to text (voice input for ingredients)
    transcribeIngredients: protectedProcedure
      .input(z.object({
        audioUrl: z.string().url(),
      }))
      .mutation(async ({ input }) => {
        const result = await transcribeAudio({
          audioUrl: input.audioUrl,
        });

        // Parse the transcribed text to extract ingredients
        // Simple approach: split by common delimiters
        const text = (result as any).text || "";
        const ingredients = text
          .split(/[,;and]+/)
          .map((ing: string) => ing.trim())
          .filter((ing: string) => ing.length > 0);

        return { ingredients, fullText: text };
      }),
  }),
});

export type AppRouter = typeof appRouter;
