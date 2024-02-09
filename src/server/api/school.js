import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const registerSchool = createAsyncThunk(
  'school/register',
  async ({ state, reset, enqueueSnackbar, openDialog }) => {
    try {
      const URL = `/school/register`;
      const response = await post(URL, state);
      if (response) {
        enqueueSnackbar('School Registration Form Submitted Successfully!');
        localStorage.setItem('userRole','school_user')
        reset();
        openDialog();
        return response;
      }
      return enqueueSnackbar('something went wrong', { variant: 'error' });
    } catch (error) {
      enqueueSnackbar(error?.response?.data?.message, { variant: 'error' });
      throw error?.response?.data?.message;
    }
  }
);
export const CheckPartnerCode = createAsyncThunk(
  'partnerCode/check',
  async ({ state }) => {
    try {
      const URL = `/partner-code/verify`;
      const response = await post(URL, state);
      if (response) {
        return response;
      }
      // Handle the case where response is falsy
      // For example, return null or throw an error
      // return null;
      throw new Error('Response is falsy');
    } catch (error) {
      throw error?.response?.data?.message;
    }
  }
);


export const createSchool = createAsyncThunk(
  'school/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/school/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(
          getAllSchool({
            page: 1,
            search: '',
            dispatch,
            limit: 10,
            partner: '',
            lab_model: '',
          })
        );
        dispatch(activeSnack({ type: 'success', message: 'School Item created successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllSchool = createAsyncThunk(
  'school/list',
  async ({ page, search, limit, partner, lab_model, dispatch }) => {
    try {
      const URL = `/school/all?page=${page && page}&search=${search && search}&limit=${
        limit && limit
      }&partner=${partner ?? ''}&lab_model=${lab_model || ''}`;

      const URL_DROPDOWN = `/school/all?search=${search && search}`;

      const response = await get(page ? URL : URL_DROPDOWN);
      console.log(response);
      if (response) {
        return {
          // response,
          schools: response?.schools,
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

export const getSchoolDetails = createAsyncThunk(
  'school/single',
  async ({ schoolId, dispatch }) => {
    try {
      const response = await get(`/school/admin/${schoolId}/`);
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

export const updateSchoolDetails = createAsyncThunk(
  'school/update',
  async ({ state, schoolId, dispatch, navigate, handleNext }) => {
    try {
      const URL = `/school/admin/${schoolId}`;

      const response = await put(URL, state);
      if (response) {
        if (navigate) {
          navigate();
        }
        if (handleNext) {
          handleNext();
        }
        dispatch(activeSnack({ type: 'success', message: 'School Item updated Successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteSchool = createAsyncThunk(
  'school/delete',
  async ({ schoolId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/school/admin/${schoolId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(activeSnack({ type: 'success', message: 'School Item deleted Successfully' }));
        return response?._id;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
