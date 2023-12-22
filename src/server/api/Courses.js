import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createPartner = createAsyncThunk(
  'partner/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/partner/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(activeSnack({ type: 'success', message: 'Partner created successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllCourses = createAsyncThunk(
  'Courses/list',
  async ({ page, search, dispatch, limit, sort }) => {
    try {
      const URL = `/course/admin/all?page=${page && page}&search=${search && search}&limit=${
        limit && limit
      }&sort=${sort && sort}`;

      const URL_DROPDOWN = `/course/admin/all`;

      const response = await get(page ? URL : URL_DROPDOWN);
      console.log(response);
      if (response) {
        return {
          // response,
          courses: response?.courses,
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

export const getPartnerDetails = createAsyncThunk(
  'Partner/single',
  async ({ partnerId, dispatch }) => {
    try {
      const response = await get(`/partner/admin/${partnerId}/`);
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

export const updatePartnerDetails = createAsyncThunk(
  'Partner/update',
  async ({ state, partnerId, dispatch, navigate }) => {
    try {
      const URL = `/partner/admin/${partnerId}`;

      const response = await put(URL, state);
      if (response) {
        if (navigate) {
          navigate();
        }
        dispatch(activeSnack({ type: 'success', message: 'partner updated Successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deletePartner = createAsyncThunk(
  'Partner/delete',
  async ({ partnerId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/partner/admin/${partnerId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(activeSnack({ type: 'success', message: 'Partner  deleted Successfully' }));
        return response?._id;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
