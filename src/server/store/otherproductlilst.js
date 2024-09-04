import { createSlice } from '@reduxjs/toolkit';

import { getallotherproduct } from '../api/otherproduct';

export const otherproductslice = createSlice({
  name: 'otherproductlist',
  initialState: {
    loading: false,
    error: {},
    alldatas: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // get all lists into otherproducts
    [getallotherproduct.pending]: (state) => {
      state.loading = true;
    },
    [getallotherproduct.fulfilled]: (state, action) => {
      state.loading = false;
      state.alldatas = action.payload;
    },
    [getallotherproduct.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = otherproductslice.actions;

export default otherproductslice.reducer;
