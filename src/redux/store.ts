import { configureStore } from "@reduxjs/toolkit";
// import {apiSlice} from "./services/api";
import apiSlice from "./services/apiSlice"
import authReducer from "./feature/auth/authSlice";
import { setupInterceptors } from "@/axios/globalConfig";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(apiSlice.middleware),
});

setupInterceptors(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
