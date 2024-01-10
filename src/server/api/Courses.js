import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getAllCourses = createAsyncThunk(
  'Courses/list',
  async ({ page, limit, search, school, sort, dispatch }) => {
    try {
      const response = await get(
        `/course/all?page=${page && page}&search=${search && search}&limit=${limit && limit}&sort=${
          sort && sort
        }&school=${school && school}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
