import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import { ShowCases } from "@/types/showcases";
import { Pagination } from "@/types/pagination";

interface ShowCasesState {
  showcases: ShowCases[];
  selectedShowcase: ShowCases | null;
  pagination: Pagination | null;
  isLoading: boolean;
  isUpdating: boolean;
  error: string | null;
  successMessage: string | null;
}

const initialState: ShowCasesState = {
  showcases: [],
  selectedShowcase: null,
  pagination: null,
  isLoading: false,
  isUpdating: false,
  error: null,
  successMessage: null,
};

export const fetchShowcases = createAsyncThunk(
  "showcases/fetchShowcases",
  async (
    params: {
      active?: boolean;
      featured?: boolean;
      articles?: boolean;
    } = {},
    { rejectWithValue }
  ) => {
    try {
      const query = new URLSearchParams();
      if (params.active === false) query.append("active", "false");
      if (params.featured === true) query.append("featured", "true");
      if (params.articles === false) query.append("articles", "false");

      const response = await axios.get(
        `/api/showcases?${query.toString()}`,
        { withCredentials: true }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در دریافت ویترین‌ها"
      );
    }
  }
);

export const fetchShowcase = createAsyncThunk(
  "showcases/fetchShowcase",
  async (
    { param, limit }: { param: string; limit?: number },
    { rejectWithValue }
  ) => {
    try {
      const query = new URLSearchParams();
      if (limit) query.append("limit", String(limit));

      const response = await axios.get(
        `/api/showcases/${param}?${query.toString()}`,
        { withCredentials: true }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در دریافت ویترین"
      );
    }
  }
);

export const createShowcase = createAsyncThunk(
  "showcases/createShowcase",
  async (formData: FormData, { rejectWithValue }) => {
    try {
      const response = await axios.post("/api/showcases", formData, {
        withCredentials: true,
      });
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در ایجاد ویترین"
      );
    }
  }
);

export const updateShowcase = createAsyncThunk(
  "showcases/updateShowcase",
  async (
    { _id, formData }: { _id: string; formData: FormData },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.put(`/api/showcases/${_id}`, formData, {
        withCredentials: true,
      });
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در ویرایش ویترین"
      );
    }
  }
);

export const deleteShowcase = createAsyncThunk(
  "showcases/deleteShowcase",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`/api/showcases/${id}`, {
        withCredentials: true,
      });
      return { ...response.data, id };
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در حذف ویترین"
      );
    }
  }
);

export const addArticleToShowcase = createAsyncThunk(
  "showcases/addArticleToShowcase",
  async (
    {
      showcaseId,
      articleId,
      subsectionId,
      order,
    }: {
      showcaseId: string;
      articleId: string;
      subsectionId?: string;
      order?: number;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.post(
        `/api/showcases/${showcaseId}/articles`,
        { articleId, subsectionId, order },
        { withCredentials: true }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در افزودن مقاله"
      );
    }
  }
);

export const removeArticleFromShowcase = createAsyncThunk(
  "showcases/removeArticleFromShowcase",
  async (
    {
      showcaseId,
      articleId,
      subsectionId,
    }: {
      showcaseId: string;
      articleId: string;
      subsectionId?: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.delete(
        `/api/showcases/${showcaseId}/articles`,
        {
          data: { articleId, subsectionId },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در حذف مقاله"
      );
    }
  }
);

export const reorderShowcaseArticles = createAsyncThunk(
  "showcases/reorderShowcaseArticles",
  async (
    {
      showcaseId,
      orderedIds,
      subsectionId,
    }: {
      showcaseId: string;
      orderedIds: string[];
      subsectionId?: string;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.put(
        `/api/showcases/${showcaseId}/articles`,
        { orderedIds, subsectionId },
        { withCredentials: true }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در مرتب‌سازی مقالات"
      );
    }
  }
);

export const addSubsection = createAsyncThunk(
  "showcases/addSubsection",
  async (
    {
      showcaseId,
      data,
    }: {
      showcaseId: string;
      data: {
        title: string;
        slug: string;
        mode?: "manual" | "auto";
        sortBy?: "newest" | "oldest" | "views" | "likes" | "comments" | null;
        limit?: number;
        order?: number;
        isActive?: boolean;
      };
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.post(
        `/api/showcases/${showcaseId}/subsections`,
        data,
        { withCredentials: true }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در افزودن زیربخش"
      );
    }
  }
);

export const updateSubsection = createAsyncThunk(
  "showcases/updateSubsection",
  async (
    {
      showcaseId,
      subsectionId,
      data,
    }: {
      showcaseId: string;
      subsectionId: string;
      data: Partial<{
        title: string;
        slug: string;
        mode: "manual" | "auto";
        sortBy: "newest" | "oldest" | "views" | "likes" | "comments" | null;
        limit: number;
        order: number;
        isActive: boolean;
      }>;
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.put(
        `/api/showcases/${showcaseId}/subsections/${subsectionId}`,
        data,
        { withCredentials: true }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در ویرایش زیربخش"
      );
    }
  }
);

export const deleteSubsection = createAsyncThunk(
  "showcases/deleteSubsection",
  async (
    {
      showcaseId,
      subsectionId,
    }: { showcaseId: string; subsectionId: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.delete(
        `/api/showcases/${showcaseId}/subsections/${subsectionId}`,
        { withCredentials: true }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در حذف زیربخش"
      );
    }
  }
);

export const reorderSubsections = createAsyncThunk(
  "showcases/reorderSubsections",
  async (
    {
      showcaseId,
      orderedIds,
    }: { showcaseId: string; orderedIds: string[] },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.put(
        `/api/showcases/${showcaseId}/subsections`,
        { orderedIds },
        { withCredentials: true }
      );
      return response.data;
    } catch (err: any) {
      const axiosError = err as AxiosError<any>;
      return rejectWithValue(
        axiosError.response?.data?.message || "خطا در مرتب‌سازی زیربخش‌ها"
      );
    }
  }
);

const replaceShowcase = (
  state: ShowCasesState,
  updated: ShowCases | null | undefined
) => {
  if (!updated?._id) return;
  const index = state.showcases.findIndex((s) => s._id === updated._id);
  if (index !== -1) state.showcases[index] = updated;
  if (state.selectedShowcase?._id === updated._id) {
    state.selectedShowcase = updated;
  }
};

const showCasesSlice = createSlice({
  name: "showcases",
  initialState,
  reducers: {
    clearShowcasesError: (state) => {
      state.error = null;
    },
    clearShowcasesSuccess: (state) => {
      state.successMessage = null;
    },
    clearSelectedShowcase: (state) => {
      state.selectedShowcase = null;
    },
    setSelectedShowcase: (state, action: PayloadAction<ShowCases | null>) => {
      state.selectedShowcase = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchShowcases.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchShowcases.fulfilled, (state, action) => {
        state.isLoading = false;
        const payload = action.payload?.data;
        state.showcases = Array.isArray(payload) ? payload : [];
      })
      .addCase(fetchShowcases.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      .addCase(fetchShowcase.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchShowcase.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedShowcase = action.payload?.data || null;
      })
      .addCase(fetchShowcase.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      .addCase(createShowcase.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(createShowcase.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        const created = action.payload?.data;
        if (created) state.showcases.unshift(created);
      })
      .addCase(createShowcase.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(updateShowcase.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateShowcase.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        replaceShowcase(state, action.payload?.data);
      })
      .addCase(updateShowcase.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(deleteShowcase.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(deleteShowcase.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        const id = action.payload?.id;
        state.showcases = state.showcases.filter((s) => s._id !== id);
        if (state.selectedShowcase?._id === id) {
          state.selectedShowcase = null;
        }
      })
      .addCase(deleteShowcase.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(addArticleToShowcase.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(addArticleToShowcase.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        replaceShowcase(state, action.payload?.data);
      })
      .addCase(addArticleToShowcase.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(removeArticleFromShowcase.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(removeArticleFromShowcase.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        replaceShowcase(state, action.payload?.data);
      })
      .addCase(removeArticleFromShowcase.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(reorderShowcaseArticles.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(reorderShowcaseArticles.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        replaceShowcase(state, action.payload?.data);
      })
      .addCase(reorderShowcaseArticles.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(addSubsection.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(addSubsection.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        replaceShowcase(state, action.payload?.data);
      })
      .addCase(addSubsection.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(updateSubsection.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateSubsection.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        replaceShowcase(state, action.payload?.data);
      })
      .addCase(updateSubsection.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(deleteSubsection.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(deleteSubsection.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        replaceShowcase(state, action.payload?.data);
      })
      .addCase(deleteSubsection.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      .addCase(reorderSubsections.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(reorderSubsections.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.successMessage = action.payload?.message;
        replaceShowcase(state, action.payload?.data);
      })
      .addCase(reorderSubsections.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  clearShowcasesError,
  clearShowcasesSuccess,
  clearSelectedShowcase,
  setSelectedShowcase,
} = showCasesSlice.actions;

export default showCasesSlice.reducer;