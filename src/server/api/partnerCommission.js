import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createPartnerCommission = createAsyncThunk(
  'partner-commission/create',
  async ({ state, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/partner-commission/admin/new`;
      const response = await post(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(
          activeSnack({ type: 'success', message: 'partner-commission created successfully' })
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

export const getAllPartnerCommission = createAsyncThunk(
  'partner-commission/list',
  async ({ page, search, dispatch, limit }) => {
    try {
      const URL = `/partner-commission/admin/all?page=${page && page}&search=${
        search && search
      }&limit=${limit && limit}`;

      const URL_DROPDOWN = `/partner-commission/admin/all`;

      const response = await get(page ? URL : URL_DROPDOWN);
      console.log(response);
      if (response) {
        return {
          // response,
          countries: response?.countries,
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

export const getPartnerCommissionDetails = createAsyncThunk(
  'partner-commission/single',
  async ({ partnerCommissionId, dispatch }) => {
    try {
      console.log('ID:', partnerCommissionId);
      const response = await get(`/partner-commission/admin/${partnerCommissionId}`);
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

export const updatePartnerCommissionDetails = createAsyncThunk(
  'partner-commission/update',
  async ({ state, partnerCommissionId, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/partner-commission/admin/${partnerCommissionId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        // if (navigate) {
        //   navigate();
        // }
        dispatch(
          activeSnack({ type: 'success', message: 'partner-commission updated Successfully' })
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

export const deletePartnerCommission = createAsyncThunk(
  'partner-commission/delete',
  async ({ partnerCommissionId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/partner-commission/admin/${partnerCommissionId}/`);
      if (response) {
        handleCloseDeleteDialog();
        dispatch(
          activeSnack({ type: 'success', message: 'Partner Commission deleted Successfully' })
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
