import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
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


export const getAllCoursesList = createAsyncThunk(
  'Courses/list',
  async ({ page, limit, search, school, sort, dispatch }) => {
    try {
      const response = await get(
        `/course/admin/all?page=${page && page}&search=${search && search}&limit=${limit && limit}&sort=${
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
export const createCourse = createAsyncThunk(
  'course/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/course/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(
          activeSnack({ type: 'success', message: 'Course created successfully' })
        );
        dispatch(
          getAllCoursesList({
            page: 1,
            search: '',
            limit: 10,
            labModelId: '',
            school: '',
            dispatch,
          })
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

export const getCourseDetails = createAsyncThunk(
  'course/single',
  async ({ materialId, dispatch }) => {
    try {
      const response = await get(`/course/admin/${materialId}`);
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

export const updateCourseDetails = createAsyncThunk(
  'course/update',
  async ({ state, courseId, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/course/admin/${courseId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        // if (navigate) {
        //   navigate();
        // }
        dispatch(
          getAllCoursesList({
            page: 1,
            search: '',
            limit: 10,
            labModelId: '',
            school: '',
            dispatch,
          })
        );
        dispatch(
          activeSnack({ type: 'success', message: 'Course updated Successfully' })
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

export const deleteCourse = createAsyncThunk(
  'course/delete',
  async ({ courseId, dispatch }) => {
    try {
      const response = await del(`/course/admin/${courseId}/`);
      if (response) {
        dispatch(
          activeSnack({ type: 'success', message: 'Course deleted Successfully' })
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