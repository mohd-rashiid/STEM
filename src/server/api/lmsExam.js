import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getAllLmsExam = createAsyncThunk(
  'exam/list',
  async ({ page, search, limit, dispatch }) => {
    try {
      const URL = `/exam/admin/all?page=${page || 1}&search=${search || ''}&limit=${limit || 10}`;

      const URL_DROPDOWN = `/exam/admin/all?search=${search && search}`;

      const response = await get(page ? URL : URL_DROPDOWN);
      // console.log(response);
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

export const getLmsExamDetails = createAsyncThunk(
  'exam/single/view',
  async ({ examId, dispatch }) => {
    try {
      const URL = `/exam/admin/${examId}`;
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

export const getAllLmsExamContent = createAsyncThunk(
  'exam/content/list',
  async ({ page, search, limit, exam, dispatch }) => {
    try {
      const URL = `/exam-content/admin/all?page=${page || 1}&search=${search || ''}&limit=${
        limit || 10
      }&exam=${exam || ''}`;

      const URL_DROPDOWN = `/exam-content/admin/all?search=${search && search}`;

      const response = await get(page ? URL : URL_DROPDOWN);
      // console.log(response);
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
