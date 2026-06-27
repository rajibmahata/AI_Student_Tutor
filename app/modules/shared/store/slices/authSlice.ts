import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  role: 'Student' | 'Tutor' | 'Principal' | 'SuperAdmin' | null;
  token: string | null;
  userId: string | null;
  name: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  role: null,
  token: null,
  userId: null,
  name: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; role: AuthState['role']; userId: string; name: string }>) {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.role = action.payload.role;
      state.userId = action.payload.userId;
      state.name = action.payload.name;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.token = null;
      state.role = null;
      state.userId = null;
      state.name = null;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
