import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { invokeLLM } from "../_core/llm";

export const imageAnalysisRouter = router({
  analyzeImage: protectedProcedure
    .input(z.object({
      imageUrl: z.string().url(),
    }))
    .mutation(async ({ input }) => {
      const prompt = `You are a food recognition expert. Analyze this image and identify all visible food ingredients or items.

Return ONLY a valid JSON object with this structure:
{"ingredients": ["ingredient1", "ingredient2"], "description": "Brief description"}

IMPORTANT: Return ONLY valid JSON, nothing else.`;

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: "You are a food recognition expert. Analyze images and extract ingredients. Always respond with valid JSON only.",
          },
          {
            role: "user",
            content: [
              {
                type: "image_url",
                image_url: {
                  url: input.imageUrl,
                  detail: "high",
                },
              },
              {
                type: "text",
                text: prompt,
              },
            ],
          },
        ],
      });

      let analysisData;
      try {
        const content = (response.choices[0]?.message.content || "") as string;
        console.log("[Image Analysis Response]", content.substring(0, 500));

        let jsonStr = content;
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          jsonStr = jsonMatch[0];
        }

        analysisData = JSON.parse(jsonStr);
      } catch (error) {
        const errorContent = (response.choices[0]?.message.content || "") as string;
        console.error("[Image Analysis Error]", error, "Content:", errorContent.substring(0, 200));
        throw new Error(`Failed to analyze image: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }

      const ingredients = (analysisData.ingredients || [])
        .filter((ing: string) => ing && ing.length > 0)
        .map((ing: string) => ing.trim());

      return {
        ingredients,
        description: analysisData.description || "",
      };
    }),
});
