import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const getAllExams = createAsyncThunk(
  'exam/list',
    
      async ({ page, limit, search, school, course, exam_type,dispatch }) => {
    try {
      const response = await get(
        `/exam/admin/all?page=${page && page}&search=${search && search}&limit=${
          limit && limit
        }&school=${school || ''}&course=${course || ''}&exam_type=${exam_type || ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
export const createExam = createAsyncThunk(
  'exam/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/exam/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(activeSnack({ type: 'success', message: 'Exam created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getExamDetails = createAsyncThunk('exam/single', async ({ ExamId, dispatch }) => {
  try {
    const response = await get(`/exam/admin/${ExamId}`);
    if (response) {
      return response;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});

export const updateExamDetails = createAsyncThunk(
  'exam/update',
  async ({ state, ExamId, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/exam/admin/${ExamId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        handleClear();

        dispatch(activeSnack({ type: 'success', message: 'Exam updated Successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteExam = createAsyncThunk('exam/delete', async ({ ExamId, dispatch }) => {
  try {
    const response = await del(`/exam/admin/${ExamId}/`);
    if (response) {
      dispatch(activeSnack({ type: 'success', message: 'Exam deleted Successfully' }));
      return response?._id;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});
