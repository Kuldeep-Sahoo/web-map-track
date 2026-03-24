import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: {
    um_id: number;
    um_username: string;
    um_email: string;
    um_role: string;
    um_org_id?: number;
  } | null;
}

const initialState: AuthState = {
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  refreshToken: typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null,
  user: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || 'null') : null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      { payload: { user, token, refreshToken } }: PayloadAction<{ user: AuthState['user']; token: string; refreshToken?: string }>
    ) => {
      console.log("Setting credentials in Redux:", { user, token, refreshToken });
      state.user = user;
      state.token = token;
      if (refreshToken) state.refreshToken = refreshToken;
      
      // Store in localStorage
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('token', token);
          if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
          localStorage.setItem('user', JSON.stringify(user));
          console.log("Credentials stored in localStorage successfully");
        } catch (error) {
          console.error("Failed to store credentials in localStorage:", error);
        }
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        // Use window.location.replace for immediate redirect
        window.location.replace('/');
      }
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;

export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user;
export const selectCurrentToken = (state: { auth: AuthState }) => state.auth.token;
