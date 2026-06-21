import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

import { vendorApi, VendorProfilePayload } from "@/lib/api/vendorApi";
import { Vendor } from "@/types";
import { getErrorMessage } from "@/lib/utils";

interface VendorState {
  profile: Vendor | null;
  loading: boolean;
  error: string | null;
  profileExists: boolean | null; // null = এখনও জানা যায়নি
}

const initialState: VendorState = {
  profile: null,
  loading: false,
  error: null,
  profileExists: null,
};

export const fetchVendorProfile = createAsyncThunk(
  "vendor/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await vendorApi.myProfile();
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const setupVendorProfile = createAsyncThunk(
  "vendor/setupProfile",
  async (payload: VendorProfilePayload, { rejectWithValue }) => {
    try {
      const { data } = await vendorApi.setupProfile(payload);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const updateVendorProfile = createAsyncThunk(
  "vendor/updateProfile",
  async (payload: Partial<VendorProfilePayload>, { rejectWithValue }) => {
    try {
      const { data } = await vendorApi.updateProfile(payload);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

const vendorSlice = createSlice({
  name: "vendor",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVendorProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVendorProfile.fulfilled, (state, action: PayloadAction<Vendor>) => {
        state.loading = false;
        state.profile = action.payload;
        state.profileExists = true;
      })
      .addCase(fetchVendorProfile.rejected, (state) => {
        state.loading = false;
        state.profileExists = false;
      })
      .addCase(setupVendorProfile.fulfilled, (state, action: PayloadAction<Vendor>) => {
        state.profile = action.payload;
        state.profileExists = true;
      })
      .addCase(updateVendorProfile.fulfilled, (state, action: PayloadAction<Vendor>) => {
        state.profile = action.payload;
      });
  },
});

export default vendorSlice.reducer;
