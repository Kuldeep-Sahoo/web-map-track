import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface TokenState {
  accessToken: string;
  refreshToken: string;
}

// Get initial state from localStorage
const getInitialState = (): TokenState => {
  if (typeof window !== 'undefined') {
    const storedToken = localStorage.getItem('token');
    const storedRefreshToken = localStorage.getItem('refreshToken');
    return {
      accessToken: storedToken || "",
      refreshToken: storedRefreshToken || "",
    };
  }
  return { accessToken: "", refreshToken: "" };
};

const initialState: TokenState = getInitialState();

export const tokenSlice = createSlice({
  name: "token",
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<TokenState>) => {
      // Store in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', action.payload.accessToken);
        localStorage.setItem('refreshToken', action.payload.refreshToken);
      }
      return { ...state, ...action.payload };
    },
    clearToken: (state) => {
      // Clear from localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      return { accessToken: "", refreshToken: "" };
    },
  },
});

export const { setToken, clearToken } = tokenSlice.actions;
export default tokenSlice.reducer;

