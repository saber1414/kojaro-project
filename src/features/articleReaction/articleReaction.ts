import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import { ArticleReactionData, ArticleReactionType } from "@/types/Reaction";

interface ArticleReactionsState {
    byArticleId: Record<string, ArticleReactionData>;
    loadingByArticleId: Record<string, boolean>;
    loadingReaction: boolean;
    error: string | null;
    successMessage: string | null;
};

const initialState: ArticleReactionsState = {
    byArticleId: {},
    loadingByArticleId: {},
    loadingReaction: false,
    error: null,
    successMessage: null,
};

export const fetchArticleReaction = createAsyncThunk<
    { _id: string; data: ArticleReactionData },
    string,
    { rejectValue: string }
>(
    "articleReactions/fetchArticleReaction",
    async (_id, { rejectWithValue }) => {
        try {
            const response = await axios.get(`/api/articles/${_id}/reaction`, { withCredentials: true });

            return { _id, data: response.data.data };

        } catch (err) {
            const error = err as AxiosError<{ message: string }>;

            return rejectWithValue(
                error.response?.data?.message || "خطا در دریافت واکنش مقاله"
            );
        }
    }
);

export const reactionToArticle = createAsyncThunk<
    { _id: string; message: string; data: ArticleReactionData },
    { _id: string; type: ArticleReactionType },
    { rejectValue: string }
>(
    "articleReactions/reactionToArticle",
    async ({ _id, type }, { rejectWithValue }) => {
        try {
            const response = await axios.post(`/api/articles/${_id}/reaction`, { type }, { withCredentials: true });

            return {
                _id,
                message: response.data.message,
                data: response.data.data
            };

        } catch (err) {
            const error = err as AxiosError<{ message: string }>;

            return rejectWithValue(
                error.response?.data?.message || "خطا در ثبت واکنش مقاله"
            );
        }
    }
);


const articleReactionsSlice = createSlice({
    name: "articleReaction",
    initialState,

    reducers: {
        clearArticleReactionError: (state) => {
            state.error = null;
        },

        clearArticleReactionSuccess: (state) => {
            state.successMessage = null;
        },

        setArticleReactionFromArticle: (
            state,
            action: PayloadAction<{
                _id: string;
                userReaction: ArticleReactionType | null;
                likeCount: number;
                dislikeCount: number;
            }>
        ) => {
            const {
                _id,
                userReaction,
                likeCount,
                dislikeCount
            } = action.payload;

            state.byArticleId[_id] = {
                userReaction,
                likeCount,
                dislikeCount
            };
        },

        clearArticleReaction: (
            state,
            action: PayloadAction<string>
        ) => {
            delete state.byArticleId[action.payload];
            delete state.loadingByArticleId[action.payload];
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchArticleReaction.pending, (state, action) => {
                state.loadingByArticleId[action.meta.arg] = true;
                state.loadingReaction = true;
                state.error = null;
            })
            .addCase(fetchArticleReaction.fulfilled, (state, action) => {
                const { _id, data } = action.payload;

                state.loadingByArticleId[_id] = false;
                state.loadingReaction = false;
                state.byArticleId[_id] = {
                    userReaction: data.userReaction ?? null,
                    likeCount: data.likeCount ?? 0,
                    dislikeCount: data.dislikeCount ?? 0
                };
            })
            .addCase(fetchArticleReaction.rejected, (state, action) => {
                state.loadingByArticleId[action.meta.arg] = false;
                state.loadingReaction = false;
                state.error = action.payload || "خطا در دریافت اطلاعات";
            })
            .addCase(reactionToArticle.pending, (state, action) => {
                state.loadingByArticleId[action.meta.arg._id] = true;
                state.loadingReaction = true;
                state.error = null;
            })
            .addCase(reactionToArticle.fulfilled, (state, action) => {
                const { _id, data, message } = action.payload;

                state.loadingByArticleId[_id] = false;
                state.loadingReaction = false
                state.successMessage = message;

                state.byArticleId[_id] = {
                    userReaction: data.userReaction ?? null,
                    likeCount: data.likeCount ?? 0,
                    dislikeCount: data.dislikeCount ?? 0
                };
            })
            .addCase(reactionToArticle.rejected, (state, action) => {
                state.loadingByArticleId[action.meta.arg._id] = false;
                state.loadingReaction = false;
                state.error = action.payload || "خطا در ثبت واکنش";
            });
    }
});

export const { clearArticleReaction, clearArticleReactionError, clearArticleReactionSuccess, setArticleReactionFromArticle } = articleReactionsSlice.actions;
export default articleReactionsSlice.reducer;