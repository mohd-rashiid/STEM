import { createSlice } from '@reduxjs/toolkit';

import { getAllCounts ,getAllOtherProducts,getallotherproductpublic } from '../api/otherproduct';

export const otherproductslice = createSlice({
  name: 'otherproductlist',
  initialState: {
    loading: false,
    error: {},
    alldatas: {},
    allOtherProducts:[],
    allCounts:{}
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


    
   // get all lists into Admin

    [getAllOtherProducts.pending]: (state) => {
      state.loading = true;
    },
    [getAllOtherProducts.fulfilled]: (state, action) => {
      state.loading = false;
      state.allOtherProducts = action.payload;
    },
    [getAllOtherProducts.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },



   // get All Counts

    [getAllCounts.pending]: (state) => {
      state.loading = true;
    },
    [getAllCounts.fulfilled]: (state, action) => {
      state.loading = false;
      state.allCounts = action.payload;
    },
    [getAllCounts.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = otherproductslice.actions;

export default otherproductslice.reducer;
