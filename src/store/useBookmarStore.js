
import { create } from "zustand";
import { setItem, getItem } from "../utils/storage";

const getArticleId = (article) =>
  article?.id ?? article?._id ?? article?.title;

const useBookmarkStore = create((set, get) => ({
  bookmarks: [],

  loadBookmarks: async () => {
    try {
      const stored = await getItem("bookmarks");
      const parsed = stored ? JSON.parse(stored) : [];

      set({
        bookmarks: Array.isArray(parsed) ? parsed : [],
      });
    } catch (error) {
      console.error("Failed to load bookmarks:", error);
    }
  },

  isBookmarked: (articleId) =>
    get().bookmarks.some(
      (article) =>
        String(getArticleId(article)) === String(articleId)
    ),

  addBookmark: async (article) => {
    const articleId = getArticleId(article);
    const current = get().bookmarks;

    if (current.some(
      (saved) =>
        String(getArticleId(saved)) === String(articleId)
    )) return;

    const updated = [...current, article];
    set({ bookmarks: updated });

    try {
      await setItem("bookmarks", JSON.stringify(updated));
    } catch (error) {
      set({ bookmarks: current });
      throw error;
    }
  },

  removeBookmark: async (articleId) => {
    const current = get().bookmarks;

    const updated = current.filter(
      (article) =>
        String(getArticleId(article)) !== String(articleId)
    );

    set({ bookmarks: updated });

    try {
      await setItem("bookmarks", JSON.stringify(updated));
    } catch (error) {
      set({ bookmarks: current });
      throw error;
    }
  },
}));

export default useBookmarkStore;
