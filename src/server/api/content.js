import { createAsyncThunk } from '@reduxjs/toolkit';

import { get, post } from './http';
import { activeSnack } from '../store/common';

export const createContent = createAsyncThunk('session/create', async ({ state, dispatch }) => {
  try {
    const URL = `/content/admin/new`;
    const response = await post(URL, state);
    if (response) {
      dispatch(activeSnack({ type: 'success', message: 'session created successfully' }));
      return response;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});

export const getAllContents = createAsyncThunk(
  'session/list',
  async ({ page, search, limit, courseId, dispatch }) => {
    try {
      const response = await get(
        `/content/admin/all?page=${page && page}&search=${search && search}&limit=${
          limit && limit
        }&course=${courseId || ''}`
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

export const getContentDetails = createAsyncThunk(
  'course-content/single',
  async ({ contentId, dispatch }) => {
    try {
      const response = await get(`/content/admin/${contentId}`);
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

// public

export const getAcademyContentsByCourse = createAsyncThunk(
  'academy/course/content',
  async ({ page, search, limit, courseId, dispatch }) => {
    try {
      const response = await get(
        `/content/all?page=${page && page}&search=${search && search}&limit=${
          limit && limit
        }&course=${courseId || ''}`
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

export const getAcademyContentDetails = createAsyncThunk(
  'academy/content/single',
  async ({ contentId, dispatch }) => {
    try {
      const response = await get(`/content/${contentId}`);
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
