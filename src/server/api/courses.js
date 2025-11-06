import { createAsyncThunk } from '@reduxjs/toolkit';

import { paths } from 'src/routes/routes/paths';

import { del, get, put, post } from './http';
import { activeSnack } from '../store/common';

export const getAllCourses = createAsyncThunk(
  'Courses/list',
  async ({ page, limit, search, school, sort, labModel, dispatch }) => {
    try {
      const response = await get(
        `/course/all?page=${page ?? 1}&search=${search ?? ''}&limit=${limit ?? 10}&sort=${
          sort || ''
        }&school=${school || ''}`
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
  async (
    {
      page,
      platform,
      date,
      limit,
      search,
      school,
      lab_model,
      classID,
      category,
      grade,
      course_type,
      sort,
    },
    { dispatch } // ✅ added second argument to access dispatch inside thunk
  ) => {
    try {
      const queryParams = new URLSearchParams();

      if (page) queryParams.append('page', page);
      if (search) queryParams.append('search', search);
      queryParams.append('limit', limit || 5);
      if (school) queryParams.append('school', school);
      if (lab_model) queryParams.append('lab_model', lab_model);
      if (classID) queryParams.append('class', classID);
      if (date?.from) queryParams.append('dateFrom', date.from);
      if (date?.to) queryParams.append('dateTo', date.to);
      if (platform) queryParams.append('platform', platform);
      if (category) queryParams.append('categories', category);
      if (grade) queryParams.append('grades', grade);
      if (course_type) queryParams.append('course_type', course_type);
      if (sort) queryParams.append('sort', sort);

      const response = await get(`/course/admin/all?${queryParams.toString()}`);

      return response;
    } catch (error) {
      dispatch(
        activeSnack({
          type: 'error',
          message: error?.response?.data?.message || 'Failed to fetch courses',
        })
      );
      throw error?.response?.data?.message || error.message;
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

  async ({ courseId, dispatch }) => {
    try {
      const response = await get(`/course/admin/${courseId}`);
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
      console.log('state', state);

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
    grade,
    labModel,
    courseCategory,
    currentClass,
    dispatch,
    filterValue,
  }) => {
    try {
      const response = await get(
        `/course/public/all?page=${page && page}&search=${search && search}&grade=${grade && grade}&limit=${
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
export const getPublicCourseDetailsTitle = createAsyncThunk(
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

export const getAllPreviewContents = createAsyncThunk(
  'Course/preview-Contents',
  async ({ courseId, dispatch, platform_type }) => {
    try {
      const response = await get(
        `/content/preview/all?course=${courseId}&platform_type=${platform_type || ''}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const getAllBillingAddress = createAsyncThunk('Course/billing-addresses', async () => {
  try {
    const response = await get(`/billing-address/me`);
    return response;
  } catch (error) {
    throw error?.response?.data?.message;
  }
});

export const createBillingAddress = createAsyncThunk(
  'billing-address/create',
  async ({ state, dispatch, handleModalClose, handleCreateOnline }) => {
    try {
      const URL = `/billing-address/user/new`;
      const response = await post(URL, state);

      if (response) {
        console.log(response);
        if (handleCreateOnline) {
          handleCreateOnline(response);
        }

        if (handleModalClose) {
          handleModalClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Address created successfully' }));

        dispatch(getAllBillingAddress());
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
        console.log(response);

        dispatch(getAllBillingAddress());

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

export const deleteBillingAddress = createAsyncThunk(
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
        }&filterValue=${tab || ''}`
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
  async ({ state, handleClose, categoryId }, { dispatch }) => {
    try {
      const URL = `/course-category/admin/${categoryId}`;
      const response = await put(URL, state);

      if (response) {
        if (handleClose) {
          handleClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Category updated successfully' }));
      }

      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: 'Failed to update category' }));
      throw error;
    }
  }
);

// purchase course
// /course-order/student/base-order/new

export const createBaseOrderPurchase = createAsyncThunk(
  'course-purchase/base-order',
  async ({ state, dispatch }) => {
    try {
      const URL = `/course-order/student/base-order/new`;
      const response = await post(URL, state);

      if (response) {
        console.log(response);
        dispatch(activeSnack({ type: 'success', message: 'purchase course initiated' }));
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
  async ({ state, handleModalClose, categoryId }, { dispatch }) => {
    try {
      const URL = `/course-category/admin/${categoryId}`;
      const response = await del(URL, state);

      if (response) {
        if (handleModalClose) {
          handleModalClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Category deleted successfully' }));
      }

      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: 'Failed to delete category' }));
      throw error;
    }
  }
);

export const updateBaseOrderPurchase = createAsyncThunk(
  'course-purchase/base-order/update',
  async ({ state, dispatch }) => {
    try {
      const URL = `/course-order/student/base/update`;
      const response = await post(URL, state);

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

// course grade
export const getAllCourseGradeList = createAsyncThunk(
  'Course/grade/list',
  async ({ page, limit, search, dispatch, tab }) => {
    try {
      const response = await get(
        `/grade/admin/all?page=${page && page}&search=${search && search}&limit=${limit || 5}&filterValue=${tab}`
      );
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

// course grade public
export const getAllPublicCourseGradeList = createAsyncThunk(
  'Course/grade/list/public',
  async ({ dispatch }) => {
    try {
      const response = await get(`/grade/all`);
      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: error?.response?.data?.message }));
      throw error?.response?.data?.message;
    }
  }
);

export const createCourseGrade = createAsyncThunk(
  'course-grade/create',
  async ({ state, handleClose }, { dispatch }) => {
    try {
      const URL = `/grade/admin/new`;
      const response = await post(URL, state);

      if (response) {
        if (handleClose) {
          handleClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Grade created successfully' }));
      }

      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: 'Failed to create grade' }));
      throw error;
    }
  }
);

export const createRazorpayOrder = createAsyncThunk(
  'course-purchase/razorpay-order',
  async ({ dispatch, type }) => {
    try {
      const URL = `/payment/v2/razorpay`;
      // let response;

      const response = await post(URL, { type });
      // }

      if (response) {
        dispatch(activeSnack({ type: 'success', message: 'Purchase course initiated' }));
        return response;
      }

      dispatch(activeSnack({ type: 'error', message: 'Something went wrong' }));
      throw new Error('Something went wrong');
    } catch (error) {
      const errorMessage = error?.response?.data?.message || 'Unknown error';
      dispatch(activeSnack({ type: 'error', message: errorMessage }));
      throw errorMessage;
    }
  }
);

export const updateCourseGrade = createAsyncThunk(
  'course-grade/update',
  async ({ state, handleClose, gradeId }, { dispatch }) => {
    try {
      const URL = `/grade/admin/${gradeId}`;
      const response = await put(URL, state);

      if (response) {
        if (handleClose) {
          handleClose();
        }
        dispatch(activeSnack({ type: 'success', message: 'Grade updated successfully' }));
      }

      return response;
    } catch (error) {
      dispatch(activeSnack({ type: 'error', message: 'Failed to update grade' }));
      throw error;
    }
  }
);

export const verifyRazorpayOrder = createAsyncThunk(
  'course-purchase/razorpay-order-verify',
  async ({ state, dispatch }) => {
    try {
      const URL = `/payment/razorpay/verify`;
      const response = await post(URL, state);

      if (response) {
        console.log('verify=>', response);

        dispatch(activeSnack({ type: 'success', message: 'purchase course initiated' }));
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

export const updateOrderDetails = createAsyncThunk(
  'course-purchase/razorpay-order-verify',
  async ({ state, dispatch }) => {
    try {
      const URL = `/payment/v2/razorpay/update`;
      const response = await post(URL, state);

      if (response) {
        console.log('update rzpy order api =>', response);
        dispatch(activeSnack({ type: 'success', message: 'purchase course initiated' }));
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
