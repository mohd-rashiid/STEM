import { createAsyncThunk } from '@reduxjs/toolkit';

// import { paths } from 'src/routes/routes/paths';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const createStudent = createAsyncThunk(
  'student/create',
  async ({ state, setOpenStudentSuccessDialog, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/student/admin/new`;
      const response = await post(URL, state);

      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Student created Successfully' }));
        setOpenStudentSuccessDialog(true);
        handleClose();
        handleClear();

        dispatch(
          getAllStudents({
            page: 1,
            search: '',
            limit: 10,
            school: '',
            student_type: '',
            dispatch,
          })
        );
        return response;
      }

      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      console.log(error);
      throw error?.response?.data?.message;
    }
  }
);

export const getAllStudents = createAsyncThunk(
  'student/list',
  async ({ page, search, date, limit, school, student_type, dispatch }) => {
    try {
      const URL_ALL = `/student/admin/all/?page=${page ?? 1}&search=${search ?? ''}&limit=${
        limit || 5
      }&school=${school || ''}&student_type=${student_type || ''}&dateFrom=${
        date?.from || ''
      }&dateTo=${date?.to || ''}`;
      //
      const response = await get(URL_ALL);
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

export const getAllGradesPublic = createAsyncThunk('grades/list', async ({ search, dispatch }) => {
  try {
    const URL_ALL = `grade/all/?search=${search ?? ''}`;
    //
    const response = await get(URL_ALL);
    // console.log(response);
    if (response) {
      return response;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});

export const createStudentCourse = createAsyncThunk(
  'student/course/create',
  async ({ state, dispatch, setEnrolledModalOpen }) => {
    try {
      const URL = `/student-course/student/new`;
      const response = await post(URL, state);

      if (response) {
        setEnrolledModalOpen(true);
        return response;
      }

      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      console.log(error);
      throw error?.response?.data?.message;
    }
  }
);

export const getStudentDetails = createAsyncThunk(
  'student/single',
  async ({ StudentId, dispatch }) => {
    try {
      const response = await get(`/student/admin/${StudentId}`);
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

export const updateStudentDetails = createAsyncThunk(
  'student/update',
  async ({ state, StudentId, dispatch, handleClose, handleClear }) => {
    try {
      const URL = `/student/admin/${StudentId}`;

      const response = await put(URL, state);
      if (response) {
        handleClose();
        handleClear();
        dispatch(activeSnack({ type: 'success', message: 'Student updated Successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteStudent = createAsyncThunk('student/delete', async ({ StudentId, dispatch }) => {
  try {
    const response = await del(`/student/admin/${StudentId}/`);
    if (response) {
      dispatch(activeSnack({ type: 'success', message: 'Student deleted Successfully' }));
      return response?._id;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});

export const getStudentCourses = createAsyncThunk(
  'student/courses',
  async ({ StudentId, state, dispatch, search, page, limit }) => {
    try {
      const response = await post(
        `/student-course/student/all/?page=${page ?? 1}&search=${search ?? ''}&limit=${limit || 8}`,
        state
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

export const getSchoolStudentCourses = createAsyncThunk(
  'school-student/courses',
  async ({ StudentId, state, dispatch, search, page, limit }) => {
    try {
      const response = await post(
        `/student-course/student/school/all/?page=${page ?? 1}&search=${search ?? ''}&limit=${limit || 8}`,
        state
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
export const createCompletedStudentCourseContent = createAsyncThunk(
  'student/content/complete',
  async ({ state, dispatch, studentCourseId, setIsCompleted }) => {
    try {
      const URL = `/student-course/student/${studentCourseId}`;
      const response = await post(URL, state);

      if (response) {
        console.log('response', response?.course);
        const filterData = {
          course: response?.course,
        };

        // Prepare credentials
        const credentials = {
          search: '',
          page: '',
          limit: '',
          state: { filterData },
        };

        // Dispatch API call to get updated student courses
        dispatch(getStudentCourses(credentials));

        return response;
        // api
      }

      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      console.log(error);
      throw error?.response?.data?.message;
    }
  }
);

export const getCheckIscompleted = createAsyncThunk(
  'iscompleted/check',
  async ({ courseId, contentId, dispatch }) => {
    try {
      const response = await get(`/student-course/content-check/${contentId}/${courseId}`);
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

export const getAllStudentResourses = createAsyncThunk(
  'get/resource',
  async ({ page, search, limit, dispatch }) => {
    try {
      const response = await get(
        `/resources/student/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit || 8}`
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

export const getAllStudentCertificate = createAsyncThunk(
  'get/certificate',
  async ({ page, search, limit, dispatch }) => {
    try {
      const response = await get(
        `/student-certificate/student/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit || 8}`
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

export const getAllStudentCourseOrders = createAsyncThunk(
  'get/course-orders',
  async ({ page, search, limit, dispatch, courseId }) => {
    try {
      const response = await get(
        `/course-order/student/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit || 8},&course=${courseId || ''}`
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
export const getOrderDetails = createAsyncThunk(
  'student/order-deteils',
  async ({ orderId, dispatch, search, page, limit }) => {
    try {
      const response = await get(`/course-order/student/${orderId}`);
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
export const getStudentCoursesForAdmin = createAsyncThunk(
  'admin/student/courses',
  async ({ dispatch, search, page, limit, state }) => {
    try {
      const response = await post(
        `/student-course/admin/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit || 8}`,
        state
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
