import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getClasses = createAsyncThunk(
  'class/school-user/all',
  async ({ page, search, limit, labModel, dispatch }) => {
    try {
      const response = await get(
        `/class/school-user/all?lab_model=${labModel ?? ''}&page=${page ?? 1}&search=${
          search ?? ''
        }&limit=${limit ?? 10}`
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
