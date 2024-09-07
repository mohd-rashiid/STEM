import { createAsyncThunk } from '@reduxjs/toolkit';

import { get, post } from './http';
import { activeSnack } from '../store/common';

export const getallotherproductpublic = createAsyncThunk(
  'otherproduct/list',
  async ({ title, dispatch }) => {
   
    
    try {
      const URL = `/other-product/public/${title}`;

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
  }
);

export const registerotherproduct = createAsyncThunk(
   'otherproduct/register',
  async ({ state, reset, setmodalopen, dispatch }) => {
    try {
      const URL = `/registration/public/new`;

      console.log('formdatas', state);

      const response = await post(URL, state);

      console.log('response', response);

      if (response) {
        reset();
        setmodalopen(true)

        return response;
      }
      return dispatch('something went wrong', { variant: 'error' });
    } catch (error) {
      dispatch(error?.response?.data?.message, { variant: 'error' });
      throw error?.response?.data?.message;
    }
  }
);
