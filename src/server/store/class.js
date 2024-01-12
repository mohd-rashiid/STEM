import { createSlice } from '@reduxjs/toolkit';

import { getClasses } from '../api/Class';

export const classesSlice = createSlice({
  name: 'class',
  initialState: {
    loading: false,
    error: {},
    classes: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // // get all classes
    [getClasses.pending]: (state) => {
      state.loading = true;
    },
    [getClasses.fulfilled]: (state, action) => {
      state.loading = false;
      state.classes = action.payload;
      state.error = {};
    },
    [getClasses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = classesSlice.actions;

export default classesSlice.reducer;
