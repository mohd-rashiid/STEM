import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getAllCustomFields = createAsyncThunk(
  'customField/list',
  async ({ page, limit, search, dispatch }) => {
    try {
      const response = await get(
        `/custom-field/admin/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit ?? 5}`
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
