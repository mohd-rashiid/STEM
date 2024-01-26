import { createSlice } from '@reduxjs/toolkit';

// import { covertToJSON } from '../../utils/stateToJson';
import {
  
  getAllSettings,
 
} from '../api/settings';

export const settings = createSlice({
  name: 'settings',
  initialState: {
    loading: false,
    error: {},
    // settings
    settings: {},
    staffDropList: [],
    settingsDetails: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {


    // get all settings
    [getAllSettings.pending]: (state) => {
      state.loading = true;
    },
    [getAllSettings.fulfilled]: (state, action) => {
      state.loading = false;
      state.settings = action.payload;
      state.error = {};
    },
    [getAllSettings.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

   
   
  },
});

export const { clearStaffError } = settings.actions;

export default settings.reducer;
