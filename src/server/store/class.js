import { createSlice } from '@reduxjs/toolkit';

import { getClasses, createClass, getAllClasses } from '../api/Class';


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
    // create class
    [createClass.pending]: (state) => {
      state.loading = true;
    },
    [createClass.fulfilled]: (state, action) => {
      state.loading = false;
      state.classes = action.payload;
      state.error = {};
    },
    [createClass.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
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
    // // get all classes public
    [getAllClasses.pending]: (state) => {
      state.loading = true;
    },
    [getAllClasses.fulfilled]: (state, action) => {
      state.loading = false;
      state.classes = action.payload;
      state.error = {};
    },
    [getAllClasses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = classesSlice.actions;

export default classesSlice.reducer;
