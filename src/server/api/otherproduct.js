import { createAsyncThunk } from '@reduxjs/toolkit';

import { get, post } from './http';
import { activeSnack } from '../store/common';

export const getallotherproductpublic = createAsyncThunk(
  'otherproduct/show',
  async ({ title, dispatch }) => {
    try {
      const URL = `/other-product/public/${title}`;

      const response = await get(URL);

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

    

      const response = await post(URL, state);

      console.log('response', response);

      if (response) {
        reset();
        setmodalopen(true);

        return response;
      }
      return dispatch('something went wrong', { variant: 'error' });
    } catch (error) {
      dispatch(error?.response?.data?.message, { variant: 'error' });
      throw error?.response?.data?.message;
    }
  }
);


export const getAllOtherProducts = createAsyncThunk(
  'otherproduct/list',
  async ({ page, limit, search, filterValue,category, dispatch }) => {
    try {

    
      
      const response = await get(
        `/other-product/admin/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit ?? 5}&filterValue=${
          filterValue || ''
        }&category=${
          category || ''
        }`
      );
      console.log('all respons',response);
      
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);


export const getAllCounts = createAsyncThunk(
  'otherproduct/count',
  async ({ page, limit, search, filterValue,category, dispatch }) => {
    try {
      const response = await get(
        `/other-product/admin/count/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit ?? 5}&filterValue=${
          filterValue || ''
        }&category=${
          category || ''
        }`
      );
      console.log('response',response);
      
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);


