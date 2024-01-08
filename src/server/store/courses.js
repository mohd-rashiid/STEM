import { createSlice } from '@reduxjs/toolkit';

import { getAllCourses } from '../api/courses';

// import {
//   createPartner,
//   getAllCourses,
//   deletePartner,
//   getPartnerDetails,
//   updatePartnerDetails,
// } from '../api/courses';

export const coursesSlice = createSlice({
  name: 'courses',
  initialState: {
    loading: false,
    error: {},
    // partner
    courses: {},
    staffDropList: [],
    partnerDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create courses details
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
    //   state.courses = modifiedPartnerList;
    //   state.error = {};
    // },
    // [createPartner.rejected]: (state, action) => {
    //   state.loading = false;
    //   state.error = action.error;
    // },
    // // get all courses
    [getAllCourses.pending]: (state) => {
      state.loading = true;
    },
    [getAllCourses.fulfilled]: (state, action) => {
      state.loading = false;
      state.courses = action.payload;
      state.error = {};
    },
    [getAllCourses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // // get single courses details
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
    // // update courses details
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
    //   const jsonState = covertToJSON(state)?.courses;
    //   const modifiedPartnerList = {
    //     ...jsonState,
    //     partners: jsonState.partners?.filter((courses) => courses._id !== action.payload),
    //   };
    //   state.loading = false;
    //   state.courses = modifiedPartnerList;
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
