import { createAsyncThunk } from '@reduxjs/toolkit';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';
import { getCourseDetails } from './courses';

export const createContent = createAsyncThunk(
  'content/create',
  async ({ state, dispatch, handleClose, handleClear, handleToggleCollabse, is_sub_content }) => {
    try {
      const URL = `/content/admin/new`;
      const response = await post(URL, state);
      if (response) {
        if (is_sub_content) {
          handleToggleCollabse();
        }
        handleClose();
        handleClear();
        dispatch(activeSnack({ type: 'success', message: 'Content created successfully' }));
        const credentials = {
          courseId: response?.course,

          dispatch,
        };
        dispatch(getAllBulkContents(credentials));
        dispatch(getCourseDetails(credentials));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
export const getAllContents = createAsyncThunk(
  'session/list',
  async ({ page, search, limit, courseId, school, dispatch, platform_type }) => {
    try {
      const response = await get(
        `/content/admin/all?page=${page && page}&search=${search && search}&limit=${
          limit || 5
        }&course=${courseId ?? ''}&school=${school || ''}`
      );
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

export const getAllBulkContents = createAsyncThunk(
  'content-bulk/list',
  async (
    { page, search, limit, courseId, school },
    { dispatch } // ✅ properly extract dispatch
  ) => {
    try {
      const queryParams = new URLSearchParams();

      if (page) queryParams.append('page', page);
      if (search) queryParams.append('search', search);
      queryParams.append('limit', limit || 5);
      if (courseId) queryParams.append('course', courseId);
      if (school) queryParams.append('school', school);

      const response = await get(`/content/admin/bulk/all?${queryParams.toString()}`);

      if (response) {
        return response;
      }

      dispatch(
        activeSnack({
          type: 'error',
          message: 'Something went wrong',
        })
      );

      throw new Error('Something went wrong');
    } catch (error) {
      dispatch(
        activeSnack({
          type: 'error',
          message: error?.response?.data?.message || 'Failed to fetch bulk contents',
        })
      );
      throw error?.response?.data?.message || error.message;
    }
  }
);

export const getContentDetails = createAsyncThunk(
  'course-content/single',
  async ({ contentId, dispatch }) => {
    try {
      const response = await get(`/content/admin/${contentId}`);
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

export const updateContentDetails = createAsyncThunk(
  'content/update',
  async ({ state, ContentId, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/content/admin/${ContentId}`;

      const response = await put(URL, state);
      if (response) {
        if (handleClose) {
          handleClose();
        }
        if (handleClear) {
          handleClear();
        }
        const credentials = {
          courseId: response?.course,

          dispatch,
        };

        dispatch(activeSnack({ type: 'success', message: 'Content updated Successfully' }));
        dispatch(getAllBulkContents(credentials));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteContent = createAsyncThunk('content/delete', async ({ ContentId, dispatch }) => {
  try {
    const response = await del(`/content/admin/${ContentId}/`);
    if (response) {
      const credentials = {
        courseId: response?.course,
        dispatch,
      };
      dispatch(getAllBulkContents(credentials));
      dispatch(activeSnack({ type: 'success', message: 'Content deleted Successfully' }));
      return response?._id;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});

export const softDeleteContent = createAsyncThunk(
  'content/soft/delete',

  async ({ ContentId, dispatch, courseId }) => {
    try {
      const response = await del(`/content/admin/delete/${ContentId}/`);
      if (response) {
        const credentials = {
          courseId,
          page: 1,
          search: '',
          dispatch,
        };
        dispatch(getAllBulkContents(credentials));
        dispatch(activeSnack({ type: 'success', message: 'Content deleted Successfully' }));
        return response?._id;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

// public

export const getAcademyContentDetails = createAsyncThunk(
  'academy/content/single',
  async ({ contentId, dispatch }) => {
    try {
      const response = await get(`/content/${contentId}`);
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

export const getAcademyCourseContentDetails = createAsyncThunk(
  'academy/course/content/single',
  async ({ contentId, dispatch }) => {
    try {
      const response = await get(`/content/student/${contentId}`);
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

export const getSchoolCourseContentDetails = createAsyncThunk(
  'school/course/content/single',
  async ({ contentId, dispatch }) => {
    try {
      const response = await get(`content/school-user/single/${contentId}`);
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

export const getAcademyContentsByCourse = createAsyncThunk(
  'academy/course/content',
  async ({ page, search, limit, courseId, dispatch }) => {
    try {
      const response = await get(
        `/content/all?page=${page && page}&search=${search && search}&limit=${limit || 5}&course=${
          courseId || ''
        }`
      );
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

export const getCheckCourseEnroll = createAsyncThunk(
  'enroll/check',
  async ({ courseId, dispatch }) => {
    try {
      const response = await get(`/student-course/check/${courseId}`);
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

export const getAcademyCourseContents = createAsyncThunk(
  'academy/content/course',
  async ({ page, search, limit, courseId, dispatch }) => {
    try {
      const response = await get(
        `/content/public/all?page=${page && page}&search=${search && search}&limit=${limit || 5}&course=${
          courseId || ''
        }`
      );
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

export const getallContentsWithsubcontents = createAsyncThunk(
  'academy/contents/course',
  async ({ page, limit, dispatch, courseId }) => {
    try {
      const response = await get(
        `/content/student/sub-content/all?page=${page}&limit=${limit}&course=${courseId}`
      );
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

export const getallContentsWithsubcontentsSchool = createAsyncThunk(
  'school/contents/course',
  async ({ page, limit, courseId, dispatch }) => {
    try {
      const response = await get(
        `/content/school-user/sub-content/all?page=${page}&limit=${limit}&course=${courseId}`
      );
      return response; // Return the actual data
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error;
    }
  }
);
