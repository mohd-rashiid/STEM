import { createAsyncThunk } from '@reduxjs/toolkit';

// import { paths } from 'src/routes/routes/paths';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const getAllMemberList = createAsyncThunk(
  'Member/list',
  async ({ page, sort, date, limit, search, dispatch }) => {
    try {
      const response = await get(
        `/member/admin/all?page=${page && page}&search=${search && search}&limit=${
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
export const createMember = createAsyncThunk(
  'Member/create',
  async ({ state, dispatch, sort, handleClear, handleClose }) => {
    try {
      const URL = `/member/admin/new`;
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
          getAllMemberList({
            page: sessionStorage.getItem('page-member'),
            limit: sessionStorage.getItem(`rowsPerPage_member`),
            sort,
            date: '',
            search: '',

            dispatch,
          })
        );
        // navigate(paths?.dashboard?.members);
        dispatch(activeSnack({ type: 'success', message: 'Member created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getMemberDetails = createAsyncThunk(
  'Member/single',
  async ({ memberId, dispatch }) => {
    try {
      const response = await get(`/member/admin/${memberId}`);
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

export const updateMemberDetails = createAsyncThunk(
  'Member/update',
  async ({ state, memberId, dispatch, sort, handleClose, handleClear }) => {
    try {
      console.log('state', state);

      const URL = `/member/admin/${memberId}`;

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
          getAllMemberList({
            page: sessionStorage.getItem('page-member'),
            limit: sessionStorage.getItem(`rowsPerPage_member`),
            sort,
            date: '',
            search: '',

            dispatch,
          })
        );
        // if (navigate) {
        //   navigate(paths?.dashboard?.course);
        // }
        dispatch(activeSnack({ type: 'success', message: 'Member updated Successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteMember = createAsyncThunk(
  'Member/delete',
  async ({ memberId, dispatch, handleCloseDeleteDialog }) => {
    try {
      const response = await del(`/member/admin/delete/${memberId}/`);
      if (response) {
        if (handleCloseDeleteDialog) {
          handleCloseDeleteDialog();
        }
        dispatch(activeSnack({ type: 'success', message: response?.message }));
        return memberId;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const updateMemberStatus = createAsyncThunk(
  'member/status/update',
  async ({ state, dispatch, memberId }) => {
    try {
      const URL = `/member/admin/active/${memberId}`;
      const response = await post(URL, state);
      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Member Status Updated successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const checkMemberEmailValid = createAsyncThunk(
  'member/check/email',
  async ({ state, dispatch }) => {
    try {
      const URL = `/member/admin/check/email/`;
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
export const changeMemberStatus = createAsyncThunk(
  'member/status/update',
  async ({ dispatch, memberId, sort }) => {
    try {
      const URL = `/member/admin/active/${memberId}`;
      const response = await post(URL);
      if (response) {
        dispatch(
          getAllMemberList({
            page: sessionStorage.getItem('page-member'),
            limit: sessionStorage.getItem(`rowsPerPage_member`),
            sort,
            date: '',
            search: '',

            dispatch,
          })
        );
        dispatch(activeSnack({ type: 'success', message: 'Member Status Updated successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
