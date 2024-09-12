import { createAsyncThunk } from '@reduxjs/toolkit';

import { get } from './http';
import { activeSnack } from '../store/common';


export const getAllRegistrations = createAsyncThunk(
    'registrations/list',
    async ({ page, limit, search, dispatch,paymentType,otherproductId,country,state,district,dateFrom,dateTo }) => {
      try {

        const response = await get(
          `registration/admin/all?page=${page ?? 1}&search=${search ?? ''}&limit=${
            limit ?? 5
          }&other_product=${otherproductId || ''}&payment_type=${paymentType || ''}&country=${country || ''}&state=${state || ''}&district=${district || ''}&dateFrom=${dateFrom || ''}&dateTo=${dateTo || ''}`
        );
        console.log('all registration respons', response);
  
        return response;
      } catch (error) {
        dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
        throw error?.response?.data?.message;
      }
    }
  );



  export const RegistrationSingleview = createAsyncThunk(
    'registration/singleview',
    async ({ regstrationId,dispatch }) => {
      try {

        const response = await get(
          `registration/admin${regstrationId}`
        );
        console.log('all respons', response);
  
        return response;
      } catch (error) {
        dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
        throw error?.response?.data?.message;
      }
    }
  );
  