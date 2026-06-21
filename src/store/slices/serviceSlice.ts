import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

import { serviceApi, ServiceFilters, ServicePayload } from "@/lib/api/serviceApi";
import { Category, Service } from "@/types";
import { getErrorMessage } from "@/lib/utils";

interface ServiceState {
  services: Service[];
  myServices: Service[];
  categories: Category[];
  selectedService: Service | null;
  loading: boolean;
  error: string | null;
}

const initialState: ServiceState = {
  services: [],
  myServices: [],
  categories: [],
  selectedService: null,
  loading: false,
  error: null,
};

export const fetchServices = createAsyncThunk(
  "service/fetchAll",
  async (filters: ServiceFilters, { rejectWithValue }) => {
    try {
      const { data } = await serviceApi.list(filters);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const fetchServiceById = createAsyncThunk(
  "service/fetchOne",
  async (id: string, { rejectWithValue }) => {
    try {
      const { data } = await serviceApi.getById(id);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "service/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await serviceApi.categories();
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const fetchMyServices = createAsyncThunk(
  "service/fetchMine",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await serviceApi.myServices();
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const createService = createAsyncThunk(
  "service/create",
  async (payload: ServicePayload, { rejectWithValue }) => {
    try {
      const { data } = await serviceApi.create(payload);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const updateServiceThunk = createAsyncThunk(
  "service/update",
  async ({ id, payload }: { id: string; payload: Partial<ServicePayload> & { is_active?: boolean } }, { rejectWithValue }) => {
    try {
      const { data } = await serviceApi.update(id, payload);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const deleteServiceThunk = createAsyncThunk(
  "service/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      await serviceApi.remove(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

const serviceSlice = createSlice({
  name: "service",
  initialState,
  reducers: {
    clearSelectedService: (state) => {
      state.selectedService = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServices.fulfilled, (state, action: PayloadAction<Service[]>) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchServiceById.fulfilled, (state, action: PayloadAction<Service>) => {
        state.selectedService = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<Category[]>) => {
        state.categories = action.payload;
      })
      .addCase(fetchMyServices.fulfilled, (state, action: PayloadAction<Service[]>) => {
        state.myServices = action.payload;
      })
      .addCase(createService.fulfilled, (state, action: PayloadAction<Service>) => {
        state.myServices.unshift(action.payload);
      })
      .addCase(updateServiceThunk.fulfilled, (state, action: PayloadAction<Service>) => {
        state.myServices = state.myServices.map((s) =>
          s.id === action.payload.id ? action.payload : s
        );
      })
      .addCase(deleteServiceThunk.fulfilled, (state, action: PayloadAction<string>) => {
        state.myServices = state.myServices.filter((s) => s.id !== action.payload);
      });
  },
});

export const { clearSelectedService } = serviceSlice.actions;
export default serviceSlice.reducer;
