import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createPartner = createAsyncThunk(
  'school-class/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/school-class/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(activeSnack({ type: 'success', message: 'school-class created successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllClasses = createAsyncThunk(
  'school-class/list',
  async ({ page, search, dispatch, limit, sort }) => {
    try {
      const URL = `/school-class//admin/all?page=${page && page}&search=${search && search}&limit=${
        limit && limit
      }&sort=${sort && sort}`;

      const URL_DROPDOWN = `/school-class//admin/all`;

      const response = await get(page ? URL : URL_DROPDOWN);
      console.log(response);
      if (response) {
        return {
          // response,
          classes: response?.classes,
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
  'school-class/single',
  async ({ partnerId, dispatch }) => {
    try {
      const response = await get(`/school-class/admin/${partnerId}/`);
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
  'school-class/update',
  async ({ state, partnerId, dispatch, navigate }) => {
    try {
      const URL = `/school-class/admin/${partnerId}`;

      const response = await put(URL, state);
      if (response) {
        if (navigate) {
          navigate();
        }
        dispatch(activeSnack({ type: 'success', message: 'school-class updated Successfully' }));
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
  'school-class/delete',
  async ({ partnerId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/school-class/admin/${partnerId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(activeSnack({ type: 'success', message: 'school-class  deleted Successfully' }));
        return response?._id;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
