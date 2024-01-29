import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createSupportMaterial,
  getAllSupportMaterial,
  deleteSupportMaterial,
  getSupportMaterialDetails,
  updateSupportMaterialDetails,
} from '../api/supportMaterial';

export const supportMaterialSlice = createSlice({
  name: 'supportMaterial',
  initialState: {
    loading: false,
    error: {},
    // staff
    supportMaterial: {},
    staffDropList: [],
    supportMaterialDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create staff details
    [createSupportMaterial.pending]: (state) => {
      state.loading = true;
    },
    [createSupportMaterial.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.supportMaterial;

      const oldsupportMaterial = jsonState?.supportMaterials;

      const modifiedsupportMaterialList = {
        ...jsonState,
        supportMaterials: Array.isArray(oldsupportMaterial)
          ? [action.payload, ...oldsupportMaterial]
          : [action.payload],
      };
      state.loading = false;
      state.supportMaterialDetails = action.payload;
      state.supportMaterial = modifiedsupportMaterialList;
      state.error = {};
    },
    [createSupportMaterial.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all supportMaterial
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

    // get single staff details
    [getSupportMaterialDetails.pending]: (state) => {
      state.loading = true;
    },
    [getSupportMaterialDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.supportMaterialDetails = action.payload;
      state.error = {};
    },
    [getSupportMaterialDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update staff details
    [updateSupportMaterialDetails.pending]: (state) => {
      state.loading = true;
    },
    // [updateSupportMaterialDetails.fulfilled]: (state, action) => {
    //   state.loading = false;
    //   state.supportMaterialDetails = action.payload;
    //   state.error = {};
    // },
    [updateSupportMaterialDetails.fulfilled]: (state, action) => {
      console.log(action.payload);
      const jsonState = covertToJSON(state)?.supportMaterial;
      console.log(jsonState);
      const modifiedsupportMaterialList = {
        ...jsonState,
        response: {
          ...jsonState.response,
          supportMaterials: jsonState.response?.supportMaterials?.map((i) =>
            i._id === action.payload._id ? { ...i, ...action?.payload } : i
          ),
        },
      };
      // console.log(modifiedsupportMaterialList);

      state.loading = false;
      // state.supportMaterial = modifiedsupportMaterialList;
      // state.supportMaterialDetails = action.payload;
      state.supportMaterial = modifiedsupportMaterialList;
      state.error = {};
    },
    // [updateSupportMaterialDetails.fulfilled]: (state, action) => {
    //   console.log(action.payload)
    //   const jsonState = covertToJSON(state)?.supportMaterial;
    //   console.log(jsonState)
    //   const modifiedsupportMaterialList = {
    //     ...jsonState,
    //     countries: jsonState.countries?.map((i) => (i._id === action.payload._id ? action?.payload : i)),
    //     // list: Array.isArray(jsonState?.list) ? [...jsonState?.list, action.payload] : [action.payload],
    //   };
    //   state.loading = false;
    //   state.supportMaterialDetails = action.payload;
    //   state.partnerType = modifiedsupportMaterialList;
    //   state.error = {};
    // },
    [updateSupportMaterialDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [deleteSupportMaterial.pending]: (state) => {
      state.loading = true;
    },
    [deleteSupportMaterial.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.supportMaterial;
      // console.log(jsonState);
      const modifiedsupportMaterialList = {
        ...jsonState,
        response: {
          ...jsonState.response,
          supportMaterials: jsonState.response?.supportMaterials?.filter(
            (supportMaterial) => supportMaterial._id !== action.payload
          ),
        },
        // supportMaterial: jsonState.response?.supportMaterials?.filter(
        //   (supportMaterial) => supportMaterial._id !== action.payload
        // ),
      };

      // console.log(action.payload);
      // console.log(modifiedsupportMaterialList);
      state.loading = false;
      state.supportMaterial = modifiedsupportMaterialList;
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
