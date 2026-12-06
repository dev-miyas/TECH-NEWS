import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const schema = defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    role: v.union(v.literal("admin"), v.literal("user")),
    imageUrl: v.optional(v.string()),
  }),

  articles: defineTable({
    title: v.string(),
    content: v.string(),
    tagLabel: v.string(),
    imageUrl: v.optional(v.string()),
    postedTime: v.string(),
    readTime: v.string(),
  }),

  categories: defineTable({
    code: v.string(),
    title: v.string(),
    description: v.string(),
    count: v.number(),
  }),
});

export default schema;