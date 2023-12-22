import { createSlice } from '@reduxjs/toolkit';

import { loginApi, logoutApi, registerApi, getAuthenticatedUserApi } from '../api/auth';

export const authSlice = createSlice({
  name: 'auth',
  initialState: {
    loading: false,
    error: {},
    user: {
      email: '',
      username: '',
      isActive: false,
    },
  },
  reducers: {},
  extraReducers: {
    // login
    [loginApi.pending]: (state) => {
      state.loading = true;
    },
    [loginApi.fulfilled]: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.error = {};
    },
    [loginApi.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // update profile

    // register
    [registerApi.pending]: (state) => {
      state.loading = true;
    },
    [registerApi.fulfilled]: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.error = {};
    },
    [registerApi.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get authenticated user
    [getAuthenticatedUserApi.pending]: (state) => {
      state.loading = true;
    },
    [getAuthenticatedUserApi.fulfilled]: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.error = {};
    },
    [getAuthenticatedUserApi.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // logout
    [logoutApi.fulfilled]: (state) => {
      state.user = {};
      state.error = {};
    },
    [logoutApi.rejected]: (state, action) => {
      state.error = action.error;
    },
  },
});
// export const {} = authSlice.actions;

export default authSlice.reducer;
