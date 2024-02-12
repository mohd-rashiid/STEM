import { createSlice } from '@reduxjs/toolkit';

import { getExcelDetails } from '../api/excelDownload';


export const countrySlice = createSlice({
  name: 'country',
  initialState: {
    loading: false,
    error: {},

    ExcelData: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // get Excel-data
    [getExcelDetails.pending]: (state) => {
      state.loading = true;
    },
    [getExcelDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.ExcelData = action.payload;
      state.error = {};
    },
    [getExcelDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});
export const { clearStaffError } = countrySlice.actions;

export default countrySlice.reducer;
