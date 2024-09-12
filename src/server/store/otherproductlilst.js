import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from 'src/utils/stateToJson';

import {
  getAllCounts,
  createOtherProduct,
  getAllOtherProducts,
  getOtherProductDetails,
  getallotherproductpublic,
  updateOtherProductDetails,
} from '../api/otherproduct';

export const otherproductslice = createSlice({
  name: 'otherproductlist',
  initialState: {
    loading: false,
    updateLoading: false,
    error: {},
    alldatas: {},
    allOtherProducts: [],
    allCounts: {},
    otherProductDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
    clearOtherProductData: (state) => {
      state.otherProductDetails = {};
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

    [createOtherProduct.pending]: (state) => {
      state.updateLoading = true;
    },

    [createOtherProduct.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.course;
      const newCourseList = jsonState?.courses;

      const modifiedCourseList = {
        ...jsonState,
        courses: Array.isArray(newCourseList)
          ? [action.payload, ...newCourseList]
          : [action.payload],
      };
      state.updateLoading = false;
      state.allOtherProducts = modifiedCourseList;
      state.error = {};
    },
    [createOtherProduct.rejected]: (state, action) => {
      state.updateLoading = false;
      state.error = action.error;
    },

    // get single course details
    [getOtherProductDetails.pending]: (state) => {
      state.loading = true;
    },
    [getOtherProductDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.otherProductDetails = action.payload;
      state.error = {};
    },
    [getOtherProductDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update course details
    [updateOtherProductDetails.pending]: (state) => {
      state.updateLoading = true;
    },

    [updateOtherProductDetails.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.allOtherProducts;
      const modifiedOtherProductList = {
        ...jsonState,
        otherProducts: jsonState.otherProducts?.map((i) =>
          i._id === action.payload._id ? action?.payload : i
        ),
      };

      state.updateLoading = false;
      state.allOtherProducts = modifiedOtherProductList;
      state.error = {};
    },
    [updateOtherProductDetails.rejected]: (state, action) => {
      state.updateLoading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError, clearOtherProductData } = otherproductslice.actions;

export default otherproductslice.reducer;
