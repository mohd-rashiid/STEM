import { createSlice } from '@reduxjs/toolkit';

// import { covertToJSON } from '../../utils/stateToJson';
import { getOrderDetails, getAllCourseOrders } from '../api/order';

export const orders = createSlice({
  name: 'orders',
  initialState: {
    loading: false,
    error: {},
    allOrders: [],
    orderDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // get settings details
    [getAllCourseOrders.pending]: (state) => {
      state.loading = true;
    },
    [getAllCourseOrders.fulfilled]: (state, action) => {
      state.loading = false;
      state.allOrders = action.payload;
      state.error = {};
    },
    [getAllCourseOrders.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    //  update details
    [getOrderDetails.pending]: (state) => {
      state.loading = true;
    },
    [getOrderDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.orderDetails = action.payload;
      state.error = {};
    },
    [getOrderDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = orders.actions;

export default orders.reducer;
