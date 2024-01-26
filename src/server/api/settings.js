import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getAllSettings = createAsyncThunk(
  'Sale/list',
  async ({ page, search, limit, dispatch }) => {
    try {
      const response = await get(
        `/settings/all?page=${page && page}&search=${search && search}&limit=${limit && limit}`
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
