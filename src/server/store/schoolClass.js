import { createSlice } from '@reduxjs/toolkit';

import { createClass } from '../api/Class';
import { covertToJSON } from '../../utils/stateToJson';
import {
  createSchoolClass,
  getAllSchoolClass,
  deleteSchoolClass,
  getSchoolClassDetails,
  updateSchoolClassDetails,
} from '../api/schoolClass';

export const schoolClassSlice = createSlice({
  name: 'schoolClass',
  initialState: {
    loading: false,
    error: {},
    // sale
    schoolClass: {},
    staffDropList: [],
    schoolUserDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create schoolClass details
    [createSchoolClass.pending]: (state) => {
      state.loading = true;
    },
    [createSchoolClass.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.schools;
      const newSchoolList = jsonState?.schools;
      const modifiedSchoolUserList = {
        ...jsonState,
        schools: Array.isArray(newSchoolList)
          ? [action.payload, ...newSchoolList]
          : [action.payload],
      };
      state.loading = false;
      state.schoolUserDetails = action.payload;
      state.schoolClass = modifiedSchoolUserList;
      state.error = {};
    },
    [createSchoolClass.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [createClass.pending]: (state) => {
      state.loading = true;
    },
    [createClass.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.schoolClass;
      const newSchoolList = jsonState?.schoolClass;
      const modifiedSchoolClassList = {
        ...jsonState,
        schoolClasses: Array.isArray(newSchoolList)
          ? [action.payload, ...newSchoolList]
          : [action.payload],
      };
      state.loading = false;
      state.schoolClass = modifiedSchoolClassList;
      state.error = {};
    },
    [createClass.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all schoolClass
    [getAllSchoolClass.pending]: (state) => {
      state.loading = true;
    },
    [getAllSchoolClass.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolClass = action.payload;
      state.error = {};
    },
    [getAllSchoolClass.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single schoolClass details
    [getSchoolClassDetails.pending]: (state) => {
      state.loading = true;
    },
    [getSchoolClassDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolUserDetails = action.payload;
      state.error = {};
    },
    [getSchoolClassDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update schoolClass details
    [updateSchoolClassDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateSchoolClassDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolUserDetails = action.payload;
      state.error = {};
    },
    [updateSchoolClassDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete schoolClass
    [deleteSchoolClass.pending]: (state) => {
      state.loading = true;
    },
    [deleteSchoolClass.fulfilled]: (state, action) => {
      console.log('Action Payload:', action.payload);
      const jsonState = covertToJSON(state)?.schoolClass;
      console.log('JSON State :', jsonState);

      const modifiedSchoolUserList = {
        ...jsonState,
        schools: jsonState.schools?.filter((schools) => schools._id !== action.payload),
      };

      state.loading = false;
      state.schoolClass = modifiedSchoolUserList;
      state.error = {};
    },
    [deleteSchoolClass.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = schoolClassSlice.actions;

export default schoolClassSlice.reducer;
