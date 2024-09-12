import { createSlice } from '@reduxjs/toolkit';

import { getAllRegistrations, RegistrationSingleview } from '../api/registrations';

export const registrationsSlice = createSlice({
  name: 'registrationsSlice',
  initialState: {
    loading: false,
    error: {},
    AllRegistrations: [],
    singleVeiwDatas: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {

      // get all lists into Admin

    [getAllRegistrations.pending]: (state) => {
      state.loading = true;
    },
    [getAllRegistrations.fulfilled]: (state, action) => {
      state.loading = false;
      state.AllRegistrations = action.payload;
    },
    [getAllRegistrations.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

  // single view admin

    [RegistrationSingleview.pending]: (state) => {
      state.loading = true;
    },
    [RegistrationSingleview.fulfilled]: (state, action) => {
      state.loading = false;
      state.singleVeiwDatas = action.payload;
    },
    [RegistrationSingleview.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    
  },
});

export const { clearStaffError } = registrationsSlice.actions;

export default registrationsSlice.reducer;
