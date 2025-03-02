import { createAsyncThunk } from '@reduxjs/toolkit';

import { paths } from 'src/routes/routes/paths';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const getAllCourses = createAsyncThunk(
  'Courses/list',
  async ({ page, limit, search, school, sort, labModel, dispatch }) => {
    try {
      const response = await get(
        `/course/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit ?? 5}&sort=${
          sort || ''
        }&school=${school || ''}&lab_model=${labModel ?? ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllCoursesList = createAsyncThunk(
  'Courses/list',
  async ({ page, sort, date, limit, search, school, lab_model, classID, dispatch }) => {
    try {
      const response = await get(
        `/course/admin/all?page=${page && page}&search=${search && search}&limit=${
          limit || 5
        }&school=${school || ''}&lab_model=${lab_model || ''}&class=${classID || ''}&dateFrom=${
          date?.from || ''
        }&dateTo=${date?.to || ''}&sort=${sort || ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
export const createCourse = createAsyncThunk(
  'course/create',
  async ({ state, dispatch, navigate }) => {
    try {
      const URL = `/course/admin/new`;
      const response = await post(URL, state);
      if (response) {
        // const credentials = {
        //   page: 1,
        //   limit: sessionStorage.getItem(`rowsPerPage_admin-course`),
        //   search: '',
        // };
        // dispatch(getAllCoursesList(credentials));
        navigate(paths?.dashboard?.course);
        dispatch(activeSnack({ type: 'success', message: 'Course created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getCourseDetails = createAsyncThunk(
  'course/single',
  async ({ CourseId, dispatch }) => {
    try {
      const response = await get(`/course/admin/${CourseId}`);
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

export const updateCourseDetails = createAsyncThunk(
  'course/update',
  async ({ state, CourseId, dispatch, navigate }) => {
    try {
      const URL = `/course/admin/${CourseId}`;

      const response = await put(URL, state);
      if (response) {
        if (navigate) {
          navigate(paths?.dashboard?.course);
        }

        dispatch(activeSnack({ type: 'success', message: 'Course updated Successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteCourse = createAsyncThunk('course/delete', async ({ CourseId, dispatch }) => {
  try {
    // const response = await del(`/course/admin/${CourseId}/`);
    const response = await del(`/course/admin/delete/${CourseId}/`);
    if (response) {
      dispatch(activeSnack({ type: 'success', message: response?.message }));
      return CourseId;
    }
    return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
  } catch (error) {
    dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
    throw error?.response?.data?.message;
  }
});

export const hardDeleteCourse = createAsyncThunk(
  'course/hard/delete',
  async ({ CourseId, dispatch }) => {
    try {
      // const response = await del(`/course/admin/${CourseId}/`);
      const response = await del(`/course/admin/${CourseId}/`);
      if (response) {
        dispatch(
          activeSnack({
            type: 'success',
            message: response?.message || 'Course deleted successfully!',
          })
        );
        return CourseId;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

// public
export const getAllPublicCourses = createAsyncThunk(
  'Courses/list',
  async ({
    page,
    limit,
    search,
    labModel,
    courseCategory,
    currentClass,
    dispatch,
    filterValue,
  }) => {
    console.log('filter value', filterValue);

    try {
      const response = await get(
        `/course/all?page=${page && page}&search=${search && search}&limit=${
          limit && limit
        }&lab_model=${labModel || ''}&class=${currentClass || ''}&filterValue=${filterValue || ''}&categories=${courseCategory || ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

// Coure Categories

export const getAllCoursesCategories = createAsyncThunk(
  'Courses/categories',
  async ({ page, limit, search, labModel, currentClass, dispatch }) => {
    try {
      const response = await get(
        `/course-category/all?page=${page && page}&search=${search && search}&limit=${
          limit && limit
        }&lab_model=${labModel || ''}&class=${currentClass || ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getPublicCourseDetails = createAsyncThunk(
  'Courses/view',
  async ({ courseId, dispatch }) => {
    try {
      const response = await get(`/course/${courseId}`);
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
export const getPublicCourseDetailsbyTitle = createAsyncThunk(
  'Courses/view-title',
  async ({ title, dispatch }) => {
    try {
      const response = await get(`/course/title/${title}`);
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllPreivewContents = createAsyncThunk(
  'Course/preveiw-Contents',
  async ({ courseId, dispatch }) => {
    try {
      const response = await get(`/content/preview/all?course=${courseId}`);
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllbillingAddress = createAsyncThunk(
  'Course/billing-addresses',
  async ({ dispatch }) => {
    try {
      const response = await get(`/billing-address/me`);
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const createBillingAddress = createAsyncThunk(
  'billing-address/create',
  async ({ state, dispatch, handleModalClose }) => {
    try {
      const URL = `/billing-address/user/new`;
      const response = await post(URL, state);
      if (response) {
        if (handleModalClose) {
          handleModalClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Address created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const updateBillingAddress = createAsyncThunk(
  'billingAddress/update',
  async ({ state, dispatch, handleModalClose, addressId }) => {
    try {
      const URL = `/billing-address/user/${addressId}`;

      const response = await put(URL, state);
      if (response) {
        handleModalClose();
        dispatch(activeSnack({ type: 'success', message: 'Billing address updated successfully' }));
        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteBlillingAddress = createAsyncThunk(
  'address/delete',
  async ({ addressId, dispatch }) => {
    try {
      const response = await del(`/billing-address/user/${addressId}/`);
      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Address deleted successfully' }));
        return response?._id;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

// course category

export const getAllCourseCategoryList = createAsyncThunk(
  'Course/category/list',
  async ({ page, limit, search, dispatch, tab }) => {
    try {
      const response = await get(
        `/course-category/admin/all?page=${page && page}&search=${search && search}&limit=${
          limit || 5
        }&is_active=${tab === 'PUBLISHED'}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const createCourseCategory = createAsyncThunk(
  'course-category/create',
  async ({ state, dispatch, handleClose }) => {
    try {
      const URL = `/course-category/admin/new`;
      const response = await post(URL, state);
      if (response) {
        if (handleClose) {
          handleClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Category created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const updateCourseCategory = createAsyncThunk(
  'course-category/update',
  async ({ state, dispatch, handleClose, categoryId }) => {
    try {
      const URL = `/course-category/admin/${categoryId}`;
      const response = await put(URL, state);
      if (response) {
        if (handleClose) {
          handleClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Category Updated successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const updateCourseCategoryStatus = createAsyncThunk(
  'course-category/status/update',
  async ({ state, dispatch, categoryId }) => {
    try {
      const URL = `/course-category/admin/active/${categoryId}`;
      const response = await post(URL, state);
      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Category Status Updated successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteCourseCategory = createAsyncThunk(
  'course-category/delete',
  async ({ state, dispatch, handleModalClose, categoryId }) => {
    try {
      const URL = `/course-category/admin/${categoryId}`;
      const response = await del(URL, state);
      if (response) {
        if (handleModalClose) {
          handleModalClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Category Deleted successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

// course grade
export const getAllCourseGradeList = createAsyncThunk(
  'Course/grade/list',
  async ({ page, limit, search, dispatch, tab }) => {
    try {
      const response = await get(
        `/grade/admin/all?page=${page && page}&search=${search && search}&limit=${limit || 5}&is_active=${tab === 'PUBLISHED'}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const createCourseGrade = createAsyncThunk(
  'course-grade/create',
  async ({ state, dispatch, handleClose }) => {
    try {
      const URL = `/grade/admin/new`;
      const response = await post(URL, state);
      if (response) {
        if (handleClose) {
          handleClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Grade created successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const updateCourseGrade = createAsyncThunk(
  'course-grade/update',
  async ({ state, dispatch, handleClose, gradeId }) => {
    try {
      const URL = `/grade/admin/${gradeId}`;
      const response = await put(URL, state);
      if (response) {
        if (handleClose) {
          handleClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Grade Updated successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const updateCourseGradeStatus = createAsyncThunk(
  'course-grade/status/update',
  async ({ state, dispatch, gradeId }) => {
    try {
      const URL = `/grade/admin/active/${gradeId}`;
      const response = await post(URL, state);
      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Grade Status Updated successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const deleteCourseGrade = createAsyncThunk(
  'course-grade/delete',
  async ({ state, dispatch, handleModalClose, gradeId }) => {
    try {
      const URL = `/grade/admin/${gradeId}`;
      const response = await del(URL, state);
      if (response) {
        if (handleModalClose) {
          handleModalClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Grade Deleted successfully' }));

        return response;
      }
      return dispatch(activeSnack({ type: 'error', message: 'something went wrong' }));
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

// transactions

export const getAllTransactions = createAsyncThunk(
  'transaction/list',
  async ({ page, sort, date, limit, search, dispatch, status, transactionType }) => {
    try {
      const response = await get(
        `/transaction/admin/all?page=${page && page}&search=${search && search}&limit=${
          limit || 5
        }&dateFrom=${date?.from || ''}&dateTo=${date?.to || ''}&sort=${sort || ''}&status=${status || ''}&transaction_type=${transactionType}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);
