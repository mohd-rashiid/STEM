import { createAsyncThunk } from '@reduxjs/toolkit';

import { paths } from 'src/routes/routes/paths';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const getAllMemberRoleList = createAsyncThunk(
  'MemberRole/list',
  async ({ page, sort, date, limit, search, dispatch }) => {
    try {
      const response = await get(
        `/member-role/admin/all?page=${page && page}&search=${search && search}&limit=${
          limit || 5
        }&dateFrom=${date?.from || ''}&dateTo=${date?.to || ''}&sort=${sort || ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
export const createMemberRole = createAsyncThunk(
  'MemberRole/create',
  async ({ state, dispatch, navigate }) => {
    try {
      const URL = `/member-role/admin/new`;
      const response = await post(URL, state);
      if (response) {
        // const credentials = {
        //   page: 1,
        //   limit: sessionStorage.getItem(`rowsPerPage_admin-course`),
        //   search: '',
        // };
        // dispatch(getAllCoursesList(credentials));
        navigate(paths?.dashboard?.memberRoles);
        dispatch(activeSnack({ type: 'success', message: 'Member Role created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getMemberRoleDetails = createAsyncThunk(
  'MemberRole/single',
  async ({ memberRoleId, dispatch }) => {
    try {
      const response = await get(`/member-role/admin/${memberRoleId}`);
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

export const updateMemberRoleDetails = createAsyncThunk(
  'MemberRole/update',
  async ({ state, memberRoleId, dispatch, navigate }) => {
    try {
      console.log('state', state);

      const URL = `/member-role/admin/${memberRoleId}`;

      const response = await put(URL, state);
      if (response) {
        if (navigate) {
          navigate(paths?.dashboard?.memberRoles);
        }
        dispatch(activeSnack({ type: 'success', message: 'Member Role updated Successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteMemberRole = createAsyncThunk(
  'MemberRole/hard/delete',
  async ({ memberRoleId, dispatch }) => {
    try {
      // const response = await del(`/course/admin/${memberRoleId}/`);
      const response = await del(`/member-role/admin/${memberRoleId}/`);
      if (response) {
        dispatch(
          activeSnack({
            type: 'success',
            message: response?.message || 'Member Role deleted successfully!',
          })
        );
        return memberRoleId;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const changeMemberRoleStatus = createAsyncThunk(
  'member/status/update',
  async ({ dispatch, memberRoleId, sort }) => {
    try {
      const URL = `/member-role/admin/active/${memberRoleId}`;
      const response = await post(URL);
      if (response) {
        dispatch(
          getAllMemberRoleList({
            page: sessionStorage.getItem('page-member-role'),
            limit: sessionStorage.getItem(`rowsPerPage_member-role`),
            sort,
            date: '',
            search: '',

            dispatch,
          })
        );
        dispatch(
          activeSnack({ type: 'success', message: 'Member Role Status Updated successfully' })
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
