import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getAllEarning = createAsyncThunk(
  'earning/list',
  async ({ page, sort, date, search, limit, dispatch }) => {
    try {
      const response = await get(
        `/earning/admin/all?page=${page || 1}&search=${search || ''}&limit=${limit || 10}&sort=${
          sort && sort
        }&dateFrom=${date.from}&dateTo=${date.to}`
      );
      console.log(response);
      if (response) {
        return {
          // response,
          earnings: response?.earnings,
          total: response?.total,
          page: response?.page,
        };
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
