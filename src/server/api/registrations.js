import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';

export const getAllRegistrations = createAsyncThunk(
  'registrations/list',
  async ({
    page,
    limit,
    search,
    dispatch,
    paymentType,
    otherproductId,
    partner,
    country,
    state,
    district,
    dateFrom,
    dateTo,
    filterValue,
  }) => {
    try {
      const response = await get(
        `registration/admin/all?page=${page ?? 1}&search=${search ?? ''}&limit=${
          limit ?? 5
        }&other_product=${otherproductId || ''}&partner=${partner || ''}&payment_type=${paymentType || ''}&country=${
          country || ''
        }&state=${state || ''}&district=${district || ''}&dateFrom=${dateFrom || ''}&dateTo=${
          dateTo || ''
        }&filterValue=${filterValue || ''}`
      );

      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getSubpartnerRegistrations = createAsyncThunk(
  'subpartner-registration/list',
  async ({
    page,
    limit,
    search,
    dispatch,
    paymentType,
    otherproductId,
    partner,
    dateFrom,
    dateTo,
    filterValue,
  }) => {
    try {
      const response = await get(
        `registration/v2/sub-partner/all?page=${page ?? 1}&search=${search ?? ''}&limit=${
          limit ?? 5
        }&other_product=${otherproductId || ''}&partner=${partner || ''}&payment_type=${paymentType || ''}&dateFrom=${dateFrom || ''}&dateTo=${
          dateTo || ''
        }&filterValue=${filterValue || ''}`
      );

      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getRegistrationSingleview = createAsyncThunk(
  'registration/singleview',
  async ({ Id, dispatch }) => {
    try {
      const response = await get(`registration/admin/${Id}`);
      console.log('registration datas', response);

      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getRegistrationPaymentCount = createAsyncThunk(
  'registration/payment-count',
  async ({ otherproductId, search, dateFrom, dateTo, partner, dispatch }) => {
    try {
      const response = await get(
        `registration/v2/admin/count/all?search=${search || ''}&other_product=${otherproductId || ''}&dateFrom=${dateFrom || ''}&dateTo=${
          dateTo || ''
        }&partner=${partner || ''}`
      );
      return response;
    } catch (error) {
      dispatch(
        activeSnack({
          type: 'error',
          message: error?.response?.data?.message || 'something went wrong',
        })
      );
      throw error?.response?.data?.message;
    }
  }
);

export const getSubPartnerRegistrationPaymentCount = createAsyncThunk(
  'registration/subPartner-payment-count',
  async ({ otherproductId, search, dateFrom, dateTo, dispatch }) => {
    try {
      const response = await get(
        `registration/v2/sub-partner/count/all?search=${search || ''}&other_product=${otherproductId || ''}&dateFrom=${dateFrom || ''}&dateTo=${
          dateTo || ''
        }`
      );
      return response;
    } catch (error) {
      dispatch(
        activeSnack({
          type: 'error',
          message: error?.response?.data?.message || 'something went wrong',
        })
      );
      throw error?.response?.data?.message;
    }
  }
);

export const downloadRegistrations = createAsyncThunk(
  'registrations/download',
  async ({ search, dispatch, otherproductId, partner, dateFrom, dateTo, filterValue }) => {
    try {
      const response = await get(
        `registration/admin/download/all?search=${search ?? ''}&other_product=${otherproductId || ''}&partner=${partner || ''}&dateFrom=${dateFrom || ''}&dateTo=${dateTo || ''}&filterValue=${filterValue || ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
