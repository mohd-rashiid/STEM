import { createAsyncThunk } from '@reduxjs/toolkit';

import { get, post } from './http';
import { activeSnack } from '../store/common';

export const getAllClasses = createAsyncThunk(
  'class/school-user/all',
  async ({ page, search, limit, labModel, dispatch }) => {
    try {
      const response = await get(
        `/class/all?lab_model=${labModel || ''}&page=${page || 1}&search=${search || ''}&limit=${
          limit || 10
        }`
      );
      if (response) {
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
export const getClasses = createAsyncThunk(
  'class/school-user/all',
  async ({ page, search, limit, labModel, session, dispatch }) => {
    try {
      const response = await get(
        `/class/school-user/all?lab_model=${labModel || ''}&session=${session || ''}&page=${
          page || 1
        }&search=${search || ''}&limit=${limit || 10}`
      );
      if (response) {
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const createClass = createAsyncThunk(
  'school-class/school-user/new',
  async ({ state, dispatch }) => {
    try {
      const URL = `/school-class/school-user/new`;
      const response = await post(URL, state);
      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'class updated successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
