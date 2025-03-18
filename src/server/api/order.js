import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getAllCourseOrders = createAsyncThunk(
  'course-order/list',
  async ({ page, search, date, limit, student, course, dispatch, status }) => {
    try {
      const response = await get(
        `/course-order/admin/all?page=${page ?? 1}&search=${search ?? ''}&limit=${
          limit || 5
        }&student=${student || ''}&course=${course || ''}&dateFrom=${date?.from || ''}&dateTo=${date?.to || ''}&status=${status || ''}`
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

export const getOrderDetails = createAsyncThunk(
  'course-order/details',
  async ({ orderId, dispatch }) => {
    try {
      const response = await get(`/course-order/admin/${orderId}`);
      if (response) {
        // dispatch(activeSnack({ type: 'success', message: 'Settings updated successfully!' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
