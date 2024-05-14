import { createSlice } from '@reduxjs/toolkit';

// import { covertToJSON } from '../../utils/stateToJson';
import { getAllSubscriptionList } from '../api/subscription';

export const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState: {
    loading: false,
    error: {},
    // staff
    subsriptions: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // get all resource
    [getAllSubscriptionList.pending]: (state) => {
      state.loading = true;
    },
    [getAllSubscriptionList.fulfilled]: (state, action) => {
      state.loading = false;
      state.subsriptions = action.payload;
      state.error = {};
    },
    [getAllSubscriptionList.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});
export const { clearStaffError } = subscriptionSlice.actions;

export default subscriptionSlice.reducer;
