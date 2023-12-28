import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createSchoolClass = createAsyncThunk(
  'school-class/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/school-class/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(
          getAllSchoolClass({
            page: 1,
            search: '',
            dispatch,
            limit: 10,
            partner: '',
            lab_model: '',
          })
        );
        dispatch(
          activeSnack({ type: 'success', message: 'School-class Item created successfully' })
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

export const getAllSchoolClass = createAsyncThunk(
  'school-class/list',
  async ({ page, search, dispatch, limit, partner, lab_model }) => {
    try {
      const URL = `/school-class/admin/all?page=${page && page}&search=${search && search}&limit=${
        limit && limit
      }&partner=${partner ?? ''}&lab_model=${lab_model || ''}`;

      const URL_DROPDOWN = `/school-class/admin/all`;

      const response = await get(page ? URL : URL_DROPDOWN);
      console.log(response);
      if (response) {
        return {
          // response,
          // eslint-disable-next-line no-undef
          schoolClasses: response?.schoolClasss,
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

export const getSchoolClassDetails = createAsyncThunk(
  'school-class/single',
  async ({ schoolClassId, dispatch }) => {
    try {
      const response = await get(`/school-class/admin/${schoolClassId}/`);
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

export const updateSchoolClassDetails = createAsyncThunk(
  'school-class/update',
  async ({ state, schoolClassId, dispatch, navigate, handleClose }) => {
    try {
      const URL = `/school-class/admin/${schoolClassId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        if (navigate) {
          navigate();
        }
        dispatch(
          activeSnack({ type: 'success', message: 'School-class Item updated Successfully' })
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

export const deleteSchoolClass= createAsyncThunk(
  'school-class/delete',
  async ({ schoolClassId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/school-class/admin/${schoolClassId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(
          activeSnack({ type: 'success', message: 'School-class Item deleted Successfully' })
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
