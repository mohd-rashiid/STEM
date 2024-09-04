import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getallotherproduct = createAsyncThunk('otherproduct/list', async ({ dispatch }) => {
  try {
    const URL = `/other-product/public`;
    console.log('called');

    const response = await get(URL);

    console.log('all response', response);
    if (response) {
      return response;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});
