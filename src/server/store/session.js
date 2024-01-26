import { createSlice } from '@reduxjs/toolkit';

import { createSession, getAllSessions } from '../api/session';
// import { covertToJSON } from '../../utils/stateToJson';

export const sessionSlice = createSlice({
  name: 'session',
  initialState: {
    loading: false,
    error: {},
    sessions: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create session details
    [createSession.pending]: (state) => {
      state.loading = true;
    },
    [createSession.fulfilled]: (state, action) => {
      // const jsonState = covertToJSON(state)?.labModel;
      // const oldLabModels = jsonState?.labModels;
      // const modifiedLabModelList = {
      //   ...jsonState,
      //   labModels: Array.isArray(oldLabModels)
      //     ? [action.payload, ...oldLabModels]
      //     : [action.payload],
      // };
      state.loading = false;
      state.sessions = action.payload;
      state.error = {};
    },
    [createSession.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all sessions
    [getAllSessions.pending]: (state) => {
      state.loading = true;
    },
    [getAllSessions.fulfilled]: (state, action) => {
      state.loading = false;
      state.sessions = action.payload;
      state.error = {};
    },
    [getAllSessions.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});
export const { clearStaffError } = sessionSlice.actions;

export default sessionSlice.reducer;
