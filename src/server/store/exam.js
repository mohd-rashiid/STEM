import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createExam,
  deleteExam,
  getAllExams,
  getExamDetails,
  updateExamDetails,
} from '../api/exam';

export const examSlice = createSlice({
  name: 'exams',
  initialState: {
    loading: false,
    error: {},
    exams: {},
    examDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // // get all exams

    [getAllExams.pending]: (state) => {
      state.loading = true;
    },
    [getAllExams.fulfilled]: (state, action) => {
      state.loading = false;
      state.exams = action.payload;
      state.error = {};
    },
    [getAllExams.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    [createExam.pending]: (state) => {
      state.loading = true;
    },

    [createExam.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.exams;
      const newExamList = jsonState?.exams;

      const modifiedExamList = {
        ...jsonState,
        exams: Array.isArray(newExamList) ? [action.payload, ...newExamList] : [action.payload],
      };
      state.loading = false;
      state.CountryDetails = action.payload;
      state.exams = modifiedExamList;
      state.error = {};
    },
    [createExam.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single exams details
    [getExamDetails.pending]: (state) => {
      state.loading = true;
    },
    [getExamDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.examDetails = action.payload;
      state.error = {};
    },
    [getExamDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update exams details
    [updateExamDetails.pending]: (state) => {
      state.loading = true;
    },

    [updateExamDetails.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.exams;
      const modifiedExamList = {
        ...jsonState,
        exams: jsonState.exams?.map((i) => (i._id === action.payload._id ? action?.payload : i)),
      };

      state.loading = false;
      // state.exams = modifiedExamList;
      state.examDetails = action.payload;
      state.exams = modifiedExamList;
      state.error = {};
    },
    [updateExamDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete exams
    [deleteExam.pending]: (state) => {
      state.loading = true;
    },

    [deleteExam.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.exams;
      const modifiedExamList = {
        ...jsonState,
        exams: jsonState.exams?.filter((exams) => exams._id !== action.payload),
      };
      state.loading = false;
      state.exams = modifiedExamList;
      state.error = {};
    },
    [deleteExam.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = examSlice.actions;

export default examSlice.reducer;
