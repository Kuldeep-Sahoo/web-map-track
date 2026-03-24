import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface User {
  name: string | undefined;
  email: string | undefined;
  userType: string | undefined;
  token: string | undefined;
  refreshToken: string | undefined;
}

const initialState: User = {
  name: undefined,
  email: undefined,
  userType: undefined,
  token: undefined,
  refreshToken: undefined,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | undefined>) => {
      return action.payload ? { ...state, ...action.payload } : initialState;
    },
    clearUser: () => initialState,
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
