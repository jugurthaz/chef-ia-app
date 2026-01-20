import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, recipes, searchHistory, recipeGenerations, Recipe, InsertRecipe, SearchHistory, InsertSearchHistory, RecipeGeneration, InsertRecipeGeneration } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Recipe queries
export async function getUserRecipes(userId: number): Promise<Recipe[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(recipes).where(eq(recipes.userId, userId)).orderBy(desc(recipes.createdAt));
}

export async function addRecipeToFavorites(recipe: InsertRecipe): Promise<Recipe | null> {
  const db = await getDb();
  if (!db) return null;
  await db.insert(recipes).values(recipe);
  const result = await db.select().from(recipes).where(eq(recipes.userId, recipe.userId)).orderBy(desc(recipes.createdAt)).limit(1);
  return result[0] || null;
}

export async function removeRecipeFromFavorites(recipeId: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.delete(recipes).where(eq(recipes.id, recipeId));
}

// Search history queries
export async function getSearchHistory(userId: number, limit: number = 20): Promise<SearchHistory[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(searchHistory).where(eq(searchHistory.userId, userId)).orderBy(desc(searchHistory.createdAt)).limit(limit);
}

export async function addSearchHistory(search: InsertSearchHistory): Promise<SearchHistory | null> {
  const db = await getDb();
  if (!db) return null;
  await db.insert(searchHistory).values(search);
  const result = await db.select().from(searchHistory).where(eq(searchHistory.userId, search.userId)).orderBy(desc(searchHistory.createdAt)).limit(1);
  return result[0] || null;
}

// Recipe generation queries
export async function saveRecipeGeneration(generation: InsertRecipeGeneration): Promise<RecipeGeneration | null> {
  const db = await getDb();
  if (!db) return null;
  await db.insert(recipeGenerations).values(generation);
  const result = await db.select().from(recipeGenerations).where(eq(recipeGenerations.userId, generation.userId)).orderBy(desc(recipeGenerations.createdAt)).limit(1);
  return result[0] || null;
}

export async function getUserRecipeGenerations(userId: number, limit: number = 50): Promise<RecipeGeneration[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(recipeGenerations).where(eq(recipeGenerations.userId, userId)).orderBy(desc(recipeGenerations.createdAt)).limit(limit);
}
