import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createPartner,
  getAllPartner,
  deletePartner,
  getAllPartnerV2,
  getPartnerDetails,
  getPartnerProfile,
  registerPartnerV2,
  emailVerifyPartner,
  getAllPartnerSchool,
  getAllDirectPartner,
  updatePartnerDetails,
  updatePartnerProfile,
  getAllSubPartnerSchool,
  getPartnerSchoolDetails,
  getAllPartnerCommisionV5,
} from '../api/partner';

export const partnerSlice = createSlice({
  name: 'partner',
  initialState: {
    loading: false,
    error: {},
    // partner
    partner: {},
    partnerList: {},
    directPartner: {},
    staffDropList: [],
    partnerDetails: {},
    profile: {},
    partnerSchool: {},
    subPartnerSchool: {},
    partnerSchoolDetails: {},
    userData: {},
    partnerCommissions: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // get single partner profile
    [getPartnerProfile.pending]: (state) => {
      state.loading = true;
    },
    [getPartnerProfile.fulfilled]: (state, action) => {
      state.loading = false;
      state.profile = action.payload;
      state.error = {};
    },
    [getPartnerProfile.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all partner commissions
    [getAllPartnerCommisionV5.pending]: (state) => {
      state.loading = true;
    },
    [getAllPartnerCommisionV5.fulfilled]: (state, action) => {
      state.loading = false;
      state.partnerCommissions = action.payload;
      state.error = {};
    },
    [getAllPartnerCommisionV5.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [updatePartnerProfile.pending]: (state) => {
      state.loading = true;
    },
    [updatePartnerProfile.fulfilled]: (state, action) => {
      state.loading = false;
      state.profile = action.payload;
      state.error = {};
    },
    [updatePartnerProfile.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // register partner details
    [emailVerifyPartner.pending]: (state) => {
      state.loading = true;
    },
    [emailVerifyPartner.fulfilled]: (state, action) => {
      state.loading = false;
      state.userData = action.payload;
      state.error = {};
    },
    [emailVerifyPartner.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // register partner details
    [registerPartnerV2.pending]: (state) => {
      state.loading = true;
    },
    [registerPartnerV2.fulfilled]: (state, action) => {
      state.loading = false;
      state.userData = action.payload;
      state.error = {};
    },
    [registerPartnerV2.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // create partner details
    [createPartner.pending]: (state) => {
      state.loading = true;
    },
    [createPartner.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.partner?.partners;
      const oldPartnersList = jsonState?.partner?.partners;

      const modifiedPartnerList = {
        ...jsonState,
        partners: Array.isArray(oldPartnersList)
          ? [action.payload?.createPartnerData, ...oldPartnersList]
          : [action.payload?.createPartnerData],
      };
      state.loading = false;
      state.partnerDetails = action.payload;
      state.partner = modifiedPartnerList;
      state.error = {};
    },
    [createPartner.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all partner
    [getAllPartner.pending]: (state) => {
      state.loading = true;
    },
    [getAllPartner.fulfilled]: (state, action) => {
      state.loading = false;

      state.partner = action.payload;
      state.error = {};
    },
    [getAllPartner.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all partner v2
    [getAllPartnerV2.pending]: (state) => {
      state.loading = true;
    },
    [getAllPartnerV2.fulfilled]: (state, action) => {
      state.loading = false;
      state.partnerList = action.payload;
      state.error = {};
    },
    [getAllPartnerV2.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [getAllDirectPartner.pending]: (state) => {
      state.loading = true;
    },
    [getAllDirectPartner.fulfilled]: (state, action) => {
      state.loading = false;
      state.directPartner = action.payload;
      state.error = {};
    },
    [getAllDirectPartner.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single partner details
    [getPartnerDetails.pending]: (state) => {
      state.loading = true;
    },
    [getPartnerDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.partnerDetails = action.payload;
      state.error = {};
    },
    [getPartnerDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update partner details
    [updatePartnerDetails.pending]: (state) => {
      state.loading = true;
    },
    [updatePartnerDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.partnerDetails = action.payload;
      state.error = {};
    },
    [updatePartnerDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [deletePartner.pending]: (state) => {
      state.loading = true;
    },
    [deletePartner.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.partner;
      const modifiedPartnerList = {
        ...jsonState,
        partners: jsonState.partners?.filter((partner) => partner._id !== action.payload),
      };
      state.loading = false;
      state.partner = modifiedPartnerList;
      state.error = {};
    },
    [deletePartner.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // get all partner school
    [getAllPartnerSchool.pending]: (state) => {
      state.loading = true;
    },
    [getAllPartnerSchool.fulfilled]: (state, action) => {
      state.loading = false;
      state.partnerSchool = action.payload;
      state.error = {};
    },
    [getAllPartnerSchool.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // subpartner school list

    [getAllSubPartnerSchool.pending]: (state) => {
      state.loading = true;
    },
    [getAllSubPartnerSchool.fulfilled]: (state, action) => {
      state.loading = false;
      state.subPartnerSchool = action.payload;
      state.error = {};
    },
    [getAllSubPartnerSchool.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // partner school single view
    [getPartnerSchoolDetails.pending]: (state) => {
      state.loading = true;
    },
    [getPartnerSchoolDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.partnerSchoolDetails = action.payload;
      state.error = {};
    },
    [getPartnerSchoolDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = partnerSlice.actions;

export default partnerSlice.reducer;
