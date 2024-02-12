import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getExcelDetails = createAsyncThunk(
  'static/excel-download',
  async ({ type, search, lab_model, date, sort, partner, status, dispatch }) => {
    try {
      const response = await get(
        `/static/admin/excel-download/${type}&search=${search || ''}&lab_model=${
          lab_model || ''
        }&dateFrom=${date.from || ''}&dateTo=${date.to || ''}&sort=${sort || ''}&partner=${
          partner || ''
        }&status=${status || ''}`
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
