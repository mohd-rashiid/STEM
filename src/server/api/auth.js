import { createAsyncThunk } from '@reduxjs/toolkit';

import { paths } from 'src/routes/routes/paths';

import { useSetRole, useSetToken } from 'src/hooks/useHandleSessions';

import { get, post } from './http';
import { activeSnack } from '../store/common';

export const passwordReset = createAsyncThunk(
  'auth/password/reset',
  async ({ state, enqueueSnackbar, router, token, type }) => {
    try {
      const response = await post(`password/reset/${token}`, state);

      if (response) {
        enqueueSnackbar('Password Updated Successfully!');
        switch (type) {
          case 'admin':
            return router.push(paths.auth.login);
          case 'partner':
            return router.push(paths.auth.login_partner);
          case 'school':
            return router.push(paths.auth.login_school);

          default:
            router.push(paths.auth.login);
        }
        return response;
      }
      return enqueueSnackbar('something went wrong', { variant: 'error' });
    } catch (error) {
      enqueueSnackbar(error?.response?.data?.message, { variant: 'error' });
      throw error?.response?.data?.message;
    }
  }
);

export const loginApi = createAsyncThunk('auth/login', async ({ state, dispatch, navigate }) => {
  try {
    const response = await post('dashboard/login', state);
    dispatch(activeSnack({ type: 'success', message: 'Successfully Authenticated ' }));
    if (response) {
      useSetToken(response?.token);

      if (response?.role === 'user') {
        navigate(paths.auth.set_role, { replace: true });
      } else {
        useSetRole(response?.role);
        navigate(paths.dashboard.root, { replace: true });
      }
      return response;
    }

    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});

export const logoutApi = createAsyncThunk('auth/logout', async ({ dispatch, navigate }) => {
  try {
    const response = await get('/logout');
    if (response) {
      sessionStorage.clear();
      dispatch(activeSnack({ type: 'success', message: 'logged out successfully' }));
      navigate('/', { replace: true });
      return response;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    sessionStorage.clear();
    navigate('/', { replace: true });
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});

// the following api call are not used

export const registerApi = createAsyncThunk(
  'auth/register',
  async ({ state, dispatch, navigate }) => {
    try {
      const response = await post('/auth/signup', state);

      if (response) {
        dispatch(activeSnack({ type: 'success', message: response.message }));
        navigate(paths.auth.login, { replace: true });
        return response?.user;
      }

      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

// export const getAuthenticatedUserApi = createAsyncThunk('user', async () => {
//   try {
//     const response = await get('/user');
//     // if (response) {
//     return response;
//     // }
//     // return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
//   } catch (error) {
//     // dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
//     throw error?.response?.data?.message;
//   }
// });

export const getAuthenticatedUserApi = createAsyncThunk('user', async ({ dispatch }) => {
  try {
    const response = await get('/user');
    if (response) {
      return response;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});