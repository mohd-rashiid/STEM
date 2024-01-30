import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createSupportMaterial,
<<<<<<< HEAD
  getAllSupportMaterial,
  deleteSupportMaterial,
=======
  deleteSupportMaterial,
  getAllSupportMaterial,
>>>>>>> master
  getSupportMaterialDetails,
  updateSupportMaterialDetails,
} from '../api/supportMaterial';

export const supportMaterialSlice = createSlice({
  name: 'supportMaterial',
  initialState: {
    loading: false,
    error: {},
<<<<<<< HEAD
    // staff
    supportMaterial: {},
    staffDropList: [],
    supportMaterialDetails: {},
=======
    // schoolCourse
    supportMaterial: {},
    materialDetails: {},
>>>>>>> master
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
<<<<<<< HEAD
    // create staff details
=======
    // create schoolCourse details
>>>>>>> master
    [createSupportMaterial.pending]: (state) => {
      state.loading = true;
    },
    [createSupportMaterial.fulfilled]: (state, action) => {
<<<<<<< HEAD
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
=======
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
>>>>>>> master
      state.error = {};
    },
    [createSupportMaterial.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

<<<<<<< HEAD
    // get all supportMaterial
=======
    // get all schoolCourse
>>>>>>> master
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

<<<<<<< HEAD
    // get single staff details
=======
    // get single schoolCourse details
>>>>>>> master
    [getSupportMaterialDetails.pending]: (state) => {
      state.loading = true;
    },
    [getSupportMaterialDetails.fulfilled]: (state, action) => {
      state.loading = false;
<<<<<<< HEAD
      state.supportMaterialDetails = action.payload;
=======
      state.materialDetails = action.payload;
>>>>>>> master
      state.error = {};
    },
    [getSupportMaterialDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
<<<<<<< HEAD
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
=======
    // update schoolCourse details
    [updateSupportMaterialDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateSupportMaterialDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.materialDetails = action.payload;
      state.error = {};
    },
>>>>>>> master
    [updateSupportMaterialDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
<<<<<<< HEAD

=======
    // delete schoolCourse
>>>>>>> master
    [deleteSupportMaterial.pending]: (state) => {
      state.loading = true;
    },
    [deleteSupportMaterial.fulfilled]: (state, action) => {
<<<<<<< HEAD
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
=======
      console.log('Action Payload:', action.payload);
      const jsonState = covertToJSON(state)?.schoolCourse;
      console.log('JSON State :', jsonState);

      const modifiedSchoolUserList = {
        ...jsonState,
        schools: jsonState.schools?.filter((schools) => schools._id !== action.payload),
      };

      state.loading = false;
      state.supportMaterial = modifiedSchoolUserList;
>>>>>>> master
      state.error = {};
    },
    [deleteSupportMaterial.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});
<<<<<<< HEAD
=======

>>>>>>> master
export const { clearStaffError } = supportMaterialSlice.actions;

export default supportMaterialSlice.reducer;
