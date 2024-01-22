import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createSchoolCourse= createAsyncThunk(
  'school-course/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/school-course/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(
          getAllSchoolCourse({
            page: 1,
            search: '',
            dispatch,
            limit: 10,
            partner: '',
            lab_model: '',
          })
        );
        dispatch(
          activeSnack({ type: 'success', message: 'School-course Item created successfully' })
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

export const getAllSchoolCourse = createAsyncThunk(
  'school-course/list',
  async ({ page, search, dispatch, limit, partner, lab_model }) => {
    try {
      const URL = `/school-course/admin/all?page=${page && page}&search=${search && search}&limit=${
        limit && limit
      }&partner=${partner ?? ''}&lab_model=${lab_model || ''}`;

      const URL_DROPDOWN = `/school-course/admin/all`;

      const response = await get(page ? URL : URL_DROPDOWN);
      // console.log(response);
      if (response) {
        return {
          // response,
          // eslint-disable-next-line no-undef
          schoolCourses: response?.schoolCourses,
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

export const getSchoolCourseDetails = createAsyncThunk(
  'school-course/single',
  async ({ schoolCourseId, dispatch }) => {
    try {
      const response = await get(`/school-course/admin/${schoolCourseId}/`);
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

export const updateSchoolCourseDetails = createAsyncThunk(
  'school-course/update',
  async ({ state, schoolCourseId, dispatch, navigate, handleClose }) => {
    try {
      const URL = `/school-course/admin/${schoolCourseId}`;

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

export const deleteSchoolCourse = createAsyncThunk(
  'school-course/delete',
  async ({ schoolCourseId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/school-course/admin/${schoolCourseId}/`);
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
