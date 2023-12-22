import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createPartner,
  getAllPartner,
  deletePartner,
  getPartnerDetails,
  updatePartnerDetails,
} from '../api/partner';

export const partnerSlice = createSlice({
  name: 'partner',
  initialState: {
    loading: false,
    error: {},
    // partner
    partner: {},
    staffDropList: [],
    partnerDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create partner details
    [createPartner.pending]: (state) => {
      state.loading = true;
    },
    [createPartner.fulfilled]: (state, action) => {
      console.log('Action Payload:', action.payload);
      const jsonState = covertToJSON(state)?.partner?.partners;
      console.log('JSON State :', jsonState);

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
  },
});

export const { clearStaffError } = partnerSlice.actions;

export default partnerSlice.reducer;
