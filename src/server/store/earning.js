import { createSlice } from '@reduxjs/toolkit';

import {
  getAllEarning,
} from '../api/earning';

export const countrySlice = createSlice({
  name: 'earning',
  initialState: {
    loading: false,
    error: {},
    // earning
    earning: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create earning details
  
    // get all earning
    [getAllEarning.pending]: (state) => {
      state.loading = true;
    },
    [getAllEarning.fulfilled]: (state, action) => {
      state.loading = false;
      state.earning = action.payload;
      state.error = {};
    },
    [getAllEarning.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    
  },
});
export const { clearStaffError } = countrySlice.actions;

export default countrySlice.reducer;
