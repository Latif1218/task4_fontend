import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

import { CreateOrderPayload, orderApi } from "@/lib/api/orderApi";
import { paymentApi, PaymentPayload } from "@/lib/api/paymentApi";
import { Order, OrderStatus, Transaction } from "@/types";
import { getErrorMessage } from "@/lib/utils";

interface OrderState {
  myOrders: Order[];
  vendorOrders: Order[];
  currentOrder: Order | null;
  lastTransaction: Transaction | null;
  loading: boolean;
  paymentLoading: boolean;
  error: string | null;
}

const initialState: OrderState = {
  myOrders: [],
  vendorOrders: [],
  currentOrder: null,
  lastTransaction: null,
  loading: false,
  paymentLoading: false,
  error: null,
};

export const createOrder = createAsyncThunk(
  "order/create",
  async (payload: CreateOrderPayload, { rejectWithValue }) => {
    try {
      const { data } = await orderApi.create(payload);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const fetchMyOrders = createAsyncThunk(
  "order/fetchMine",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await orderApi.myOrders();
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const fetchVendorOrders = createAsyncThunk(
  "order/fetchVendor",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await orderApi.vendorOrders();
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  "order/updateStatus",
  async ({ orderId, status }: { orderId: string; status: OrderStatus }, { rejectWithValue }) => {
    try {
      const { data } = await orderApi.updateStatus(orderId, status);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

export const payForOrder = createAsyncThunk(
  "order/pay",
  async (payload: PaymentPayload, { rejectWithValue }) => {
    try {
      const { data } = await paymentApi.checkout(payload);
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
      state.lastTransaction = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action: PayloadAction<Order>) => {
        state.loading = false;
        state.currentOrder = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action: PayloadAction<Order[]>) => {
        state.myOrders = action.payload;
      })
      .addCase(fetchVendorOrders.fulfilled, (state, action: PayloadAction<Order[]>) => {
        state.vendorOrders = action.payload;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action: PayloadAction<Order>) => {
        state.vendorOrders = state.vendorOrders.map((o) =>
          o.id === action.payload.id ? action.payload : o
        );
      })
      .addCase(payForOrder.pending, (state) => {
        state.paymentLoading = true;
        state.error = null;
      })
      .addCase(payForOrder.fulfilled, (state, action: PayloadAction<Transaction>) => {
        state.paymentLoading = false;
        state.lastTransaction = action.payload;
        if (state.currentOrder) {
          state.currentOrder.status = "paid";
        }
      })
      .addCase(payForOrder.rejected, (state, action) => {
        state.paymentLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;
