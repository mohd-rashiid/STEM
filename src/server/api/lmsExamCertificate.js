import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createLmsExamCertificate = createAsyncThunk(
  'certificate/create',
  async ({ dispatch }) => {
    try {
      const URL = `/student-certificate/admin/new`;
      const response = await post(URL);
      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Certificate Created successfully!!' }));
        return response;
      }
      return '';
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllLmsExamCertificate = createAsyncThunk(
  'certificate/list',
  async ({ page, search, limit,dispatch }) => {
    try {
      const URL = `/student-certificate/admin/all?page=${page || 1}&search=${search || ''}&limit=${
        limit || 10
      }`;

      const URL_DROPDOWN = `/school-course/admin/all?search=${search && search}`;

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

export const getLmsExamCertificateDetails = createAsyncThunk(
  'certificate/single',
  async ({ LmsExamCertificateId, dispatch }) => {
    try {
      const response = await get(`/student-certificate/admin/${LmsExamCertificateId}`);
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

export const updateLmsExamCertificateDetails = createAsyncThunk(
  'certificate/update',
  async ({ state, LmsExamCertificateId, dispatch, navigate, handleClose }) => {
    try {
      const URL = `/student-certificate/admin/${LmsExamCertificateId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        if (navigate) {
          navigate();
        }
        dispatch(
          activeSnack({ type: 'success', message: 'Certificate updated Successfully' })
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

export const deleteLmsExamCertificate = createAsyncThunk(
  'certificate/delete',
  async ({ LmsExamCertificateId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/student-certificate/admin/${LmsExamCertificateId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(
          activeSnack({ type: 'success', message: 'Certificate deleted Successfully' })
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
