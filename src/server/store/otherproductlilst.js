import { createSlice } from '@reduxjs/toolkit';

import { getallotherproductpublic } from '../api/otherproduct';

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
    [getallotherproductpublic.pending]: (state) => {
      state.loading = true;
    },
    [getallotherproductpublic.fulfilled]: (state, action) => {
      state.loading = false;
      state.alldatas = action.payload;
    },
    [getallotherproductpublic.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = otherproductslice.actions;

export default otherproductslice.reducer;
