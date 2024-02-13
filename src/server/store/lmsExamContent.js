import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import { createLmsExamContent, deleteLmsExamContent, getAllLmsExamContent, getLmsExamContentDetails, updateLmsExamContentDetails } from '../api/lmsExamContent';

export const lmsExamContentSlice = createSlice({
  name: 'lmsExamContent',
  initialState: {
    loading: false,
    error: {},
    // sale
    examContents: {},
    staffDropList: [],
    examContentDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    [createLmsExamContent.pending]: (state) => {
      state.loading = true;
    },
    [createLmsExamContent.fulfilled]: (state, action) => {
      state.loading = false;
      state.error = {};
      state.examContents = action.payload;
    },
    [createLmsExamContent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all school
    [getAllLmsExamContent.pending]: (state) => {
      state.loading = true;
    },
    [getAllLmsExamContent.fulfilled]: (state, action) => {
      state.loading = false;
      state.examContents = action.payload;
      state.error = {};
    },
    [getAllLmsExamContent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single school details
    [getLmsExamContentDetails.pending]: (state) => {
      state.loading = true;
    },
    [getLmsExamContentDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.examDetails = action.payload;
      state.error = {};
    },
    [getLmsExamContentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update school details
    [updateLmsExamContentDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateLmsExamContentDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.examContents = action.payload;
      state.error = {};
    },
    [updateLmsExamContentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete school
    [deleteLmsExamContent.pending]: (state) => {
      state.loading = true;
    },
    [deleteLmsExamContent.fulfilled]: (state, action) => {
      console.log('Action Payload:', action.payload);
      const jsonState = covertToJSON(state);
      console.log('JSON State :', jsonState);

      const modifiedSchoolList = {
        ...jsonState,
        examContents: jsonState.examContents?.filter((examContents) => examContents._id !== action.payload),
      };

      state.loading = false;
      state.examContents = modifiedSchoolList;
      state.error = {};
    },
    [deleteLmsExamContent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = lmsExamContentSlice.actions;

export default lmsExamContentSlice.reducer;
