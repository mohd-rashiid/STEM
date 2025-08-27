import { createAsyncThunk } from '@reduxjs/toolkit';

// import { paths } from 'src/routes/routes/paths';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const getAllLearningCenterList = createAsyncThunk(
  'learning-center/list',
  async ({ page, sort, date, limit, search, dispatch }) => {
    try {
      const response = await get(
        `/learning-center/admin/all?page=${page && page}&search=${search && search}&limit=${
          limit || 10
        }&dateFrom=${date?.from || ''}&dateTo=${date?.to || ''}&sort=${sort || ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
export const createLerningCenter = createAsyncThunk(
  'learning-center/create',
  async ({ state, dispatch, sort, handleClear, handleClose }) => {
    try {
      const URL = `/learning-center/admin/new`;
      const response = await post(URL, state);
      if (response) {
        console.log(response);
        if (handleClear) {
          handleClear();
        }
        if (handleClose) {
          handleClose();
        }
        dispatch(
          getAllLearningCenterList({
            page: sessionStorage.getItem('page-learing-center'),
            limit: sessionStorage.getItem(`rowsPerPage_learing-center`),
            sort,
            date: '',
            search: '',

            dispatch,
          })
        );
        // navigate(paths?.dashboard?.members);
        dispatch(activeSnack({ type: 'success', message: 'Learning Center created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getLearningCenterDetails = createAsyncThunk(
  'Learning Center/single',
  async ({ learningCenterId, dispatch }) => {
    try {
      const response = await get(`/learning-center/admin/${learningCenterId}`);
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

export const updateLearningCenterDetails = createAsyncThunk(
  'learning-center/update',
  async ({ state, learningCenterId, dispatch, sort, handleClose, handleClear }) => {
    try {
      console.log('state', state);

      const URL = `/learning-center/admin/${learningCenterId}`;

      const response = await put(URL, state);
      if (response) {
        if (handleClear) {
          handleClear();
        }
        if (handleClose) {
          handleClose();
        }
        if (handleClear) {
          handleClear();
        }
        if (handleClose) {
          handleClose();
        }
        dispatch(
          getAllLearningCenterList({
            page: sessionStorage.getItem('page-learing-center'),
            limit: sessionStorage.getItem(`rowsPerPage_learing-center`),
            sort,
            date: '',
            search: '',

            dispatch,
          })
        );
        // if (navigate) {
        //   navigate(paths?.dashboard?.course);
        // }
        dispatch(activeSnack({ type: 'success', message: 'Learning Center updated Successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteLerningCenter = createAsyncThunk(
  'learning-center/delete',
  async ({ learningCenterId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/learning-center/admin/delete/${learningCenterId}/`);
      if (response) {
        if (handleCloseDeleteDialog) {
          handleCloseDeleteDialog();
        }
        dispatch(activeSnack({ type: 'success', message: response?.message }));
        return learningCenterId;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const updateLearningCenterStatus = createAsyncThunk(
  'learning-center/status/update',
  async ({ state, dispatch, learningCenterId }) => {
    try {
      const URL = `/learning-center/admin/active/${learningCenterId}`;
      const response = await post(URL, state);
      if (response) {
        dispatch(
          activeSnack({ type: 'success', message: 'Learning Center Status Updated successfully' })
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

export const checkLearningCenterEmailValid = createAsyncThunk(
  'learning-center/check/email',
  async ({ state, dispatch }) => {
    try {
      const URL = `/learning-center/admin/check/email/`;
      const response = await post(URL, state);
      if (response) {
        // dispatch(activeSnack({ type: 'success', message: 'Category created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
export const changeLearningCenterStatus = createAsyncThunk(
  'learning-center/status/update',
  async ({ dispatch, learningCenterId, sort }) => {
    try {
      const URL = `/learning-center/admin/active/${learningCenterId}`;
      const response = await post(URL);
      if (response) {
        dispatch(
          getAllLearningCenterList({
            page: sessionStorage.getItem('page-learing-center'),
            limit: sessionStorage.getItem(`rowsPerPage_learing-center`),
            sort,
            date: '',
            search: '',

            dispatch,
          })
        );
        dispatch(
          activeSnack({ type: 'success', message: 'Learning Center Status Updated successfully' })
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
