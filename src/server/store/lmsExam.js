import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import { createLmsExam, deleteLmsExam, getAllLmsExam, getLmsExamDetails, updateLmsExamDetails } from '../api/lmsExam';

export const lmsExamSlice = createSlice({
  name: 'lmsExam',
  initialState: {
    loading: false,
    error: {},
    // sale
    exams: {},
    staffDropList: [],
    examDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    [createLmsExam.pending]: (state) => {
      state.loading = true;
    },
    [createLmsExam.fulfilled]: (state, action) => {
      state.loading = false;
      state.error = {};
      state.exams = action.payload;
    },
    [createLmsExam.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all school
    [getAllLmsExam.pending]: (state) => {
      state.loading = true;
    },
    [getAllLmsExam.fulfilled]: (state, action) => {
      state.loading = false;
      state.exams = action.payload;
      state.error = {};
    },
    [getAllLmsExam.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single school details
    [getLmsExamDetails.pending]: (state) => {
      state.loading = true;
    },
    [getLmsExamDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.examDetails = action.payload;
      state.error = {};
    },
    [getLmsExamDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update school details
    [updateLmsExamDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateLmsExamDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.exams = action.payload;
      state.error = {};
    },
    [updateLmsExamDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete school
    [deleteLmsExam.pending]: (state) => {
      state.loading = true;
    },
    [deleteLmsExam.fulfilled]: (state, action) => {
      console.log('Action Payload:', action.payload);
      const jsonState = covertToJSON(state);
      console.log('JSON State :', jsonState);

      const modifiedSchoolList = {
        ...jsonState,
        exams: jsonState.exams?.filter((exams) => exams._id !== action.payload),
      };

      state.loading = false;
      state.exams = modifiedSchoolList;
      state.error = {};
    },
    [deleteLmsExam.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = lmsExamSlice.actions;

export default lmsExamSlice.reducer;
