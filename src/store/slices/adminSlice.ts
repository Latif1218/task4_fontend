import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

import { adminApi } from "@/lib/api/adminApi";
import { Order, Service, Transaction, User, Vendor } from "@/types";
import { getErrorMessage } from "@/lib/utils";

interface AdminState {
  users: User[];
  vendors: Vendor[];
  services: Service[];
  orders: Order[];
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  users: [],
  vendors: [],
  services: [],
  orders: [],
  transactions: [],
  loading: false,
  error: null,
};

export const fetchAllUsers = createAsyncThunk("admin/users", async (_, { rejectWithValue }) => {
  try {
    const { data } = await adminApi.users();
    return data;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const fetchAllVendors = createAsyncThunk("admin/vendors", async (_, { rejectWithValue }) => {
  try {
    const { data } = await adminApi.vendors();
    return data;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const fetchAllServicesAdmin = createAsyncThunk("admin/services", async (_, { rejectWithValue }) => {
  try {
    const { data } = await adminApi.services();
    return data;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const fetchAllOrdersAdmin = createAsyncThunk("admin/orders", async (_, { rejectWithValue }) => {
  try {
    const { data } = await adminApi.orders();
    return data;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

export const fetchAllTransactions = createAsyncThunk("admin/transactions", async (_, { rejectWithValue }) => {
  try {
    const { data } = await adminApi.transactions();
    return data;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err));
  }
});

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.users = action.payload;
      })
      .addCase(fetchAllVendors.fulfilled, (state, action: PayloadAction<Vendor[]>) => {
        state.vendors = action.payload;
      })
      .addCase(fetchAllServicesAdmin.fulfilled, (state, action: PayloadAction<Service[]>) => {
        state.services = action.payload;
      })
      .addCase(fetchAllOrdersAdmin.fulfilled, (state, action: PayloadAction<Order[]>) => {
        state.orders = action.payload;
      })
      .addCase(fetchAllTransactions.fulfilled, (state, action: PayloadAction<Transaction[]>) => {
        state.transactions = action.payload;
      });
  },
});

export default adminSlice.reducer;
