import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import serviceReducer from "./slices/serviceSlice";
import orderReducer from "./slices/orderSlice";
import vendorReducer from "./slices/vendorSlice";
import adminReducer from "./slices/adminSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    service: serviceReducer,
    order: orderReducer,
    vendor: vendorReducer,
    admin: adminReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
