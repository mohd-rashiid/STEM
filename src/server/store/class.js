import { createSlice } from '@reduxjs/toolkit';

export const coursesSlice = createSlice({
  name: 'class',
  initialState: {
    loading: false,
    error: {},
    // class
    classes: {},
    staffDropList: [],
    partnerDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create classes details
    // [createPartner.pending]: (state) => {
    //   state.loading = true;
    // },
    // [createPartner.fulfilled]: (state, action) => {
    //   console.log('Action Payload:', action.payload);
    //   const jsonState = covertToJSON(state)?.partners;
    //   console.log('JSON State :', jsonState);
    //   const oldPartnersList = jsonState?.partners;
    //   const modifiedPartnerList = {
    //     ...jsonState,
    //     partners: Array.isArray(oldPartnersList)
    //       ? [action.payload, ...oldPartnersList]
    //       : [action.payload],
    //   };
    //   state.loading = false;
    //   state.partnerDetails = action.payload;
    //   state.classes = modifiedPartnerList;
    //   state.error = {};
    // },
    // [createPartner.rejected]: (state, action) => {
    //   state.loading = false;
    //   state.error = action.error;
    // },
    // // get all classes
    // [getAllClasses.pending]: (state) => {
    //   state.loading = true;
    // },
    // [getAllClasses.fulfilled]: (state, action) => {
    //   state.loading = false;
    //   state.classes = action.payload;
    //   state.error = {};
    // },
    // [getAllClasses.rejected]: (state, action) => {
    //   state.loading = false;
    //   state.error = action.error;
    // },
    // // get single classes details
    // [getPartnerDetails.pending]: (state) => {
    //   state.loading = true;
    // },
    // [getPartnerDetails.fulfilled]: (state, action) => {
    //   state.loading = false;
    //   state.partnerDetails = action.payload;
    //   state.error = {};
    // },
    // [getPartnerDetails.rejected]: (state, action) => {
    //   state.loading = false;
    //   state.error = action.error;
    // },
    // // update classes details
    // [updatePartnerDetails.pending]: (state) => {
    //   state.loading = true;
    // },
    // [updatePartnerDetails.fulfilled]: (state, action) => {
    //   state.loading = false;
    //   state.partnerDetails = action.payload;
    //   state.error = {};
    // },
    // [updatePartnerDetails.rejected]: (state, action) => {
    //   state.loading = false;
    //   state.error = action.error;
    // },
    // [deletePartner.pending]: (state) => {
    //   state.loading = true;
    // },
    // [deletePartner.fulfilled]: (state, action) => {
    //   const jsonState = covertToJSON(state)?.classes;
    //   const modifiedPartnerList = {
    //     ...jsonState,
    //     partners: jsonState.partners?.filter((classes) => classes._id !== action.payload),
    //   };
    //   state.loading = false;
    //   state.classes = modifiedPartnerList;
    //   state.error = {};
    // },
    // [deletePartner.rejected]: (state, action) => {
    //   state.loading = false;
    //   state.error = action.error;
    // },
  },
});

export const { clearStaffError } = coursesSlice.actions;

export default coursesSlice.reducer;
