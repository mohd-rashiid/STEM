import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import { changeMemberRoleStatus } from '../api/memberRole';
import {
  createLerningCenter,
  deleteLearningCenter,
  getAllLearningCenterList,
  getLearningCenterDetails,
  updateLearningCenterDetails,
  checkLearningCenterEmailValid,
} from '../api/learningCenter';

export const learningCenterSlice = createSlice({
  name: 'LearningCenter',
  initialState: {
    loading: false,
    error: {},
    learningCenters: {},
    learningCenterEmailLoading: false,
    isEmailValid: {},
  },
  reducers: {
    clearLearningCenterRole: (state) => {
      state.learningCenters = {};
    },
  },
  extraReducers: {
    // // get all
    [getAllLearningCenterList.pending]: (state) => {
      state.loading = true;
    },
    [getAllLearningCenterList.fulfilled]: (state, action) => {
      state.loading = false;
      state.learningCenters = action.payload;
      state.error = {};
    },
    [getAllLearningCenterList.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [createLerningCenter.pending]: (state) => {
      state.loading = true;
    },

    [createLerningCenter.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.course;
      const newCourseList = jsonState?.courses;

      const modifiedCourseList = {
        ...jsonState,
        courses: Array.isArray(newCourseList)
          ? [action.payload, ...newCourseList]
          : [action.payload],
      };
      state.loading = false;
      state.CountryDetails = action.payload;
      state.course = modifiedCourseList;
      state.error = {};
    },
    [createLerningCenter.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single  details
    [getLearningCenterDetails.pending]: (state) => {
      state.loading = true;
    },
    [getLearningCenterDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.courseDetails = action.payload;
      state.error = {};
    },
    [getLearningCenterDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // delete
    [deleteLearningCenter.pending]: (state) => {
      state.loading = true;
    },

    [deleteLearningCenter.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.learningCenters;
      const modifiedLearningCenterList = {
        ...jsonState,
        learningCenters: jsonState.learningCenters?.filter(
          (learningCenters) => learningCenters._id !== action.payload
        ),
      };
      state.loading = false;
      state.learningCenters = modifiedLearningCenterList;
      state.error = {};
    },
    [deleteLearningCenter.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [updateLearningCenterDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateLearningCenterDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.learningCenters = action.payload;
      state.error = {};
    },

    [updateLearningCenterDetails.fulfilled]: (state, action) => {
      state.loading = false;

      const jsonState = covertToJSON(state)?.learningCenters;

      const modifiedNotificationList = {
        ...jsonState,
        learningCenters: jsonState.learningCenters?.map((i) =>
          i?._id === action?.payload?._id ? action?.payload : i
        ),
      };

      state.learningCenters = modifiedNotificationList;
      state.error = {};
    },
    [updateLearningCenterDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    [checkLearningCenterEmailValid.pending]: (state) => {
      state.learningCenterEmailLoading = true;
    },
    [checkLearningCenterEmailValid.fulfilled]: (state, action) => {
      state.learningCenterEmailLoading = false;
      state.isEmailValid = action.payload;
      state.error = {};
    },
    [checkLearningCenterEmailValid.rejected]: (state, action) => {
      state.learningCenterEmailLoading = false;
      state.error = action.error;
    },
    [changeMemberRoleStatus.pending]: (state) => {
      state.statusLoading = true;
    },
    [changeMemberRoleStatus.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.learningCenters;
      const modifiedCourseList = {
        ...jsonState,
        learningCenters: jsonState.learningCenters?.map((i) =>
          i._id === action.payload._id ? action?.payload : i
        ),
      };

      state.loading = false;
      // state.learningCenters = modifiedCourseList;
      state.memberDetails = action.payload;
      state.learningCenters = modifiedCourseList;
      state.error = {};
    },
    [changeMemberRoleStatus.rejected]: (state, action) => {
      state.statusLoading = false;
      state.error = action.error;
    },
  },
});

export const { clearLearningCenterRole } = learningCenterSlice.actions;

export default learningCenterSlice.reducer;
