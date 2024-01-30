import { createAsyncThunk } from '@reduxjs/toolkit';

import { paths } from 'src/routes/routes/paths';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createSupportMaterial = createAsyncThunk(
  'support-material/create',
  async ({ dispatch, navigate }) => {
    try {
      const URL = `/support-material/admin/new`;
      const response = await post(URL);
      if (response) {
        dispatch(
          activeSnack({ type: 'success', message: 'School-course Item created successfully' })
        );
        navigate(paths.dashboard.root);
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllSupportMaterial = createAsyncThunk(
  'support-material/list',
  async ({ page, search, limit, labModelId, dispatch }) => {
    try {
      const URL = `/support-material/admin/all/${labModelId ?? ''}?page=${page ?? 1}&search=${
        search ?? ''
      }&limit=${limit ?? 10}`;

      const URL_DROPDOWN = `/support-material/admin/all?search=${search && search}`;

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

export const getSupportMaterialDetails = createAsyncThunk(
  'support-material/single',
  async ({ materialId, dispatch }) => {
    try {
      const response = await get(`/support-material/admin/${materialId}`);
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

export const updateSupportMaterialDetails = createAsyncThunk(
  'support-material/update',
  async ({ state, schoolCourseId, dispatch, navigate, handleClose }) => {
    try {
      const URL = `/support-material/admin/${schoolCourseId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        if (navigate) {
          navigate();
        }
        dispatch(
          activeSnack({ type: 'success', message: 'School-course Item updated Successfully' })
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

export const deleteSupportMaterial = createAsyncThunk(
  'support-material/delete',
  async ({ schoolCourseId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/support-material/admin/${schoolCourseId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(
          activeSnack({ type: 'success', message: 'School-course Item deleted Successfully' })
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
