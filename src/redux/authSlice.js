import { createSlice } from "@reduxjs/toolkit";
import { getProfile, loginUser } from "../shared/api/api";

const initialState = {
  token: localStorage.getItem("token"),
  user: null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logoutUser: (state) => {
      state.token = null;
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
        // loginUser
        .addCase(loginUser.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(loginUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.token = action.payload.accessToken;
        })
        .addCase(loginUser.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        })
        // getProfile
        .addCase(getProfile.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(getProfile.fulfilled, (state, action) => {
            state.isLoading = false;
            state.token = action.payload.accessToken;
        })
        .addCase(getProfile.rejected, (state) => {
            state.isLoading = true;
            state.error = null;
        })
  },
});

export const { logoutUser } = authSlice.actions;
export default authSlice.reducer;
