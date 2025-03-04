import { createSlice } from '@reduxjs/toolkit';

import {
  getSettingsDetails,
  getPublicSettingData,
  updateSettingsDetails,
  getPublicSettingDataTax,
} from '../api/settings';

export const settings = createSlice({
  name: 'settings',
  initialState: {
    loading: false,
    error: {},
    staffDropList: [],
    settingsDetails: {},
    settingsDataTax: {},
    publicSettingsDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // get settings details
    [getSettingsDetails.pending]: (state) => {
      state.loading = true;
    },
    [getSettingsDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.settingsDetails = action.payload;
      state.error = {};
    },
    [getSettingsDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update settings details
    [updateSettingsDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateSettingsDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.settingsDetails = action.payload;
      state.error = {};
    },
    [updateSettingsDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get public settings details
    [getPublicSettingData.pending]: (state) => {
      state.loading = true;
    },
    [getPublicSettingData.fulfilled]: (state, action) => {
      state.loading = false;
      state.publicSettingsDetails = action.payload;
      state.error = {};
    },
    [getPublicSettingData.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get public settings for tax
    [getPublicSettingDataTax.pending]: (state) => {
      state.loading = true;
    },
    [getPublicSettingDataTax.fulfilled]: (state, action) => {
      state.loading = false;
      state.settingsDataTax = action.payload;
      state.error = {};
    },
    [getPublicSettingDataTax.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError } = settings.actions;

export default settings.reducer;
