import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import { Pagination } from "@/types/pagination";
import { FeedArticle, FollowTargetType } from "@/types/follow";

export interface FollowState {
    feedArticles: FeedArticle[];
    feedPagination: Pagination | null;
    isFollowingMap: Record<string, boolean>;
    pendingMap: Record<string, boolean>;
    countsMap: Record<string, number>;
    isLoading: boolean;
    error: string | null;
    successMessage: string | null;
}

const initialState: FollowState = {
    feedArticles: [],
    feedPagination: null,
    pendingMap: {},
    isFollowingMap: {},
    countsMap: {},
    isLoading: false,
    error: null,
    successMessage: null,
};

export const makeKey = (targetType: FollowTargetType, targetId: string) =>
    `${targetType}:${targetId}`;

export const followTarget = createAsyncThunk(
    "follows/followTarget",
    async (
        { targetType, targetId }: { targetType: FollowTargetType; targetId: string },
        { rejectWithValue }
    ) => {
        try {
            const response = await axios.post(
                "/api/follows",
                { targetType, targetId },
                { withCredentials: true }
            );
            return { ...response.data, targetType, targetId };
        } catch (err: any) {
            const axiosError = err as AxiosError<any>;
            return rejectWithValue(
                axiosError.response?.data?.message ?? "خطا در دنبال کردن"
            );
        }
    }
);

export const unfollowTarget = createAsyncThunk(
    "follows/unfollowTarget",
    async (
        { targetType, targetId }: { targetType: FollowTargetType; targetId: string },
        { rejectWithValue }
    ) => {
        try {
            const response = await axios.delete("/api/follows", {
                data: { targetType, targetId },
                withCredentials: true,
            });
            return { ...response.data, targetType, targetId };
        } catch (err: any) {
            const axiosError = err as AxiosError<any>;
            return rejectWithValue(
                axiosError.response?.data?.message ?? "خطا در لغو دنبال کردن"
            );
        }
    }
);

export const checkFollow = createAsyncThunk(
    "follows/checkFollow",
    async (
        { targetType, targetId }: { targetType: FollowTargetType; targetId: string },
        { rejectWithValue }
    ) => {
        try {
            const response = await axios.get(
                `/api/follows/check?targetType=${targetType}&targetId=${targetId}`,
                { withCredentials: true }
            );
            return {
                targetType,
                targetId,
                isFollowing:
                    response.data?.data?.isFollow ??
                    response.data?.data?.isFollowing ??
                    false,
            };
        } catch (err: any) {
            const axiosError = err as AxiosError<any>;
            return rejectWithValue(
                axiosError.response?.data?.message ?? "خطا در بررسی دنبال کردن"
            );
        }
    }
);

export const fetchFollowCount = createAsyncThunk(
    "follows/fetchFollowCount",
    async (
        { targetType, targetId }: { targetType: FollowTargetType; targetId: string },
        { rejectWithValue }
    ) => {
        try {
            const response = await axios.get(
                `/api/follows/count?targetType=${targetType}&targetId=${targetId}`,
                { withCredentials: true }
            );
            return {
                targetType,
                targetId,
                count: response.data?.data?.count ?? 0,
            };
        } catch (err: any) {
            const axiosError = err as AxiosError<any>;
            return rejectWithValue(
                axiosError.response?.data?.message ?? "خطا در دریافت تعداد دنبال‌کنندگان"
            );
        }
    }
);

export const fetchFollowFeed = createAsyncThunk<
    { data: { articles: FeedArticle[]; pagination: Pagination } },
    { page?: number; limit?: number },
    { rejectValue: string }
>(
    "follows/fetchFollowFeed",
    async (params = {}, { rejectWithValue }) => {
        try {
            const q = new URLSearchParams();
            if (params.page) q.append("page", String(params.page));
            if (params.limit) q.append("limit", String(params.limit));

            const response = await axios.get(`/api/follows/feed?${q}`, {
                withCredentials: true,
            });
            return response.data;
        } catch (err) {
            const e = err as AxiosError<{ message?: string }>;
            return rejectWithValue(e.response?.data?.message ?? "خطای شبکه");
        }
    }
);

const followsSlice = createSlice({
    name: "follows",
    initialState,
    reducers: {
        clearFollowsError: (state) => {
            state.error = null;
        },
        clearSuccessMessage: (state) => {
            state.successMessage = null;
        },
        setIsFollowing: (
            state,
            action: PayloadAction<{
                targetType: FollowTargetType;
                targetId: string;
                isFollowing: boolean;
            }>
        ) => {
            const { targetType, targetId, isFollowing } = action.payload;
            state.isFollowingMap[makeKey(targetType, targetId)] = isFollowing;
        },
    },
    extraReducers(builder) {
        builder
            .addCase(followTarget.pending, (state, action) => {
                const { targetType, targetId } = action.meta.arg;
                const key = makeKey(targetType, targetId);

                state.pendingMap[key] = true;
                state.error = null;
                state.successMessage = null;

                state.isFollowingMap[key] = true;
                state.countsMap[key] = (state.countsMap[key] ?? 0) + 1;
            })
            .addCase(followTarget.fulfilled, (state, action) => {
                const { targetType, targetId } = action.meta.arg;
                const key = makeKey(targetType, targetId);

                state.pendingMap[key] = false;
                state.successMessage = action.payload.message ?? "دنبال شد";
                state.isFollowingMap[key] = true;
            })
            .addCase(followTarget.rejected, (state, action) => {
                const { targetType, targetId } = action.meta.arg;
                const key = makeKey(targetType, targetId);

                state.pendingMap[key] = false;
                state.error =
                    (action.payload as string) ??
                    action.error.message ??
                    "خطای ناشناخته";

                state.isFollowingMap[key] = false;
                state.countsMap[key] = Math.max(0, (state.countsMap[key] ?? 1) - 1);
            })
            .addCase(unfollowTarget.pending, (state, action) => {
                const { targetType, targetId } = action.meta.arg;
                const key = makeKey(targetType, targetId);

                state.pendingMap[key] = true;
                state.error = null;
                state.successMessage = null;

                state.isFollowingMap[key] = false;
                state.countsMap[key] = Math.max(0, (state.countsMap[key] ?? 1) - 1);
            })
            .addCase(unfollowTarget.fulfilled, (state, action) => {
                const { targetType, targetId } = action.meta.arg;
                const key = makeKey(targetType, targetId);

                state.pendingMap[key] = false;
                state.successMessage = action.payload.message ?? "لغو دنبال کردن شد";
                state.isFollowingMap[key] = false;

                state.feedArticles = [];
                state.feedPagination = null;
            })
            .addCase(unfollowTarget.rejected, (state, action) => {
                const { targetType, targetId } = action.meta.arg;
                const key = makeKey(targetType, targetId);

                state.pendingMap[key] = false;
                state.error =
                    (action.payload as string) ??
                    action.error.message ??
                    "خطای ناشناخته";

                state.isFollowingMap[key] = true;
                state.countsMap[key] = (state.countsMap[key] ?? 0) + 1;
            })
            .addCase(checkFollow.pending, (state) => {
                state.error = null;
            })
            .addCase(checkFollow.fulfilled, (state, action) => {
                const { targetType, targetId, isFollowing } = action.payload;
                const key = makeKey(targetType, targetId);

                if (state.pendingMap[key]) return;

                state.isFollowingMap[key] = isFollowing;
            })
            .addCase(checkFollow.rejected, (state, action) => {
                state.error =
                    (action.payload as string) ??
                    action.error.message ??
                    "خطای ناشناخته";
            })
            .addCase(fetchFollowCount.pending, (state) => {
                state.error = null;
            })
            .addCase(fetchFollowCount.fulfilled, (state, action) => {
                const { targetType, targetId, count } = action.payload;
                const key = makeKey(targetType, targetId);

                if (state.pendingMap[key]) return;

                state.countsMap[key] = count;
            })
            .addCase(fetchFollowCount.rejected, (state, action) => {
                state.error =
                    (action.payload as string) ??
                    action.error.message ??
                    "خطای ناشناخته";
            })
            .addCase(fetchFollowFeed.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchFollowFeed.fulfilled, (state, action) => {
                state.isLoading = false;
                state.feedArticles = action.payload?.data?.articles ?? [];
                state.feedPagination = action.payload?.data?.pagination ?? null;
            })
            .addCase(fetchFollowFeed.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearFollowsError, clearSuccessMessage, setIsFollowing } =
    followsSlice.actions;

export default followsSlice.reducer;