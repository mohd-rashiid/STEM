import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getExcelDetails = createAsyncThunk(
  'static/excel-download',
  async ({
    module_type,
    sort,
    date,
    search,
    partner,
    partner_type,
    lab_model,
    status,
    type,
    country,
    school,
    classID,
    dispatch,
  }) => {
    try {
      const response = await get(
        `/static/admin/excel-download/${module_type}?sort=${sort || ''}&search=${
          search || ''
        }&lab_model=${lab_model || ''}&dateFrom=${date.from || ''}&dateTo=${
          date.to || ''
        }&partner=${partner || ''}&partner_type=${partner_type || ''}&status=${status || ''}&type=${
          type || ''
        }&country=${country || ''}&school=${school || ''}&class=${classID || ''}`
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
