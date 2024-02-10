import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createLmsExamContent = createAsyncThunk(
  'exam/create',
  async ({ dispatch }) => {
    try {
      const URL = `/exam-content/admin/new`;
      const response = await post(URL);
      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Content Created successfully!!' }));
        return response;
      }
      return '';
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllLmsExamContent = createAsyncThunk(
  'exam/list',
  async ({ page, search, limit,exam, shuffle, dispatch }) => {
    try {
      const URL = `/exam-content/admin/all?page=${page || 1}&search=${search || ''}&limit=${
        limit || 10
      }&exam=${exam ?? ''}&shuffle=${shuffle ?? false}`;

      const URL_DROPDOWN = `/exam-content/admin/all?search=${search && search}`;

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

export const getLmsExamContentDetails = createAsyncThunk(
  'exam/single',
  async ({ LmsExamContentId, dispatch }) => {
    try {
      const response = await get(`/exam-content/admin/${LmsExamContentId}`);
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

export const updateLmsExamContentDetails = createAsyncThunk(
  'exam/update',
  async ({ state, LmsExamContentId, dispatch, navigate, handleClose }) => {
    try {
      const URL = `/exam-content/admin/${LmsExamContentId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        if (navigate) {
          navigate();
        }
        dispatch(
          activeSnack({ type: 'success', message: 'Content updated Successfully' })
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

export const deleteLmsExamContent = createAsyncThunk(
  'exame/delete',
  async ({ LmsExamContentId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/exam-content/admin/${LmsExamContentId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(
          activeSnack({ type: 'success', message: 'Content deleted Successfully' })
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
