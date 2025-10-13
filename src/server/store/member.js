import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import { changeMemberRoleStatus } from '../api/memberRole';
import {
  createMember,
  deleteMember,
  getAllMemberList,
  getMemberDetails,
  updateMemberDetails,
  checkMemberEmailValid,
} from '../api/member';

export const memberSlice = createSlice({
  name: 'Member',
  initialState: {
    loading: false,
    error: {},
    members: {},
    memberEmailLoading: false,
    isEmailValid: {},
  },
  reducers: {
    clearMemberRole: (state) => {
      state.members = {};
    },
  },
  extraReducers: {
    // // get all courses
    [getAllMemberList.pending]: (state) => {
      state.loading = true;
    },
    [getAllMemberList.fulfilled]: (state, action) => {
      state.loading = false;
      state.members = action.payload;
      state.error = {};
    },
    [getAllMemberList.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [createMember.pending]: (state) => {
      state.loading = true;
    },

    [createMember.fulfilled]: (state, action) => {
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
    [createMember.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single course details
    [getMemberDetails.pending]: (state) => {
      state.loading = true;
    },
    [getMemberDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.courseDetails = action.payload;
      state.error = {};
    },
    [getMemberDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // delete course
    [deleteMember.pending]: (state) => {
      state.loading = true;
    },

    [deleteMember.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.course;
      const modifiedCourseList = {
        ...jsonState,
        courses: jsonState.courses?.filter((course) => course._id !== action.payload),
      };
      state.loading = false;
      state.course = modifiedCourseList;
      state.error = {};
    },
    [deleteMember.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [updateMemberDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateMemberDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.members = action.payload;
      state.error = {};
    },

    [updateMemberDetails.fulfilled]: (state, action) => {
      state.loading = false;

      const jsonState = covertToJSON(state)?.members;

      const modifiedNotificationList = {
        ...jsonState,
        members: jsonState.members?.map((i) =>
          i?._id === action?.payload?._id ? action?.payload : i
        ),
      };

      state.members = modifiedNotificationList;
      state.error = {};
    },
    [updateMemberDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    [checkMemberEmailValid.pending]: (state) => {
      state.memberEmailLoading = true;
    },
    [checkMemberEmailValid.fulfilled]: (state, action) => {
      state.memberEmailLoading = false;
      state.isEmailValid = action.payload;
      state.error = {};
    },
    [checkMemberEmailValid.rejected]: (state, action) => {
      state.memberEmailLoading = false;
      state.error = action.error;
    },
    [changeMemberRoleStatus.pending]: (state) => {
      state.statusLoading = true;
    },
    [changeMemberRoleStatus.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.members;
      const modifiedCourseList = {
        ...jsonState,
        members: jsonState.members?.map((i) =>
          i._id === action.payload._id ? action?.payload : i
        ),
      };

      state.loading = false;
      // state.members = modifiedCourseList;
      state.memberDetails = action.payload;
      state.members = modifiedCourseList;
      state.error = {};
    },
    [changeMemberRoleStatus.rejected]: (state, action) => {
      state.statusLoading = false;
      state.error = action.error;
    },
  },
});

export const { clearMemberRole } = memberSlice.actions;

export default memberSlice.reducer;
