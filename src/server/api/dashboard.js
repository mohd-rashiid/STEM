// eslint-disable-next-line import/no-unresolved
import { createAsyncThunk } from '@reduxjs/toolkit';

import { activeSnack } from 'src/server/store/common';

import { get } from './http';

export const getDashboardDatas = createAsyncThunk('static/dashboard', async ({ dispatch }) => {
  try {
    const response = await get('/static/admin/dashboard/data');
    return {
      response,
    };
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});
