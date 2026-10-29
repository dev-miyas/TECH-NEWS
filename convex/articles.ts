import { mutation, query } from "./_generated/server"
import { v } from "convex/values"

export const getAllArticles = query({
    handler: async (ctx) => {
        const allArticles = await ctx.db.query("articles").collect();
        return allArticles
    }
})

export const createArticle = mutation({
    handler: async (ctx) => {
        const createPost = await ctx.db.insert("articles", {
            content: "TEST",
            title: "Google Gemini has officially anounced the in the end of this year we will reach AGI",
            timePosted: "1 hour ago",

            catagoryName: "Technology",
            imageUrl:
                "https://images.unsplash.com/photo-1518770660439-4636190af475",
        })
    }
})