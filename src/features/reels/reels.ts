import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import { Reel } from "@/types/reel";

export interface ReelsState {
    reels: Reel[];
    selectedReel: Reel | null;
    isLoading: boolean;
    isUpdated: boolean;
    error: string | null;
    successMessage: string | null;
};

const initialState: ReelsState = {
    reels: [],
    selectedReel: null,
    isLoading: false,
    isUpdated: false,
    error: null,
    successMessage: null
};

export const fetchReels = createAsyncThunk("reels/fetchReels", async (_, { rejectWithValue }) => {
    try {
        const response = await axios.get("/api/reels");
        return response.data
    } catch (err: any) {
        const axiosError = err as AxiosError<any>;
        return rejectWithValue(
            axiosError.response?.data?.message || "خطا در دریافت ریلزها"
        )
    }
});

export const createReels = createAsyncThunk(
    "reels/createReels",
    async (
        { formData, onProgress }: { formData: FormData; onProgress?: (percent: number) => void },
        { rejectWithValue }
    ) => {
        try {
            const response = await axios.post("/api/reels", formData, {
                withCredentials: true,
                headers: { "Content-Type": "multipart/form-data" },
                onUploadProgress: (progressEvent) => {
                    if (progressEvent.total) {
                        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        onProgress?.(percent);
                    }
                },
            });
            return response.data;
        } catch (err: any) {
            const axiosError = err as AxiosError<any>;
            return rejectWithValue(
                axiosError.response?.data?.message || "خطا در آپلود ریلز"
            );
        }
    }
);

export const editReels = createAsyncThunk("reels/editReels", async (
    { _id, formData, onProgress }: { _id: string, formData: FormData, onProgress: (preact: number) => void }, { rejectWithValue }
) => {
    try {
        const response = await axios.put(`/api/reels/${_id}`, formData, {
            withCredentials: true,
            headers: { "Content-Type": "multipart/form-data" },
            onUploadProgress: (progressEvent) => {
                if (progressEvent.total) {
                    const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    onProgress?.(percent)
                }
            }
        });
        return response.data;
    } catch (err: any) {
        const axiosError = err as AxiosError<any>;
        return rejectWithValue(
            axiosError.response?.data?.message || "خطا در ویرایش ریلز"
        )
    }
});

export const deleteReel = createAsyncThunk("reels/deleteReel", async (_id: string, { rejectWithValue }) => {
    try {
        const response = await axios.delete(`/api/reels/${_id}`, { withCredentials: true });

        return response.data;
    } catch (err: any) {
        const axiosError = err as AxiosError<any>;
        return rejectWithValue(
            axiosError.response?.data?.message || "خطا در حذف ریلز"
        )
    }
});

export const deleteReels = createAsyncThunk("reels/deleteReels", async (ids: string[], { rejectWithValue }) => {
    try {
        const response = await axios.delete("/api/reels", {
            withCredentials: true,
            data: { ids }
        });

        return response.data;
    } catch (err: any) {
        const axiosError = err as AxiosError<any>;
        return rejectWithValue(
            axiosError.response?.data?.message || "خطا در آپلود ریلز"
        )
    }
});

const reelsSlice = createSlice({
    name: "reels",
    initialState,
    reducers: {
        clearReelsError: (state) => {
            state.error = null;
        },
        clearReelsSuccess: (state) => {
            state.successMessage = null;
        },
        clearSelectedReel: (state) => {
            state.selectedReel = null;
        },
        setSelectedReels: (state, action) => {
            state.selectedReel = action.payload
        }
    },
    extraReducers(builder) {
        builder
            .addCase(fetchReels.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchReels.fulfilled, (state, action) => {
                state.isLoading = false;
                state.reels = action.payload.data || []
            })
            .addCase(fetchReels.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string
            })
            .addCase(createReels.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(createReels.fulfilled, (state, action) => {
                state.isLoading = false;
                state.successMessage = action.payload.message || "زیلز با موفقیت آپلود شد";
                if (action.payload.data) state.reels.unshift(action.payload.data);
            })
            .addCase(createReels.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
            .addCase(editReels.pending, (state) => {
                state.isUpdated = true;
                state.error = null;
            })
            .addCase(editReels.fulfilled, (state, action) => {
                state.isUpdated = false;
                state.successMessage = action.payload.message || "ریلز باموفقیت ویرایش شد";

                const updated = action.payload.data;
                if (updated) {
                    const index = state.reels.findIndex((reel) => reel._id === updated._id);
                    if (index !== -1) state.reels[index] = updated;
                    if (state.selectedReel?._id === updated._id) state.selectedReel = updated
                }
            })
            .addCase(editReels.rejected, (state, action) => {
                state.isUpdated = false;
                state.error = action.payload as string;
            })
            .addCase(deleteReel.pending, (state) => {
                state.isUpdated = true;
                state.error = null;
            })
            .addCase(deleteReel.fulfilled, (state, action) => {
                state.isUpdated = false;
                state.successMessage = action.payload.message || "ریلز با موفقیت حذف شد";

                const id = action.meta.arg;
                state.reels = state.reels.filter((reel) => reel._id !== id);
                if (state.selectedReel?._id === id) state.selectedReel = null;
            })
            .addCase(deleteReel.rejected, (state, action) => {
                state.isUpdated = false;
                state.error = action.payload as string;
            })
            .addCase(deleteReels.pending, (state) => {
                state.isUpdated = true;
                state.error = null;
            })
            .addCase(deleteReels.fulfilled, (state, action) => {
                state.isUpdated = false;
                state.successMessage = action.payload.message || "ریلزها با موفقیت حذف شد";

                const deletedIds: string[] = action.payload.data?.deletedIds ?? [];
                state.reels = state.reels.filter((reel) => !deletedIds.includes(reel._id!));

                if (state.selectedReel && deletedIds.includes(state.selectedReel._id!)) {
                    state.selectedReel = null;
                }
            })
            .addCase(deleteReels.rejected, (state, action) => {
                state.isUpdated = false;
                state.error = action.payload as string;
            })
    },
});

export const { clearReelsError, clearReelsSuccess, clearSelectedReel, setSelectedReels } = reelsSlice.actions;
export default reelsSlice.reducer;