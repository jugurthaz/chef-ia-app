import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, json, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Recettes favorites sauvegardées par l'utilisateur
 */
export const recipes = mysqlTable("recipes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  ingredients: json("ingredients").$type<string[]>().notNull(), // Array of ingredient strings
  instructions: text("instructions").notNull(), // Full preparation instructions
  prepTime: int("prepTime"), // in minutes
  cookTime: int("cookTime"), // in minutes
  servings: int("servings").default(4),
  imageUrl: varchar("imageUrl", { length: 500 }),
  isFavorite: boolean("isFavorite").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Recipe = typeof recipes.$inferSelect;
export type InsertRecipe = typeof recipes.$inferInsert;

/**
 * Historique des recherches et recettes générées
 */
export const searchHistory = mysqlTable("searchHistory", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  ingredients: json("ingredients").$type<string[]>().notNull(), // Array of input ingredients
  generatedRecipeId: int("generatedRecipeId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SearchHistory = typeof searchHistory.$inferSelect;
export type InsertSearchHistory = typeof searchHistory.$inferInsert;

/**
 * Recettes générées par l'IA avec métadonnées
 */
export const recipeGenerations = mysqlTable("recipeGenerations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  ingredients: json("ingredients").$type<Array<{ name: string; quantity: string; unit: string }>>().notNull(),
  instructions: json("instructions").$type<string[]>().notNull(), // Array of instruction steps
  prepTime: int("prepTime"), // in minutes
  cookTime: int("cookTime"), // in minutes
  servings: int("servings").default(4),
  imageUrl: varchar("imageUrl", { length: 500 }),
  inputIngredients: json("inputIngredients").$type<string[]>().notNull(), // Original user input
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type RecipeGeneration = typeof recipeGenerations.$inferSelect;
export type InsertRecipeGeneration = typeof recipeGenerations.$inferInsert;