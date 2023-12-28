import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createSchoolDivision = createAsyncThunk(
  'school-division/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/school-division/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(
          getAllSchoolDivision({
            page: 1,
            search: '',
            dispatch,
            limit: 10,
            partner: '',
            lab_model: '',
          })
        );
        dispatch(
          activeSnack({ type: 'success', message: 'School-division Item created successfully' })
        );
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllSchoolDivision = createAsyncThunk(
  'school-division/list',
  async ({ page, search, dispatch, limit, partner, lab_model }) => {
    try {
      const URL = `/school-division/admin/all?page=${page && page}&search=${
        search && search
      }&limit=${limit && limit}&partner=${partner ?? ''}&lab_model=${lab_model || ''}`;

      const URL_DROPDOWN = `/school-division/admin/all`;

      const response = await get(page ? URL : URL_DROPDOWN);
      console.log(response);
      if (response) {
        return {
          // response,
          // eslint-disable-next-line no-undef
          schoolDivisions: response?.schoolDivisions,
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

export const getSchoolDivisionDetails = createAsyncThunk(
  'school-division/single',
  async ({ schoolDivisionId, dispatch }) => {
    try {
      const response = await get(`/school-division/admin/${schoolDivisionId}/`);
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

export const updateSchoolDivisionDetails = createAsyncThunk(
  'school-division/update',
  async ({ state, schoolDivisionId, dispatch, navigate, handleClose }) => {
    try {
      const URL = `/school-division/admin/${schoolDivisionId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        if (navigate) {
          navigate();
        }
        dispatch(
          activeSnack({ type: 'success', message: 'School-division Item updated Successfully' })
        );
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteSchoolDivision = createAsyncThunk(
  'school-division/delete',
  async ({ schoolDivisionId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/school-division/admin/${schoolDivisionId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(
          activeSnack({ type: 'success', message: 'School-division Item deleted Successfully' })
        );
        return response?._id;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
