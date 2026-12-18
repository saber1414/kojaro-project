import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import userReducer from "./users/users";
import articlesReducer from "./articles/articles";
import bannersReducer from "./banners/banners";
import commentsReducer from "./comments/comments";
import followsReducer from "./follows/follows";
import bookmarksReducer from "./bookmarks/bookmarks";
import articleReactionReducer from "./articleReaction/articleReaction";
import relatedArticlesReducer from "./relatedArticles/relatedArticles";
import notificationReducer from "./notifications/notifications";
import articleCategoriesReducer from "./articleCategories/articleCategories";
import menuReducer from "./menus/menus";
import ticketReducer from "./tickets/tickets";
import advertisementReducer from "./advertisement/advertisement";
import showcasesReducer from "@/features/showcases/showcases";
import reelsReducer from "@/features/reels/reels";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        users: userReducer,
        articles: articlesReducer,
        banners: bannersReducer,
        comments: commentsReducer,
        follows: followsReducer,
        bookmarks: bookmarksReducer,
        articleReaction: articleReactionReducer,
        relatedArticles: relatedArticlesReducer,
        notifications: notificationReducer,
        articleCategories: articleCategoriesReducer,
        menus: menuReducer,
        tickets: ticketReducer,
        advertisement: advertisementReducer,
        showcases: showcasesReducer,
        reels: reelsReducer,
    },
    devTools: process.env.NODE_ENV !== "production"
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;