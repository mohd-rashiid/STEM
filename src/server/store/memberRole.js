import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createMemberRole,
  deleteMemberRole,
  getAllMemberRoleList,
  getMemberRoleDetails,
  changeMemberRoleStatus,
  updateMemberRoleDetails,
} from '../api/memberRole';

export const memberRoleSlice = createSlice({
  name: 'MemberRole',
  initialState: {
    loading: false,
    error: {},
    memberRoles: {},
    memberRoleDetails: {},
  },
  reducers: {
    clearMemberRole: (state) => {
      state.memberRoles = {};
    },
  },
  extraReducers: {
    // // get all memberRoles
    [getAllMemberRoleList.pending]: (state) => {
      state.loading = true;
    },
    [getAllMemberRoleList.fulfilled]: (state, action) => {
      state.loading = false;
      state.memberRoles = action.payload;
      state.error = {};
    },
    [getAllMemberRoleList.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [createMemberRole.pending]: (state) => {
      state.loading = true;
    },

    [createMemberRole.fulfilled]: (state, action) => {
      state.loading = false;
      state.CountryDetails = action.payload;
      state.error = {};
    },
    [createMemberRole.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single memberRoles details
    [getMemberRoleDetails.pending]: (state) => {
      state.loading = true;
    },
    [getMemberRoleDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.memberRoleDetails = action.payload;
      state.error = {};
    },
    [getMemberRoleDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // delete memberRoles
    [deleteMemberRole.pending]: (state) => {
      state.loading = true;
    },

    [deleteMemberRole.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.memberRoles;
      const modifiedMemberRoleList = {
        ...jsonState,
        memberRoles: jsonState.memberRoles?.filter(
          (memberRoles) => memberRoles._id !== action.payload
        ),
      };
      state.loading = false;
      state.memberRoles = modifiedMemberRoleList;
      state.error = {};
    },
    [deleteMemberRole.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [updateMemberRoleDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateMemberRoleDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.memberRoleDetails = action.payload;
      state.error = {};
    },

    [updateMemberRoleDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    [changeMemberRoleStatus.pending]: (state) => {
      state.statusLoading = true;
    },
    [changeMemberRoleStatus.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.memberRoles;
      const modifiedCourseList = {
        ...jsonState,
        memberRoles: jsonState.memberRoles?.map((i) =>
          i._id === action.payload._id ? action?.payload : i
        ),
      };

      state.loading = false;
      // state.memberRoles = modifiedCourseList;
      state.memberRoleDetails = action.payload;
      state.memberRoles = modifiedCourseList;
      state.error = {};
    },

    //  [changeMemberRoleStatus.fulfilled]: (state, action) => {
    //   const jsonState = covertToJSON(state)?.memberRoles;
    //   const modifiedMemberRoleList = {
    //     ...jsonState,
    //     memberRoles: jsonState.memberRoles?.map((i) =>
    //       i._id === action?.payload?.response?._id ? action?.payload?.response : i
    //     ),
    //   };
    //   const modifiedMemberRoleList2 = {
    //     ...jsonState,
    //     memberRoles: jsonState?.memberRoles?.filter(
    //       (item) => item?._id !== action.payload?.response?._id
    //     ),
    //   };
    //   state.statusLoading = false;
    //   state.memberRoles =
    //     action?.payload?.tab === 'inActive' || action?.payload?.tab === 'active'
    //       ? modifiedMemberRoleList2
    //       : modifiedMemberRoleList;
    //   state.error = {};
    // },
    [changeMemberRoleStatus.rejected]: (state, action) => {
      state.statusLoading = false;
      state.error = action.error;
    },
  },
});

export const { clearMemberRole } = memberRoleSlice.actions;

export default memberRoleSlice.reducer;
