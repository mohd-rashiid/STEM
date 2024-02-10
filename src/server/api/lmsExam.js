import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createLmsExam = createAsyncThunk(
  'exam/create',
  async ({ dispatch }) => {
    try {
      const URL = `/exam/admin/new`;
      const response = await post(URL);
      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Exam Created successfully!!' }));
        return response;
      }
      return '';
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllLmsExam = createAsyncThunk(
  'exam/list',
  async ({ page, search, limit,dispatch }) => {
    try {
      const URL = `/exam/admin/all?page=${page || 1}&search=${search || ''}&limit=${
        limit || 10
      }`;

      const URL_DROPDOWN = `/exam/admin/all?search=${search && search}`;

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

export const getLmsExamDetails = createAsyncThunk(
  'exam/single',
  async ({ LmsExamId, dispatch }) => {
    try {
      const response = await get(`/exam/admin/${LmsExamId}`);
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

export const updateLmsExamDetails = createAsyncThunk(
  'exam/update',
  async ({ state, LmsExamId, dispatch, navigate, handleClose }) => {
    try {
      const URL = `/exam/admin/${LmsExamId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        if (navigate) {
          navigate();
        }
        dispatch(
          activeSnack({ type: 'success', message: 'Exam updated Successfully' })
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

export const deleteLmsExam = createAsyncThunk(
  'exame/delete',
  async ({ LmsExamId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/exam/admin/${LmsExamId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(
          activeSnack({ type: 'success', message: 'Exam deleted Successfully' })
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
