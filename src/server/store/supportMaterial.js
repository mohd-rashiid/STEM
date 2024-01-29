import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createSupportMaterial,
  deleteSupportMaterial,
  getAllSupportMaterial,
  getSupportMaterialDetails,
  updateSupportMaterialDetails,
} from '../api/supportMaterial';

export const supportMaterialSlice = createSlice({
  name: 'supportMaterial',
  initialState: {
    loading: false,
    error: {},
    // schoolCourse
    supportMaterial: {},
    materialDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create schoolCourse details
    [createSupportMaterial.pending]: (state) => {
      state.loading = true;
    },
    [createSupportMaterial.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.schools;
      const newSchoolList = jsonState?.schools;
      const modifiedSchoolUserList = {
        ...jsonState,
        schools: Array.isArray(newSchoolList)
          ? [action.payload, ...newSchoolList]
          : [action.payload],
      };
      state.loading = false;
      state.supportMaterial = action.payload;
      state.schoolCourse = modifiedSchoolUserList;
      state.error = {};
    },
    [createSupportMaterial.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all schoolCourse
    [getAllSupportMaterial.pending]: (state) => {
      state.loading = true;
    },
    [getAllSupportMaterial.fulfilled]: (state, action) => {
      state.loading = false;
      state.supportMaterial = action.payload;
      state.error = {};
    },
    [getAllSupportMaterial.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single schoolCourse details
    [getSupportMaterialDetails.pending]: (state) => {
      state.loading = true;
    },
    [getSupportMaterialDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.materialDetails = action.payload;
      state.error = {};
    },
    [getSupportMaterialDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update schoolCourse details
    [updateSupportMaterialDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateSupportMaterialDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.materialDetails = action.payload;
      state.error = {};
    },
    [updateSupportMaterialDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete schoolCourse
    [deleteSupportMaterial.pending]: (state) => {
      state.loading = true;
    },
    [deleteSupportMaterial.fulfilled]: (state, action) => {
      console.log('Action Payload:', action.payload);
      const jsonState = covertToJSON(state)?.schoolCourse;
      console.log('JSON State :', jsonState);

      const modifiedSchoolUserList = {
        ...jsonState,
        schools: jsonState.schools?.filter((schools) => schools._id !== action.payload),
      };

      state.loading = false;
      state.supportMaterial = modifiedSchoolUserList;
      state.error = {};
    },
    [deleteSupportMaterial.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = supportMaterialSlice.actions;

export default supportMaterialSlice.reducer;
