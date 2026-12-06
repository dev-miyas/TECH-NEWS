import { query, mutation } from "./_generated/server";
import { CATEGORIES } from "./cat";

export const getAllCategories = query({
  handler: async (ctx) => {
    const getCategories = await ctx.db.query("categories").collect();
    return getCategories;
  },
});

export const createCategory = mutation({
  handler: async (ctx) => {
    for (let i = 0; i < CATEGORIES.length; i++) {
      await ctx.db.insert("categories", CATEGORIES[i]);
    }
  },
});