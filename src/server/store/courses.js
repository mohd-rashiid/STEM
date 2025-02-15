import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createCourse,
  deleteCourse,
  getAllCourses,
  getCourseDetails,
  hardDeleteCourse,
  getAllCoursesList,
  updateCourseDetails,
  getAllPublicCourses,
  getAllbillingAddress,
  createBillingAddress,
  updateBillingAddress,
  createCourseCategory,
  updateCourseCategory,
  deleteCourseCategory,
  deleteBlillingAddress,
  getAllPreivewContents,
  getPublicCourseDetails,
  getAllCoursesCategories,
  getAllCourseCategoryList,
  updateCourseCategoryStatus,
  getPublicCourseDetailsbyTitle,
} from '../api/courses';

const defaultCourseSearch = {
  search: '',
  // other filters and sorts
};
export const coursesSlice = createSlice({
  name: 'Course',
  initialState: {
    loading: false,
    error: {},
    // partner
    courses: {},
    searchCourse: defaultCourseSearch,
    courseCategories: {},
    previewContents: {},
    course: {},
    billingAddresses: {},
    publicCourseDetails: {},
    staffDropList: [],
    courseDetails: {},
    courseCategory: {},
    courseCategoryLoading: false,
    categoryStatusLoading: false,
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
    searchCourseState: (state, action) => {
      state.searchCourse = action.payload;
    },
    clearSearchCourse: (state) => {
      state.searchCourse.search = '';
    },
  },
  extraReducers: {
    // create billing address
    [createBillingAddress.pending]: (state) => {
      state.loading = true;
    },

    [createBillingAddress.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.contents;
      const newAddressList = jsonState?.billingAddresses;

      const modifiedContentList = {
        ...jsonState,
        contents: Array.isArray(newAddressList)
          ? [action.payload, ...newAddressList]
          : [action.payload],
      };
      state.loading = false;
      // state.contentDetails = action.payload;
      state.billingAddresses = modifiedContentList;
      state.error = {};
    },
    [createBillingAddress.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // update billing address
    [updateBillingAddress.pending]: (state) => {
      state.loading = true;
    },

    [updateBillingAddress.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.billingAddresses;
      const modifiedAddressList = {
        ...jsonState,
        billingAddresses: jsonState.billingAddresses?.map((i) =>
          i._id === action.payload._id ? action?.payload : i
        ),
      };

      state.loading = false;
      // state.contents = modifiedContentList;
      //  state.contentDetails = action.payload;
      state.billingAddresses = modifiedAddressList;
      state.error = {};
    },
    [updateBillingAddress.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete billing address
    [deleteBlillingAddress.pending]: (state) => {
      state.loading = true;
    },

    [deleteBlillingAddress.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.billingAddresses;
      const modifiedAddressList = {
        ...jsonState,
        billingAddresses: jsonState.billingAddresses?.filter(
          (addresses) => addresses._id !== action.payload
        ),
      };
      state.loading = false;
      state.billingAddresses = modifiedAddressList;
      state.error = {};
    },

    [deleteBlillingAddress.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // // get all courses public
    [getAllPublicCourses.pending]: (state) => {
      state.loading = true;
    },
    [getAllPublicCourses.fulfilled]: (state, action) => {
      state.loading = false;
      state.courses = action.payload;
      state.error = {};
    },
    [getAllPublicCourses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // get all billing address
    [getAllbillingAddress.pending]: (state) => {
      state.loading = true;
    },
    [getAllbillingAddress.fulfilled]: (state, action) => {
      state.loading = false;
      state.billingAddresses = action.payload;
      state.error = {};
    },
    [getAllbillingAddress.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all course cateories

    [getAllCoursesCategories.pending]: (state) => {
      state.loading = true;
    },
    [getAllCoursesCategories.fulfilled]: (state, action) => {
      state.loading = false;
      state.courseCategories = action.payload;
      state.error = {};
    },
    [getAllCoursesCategories.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all preview contents

    [getAllPreivewContents.pending]: (state) => {
      state.loading = true;
    },
    [getAllPreivewContents.fulfilled]: (state, action) => {
      state.loading = false;
      state.previewContents = action.payload;
      state.error = {};
    },
    [getAllPreivewContents.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // // get all courses public details
    [getPublicCourseDetails.pending]: (state) => {
      state.loading = true;
    },
    [getPublicCourseDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.publicCourseDetails = action.payload;
      state.error = {};
    },
    [getPublicCourseDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // // get all courses public details by title
    [getPublicCourseDetailsbyTitle.pending]: (state) => {
      state.loading = true;
    },
    [getPublicCourseDetailsbyTitle.fulfilled]: (state, action) => {
      state.loading = false;
      state.publicCourseDetails = action.payload;
      state.error = {};
    },
    [getPublicCourseDetailsbyTitle.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // // get all courses
    [getAllCourses.pending]: (state) => {
      state.loading = true;
    },
    [getAllCourses.fulfilled]: (state, action) => {
      state.loading = false;
      state.courses = action.payload;
      state.error = {};
    },
    [getAllCourses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [getAllCoursesList.pending]: (state) => {
      state.loading = true;
    },
    [getAllCoursesList.fulfilled]: (state, action) => {
      state.loading = false;
      state.course = action.payload;
      state.error = {};
    },
    [getAllCoursesList.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    [createCourse.pending]: (state) => {
      state.loading = true;
    },

    [createCourse.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.course;
      const newCourseList = jsonState?.courses;

      const modifiedCourseList = {
        ...jsonState,
        courses: Array.isArray(newCourseList)
          ? [action.payload, ...newCourseList]
          : [action.payload],
      };
      state.loading = false;
      state.CountryDetails = action.payload;
      state.course = modifiedCourseList;
      state.error = {};
    },
    [createCourse.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single course details
    [getCourseDetails.pending]: (state) => {
      state.loading = true;
    },
    [getCourseDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.courseDetails = action.payload;
      state.error = {};
    },
    [getCourseDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update course details
    [updateCourseDetails.pending]: (state) => {
      state.loading = true;
    },

    [updateCourseDetails.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.course;
      const modifiedCourseList = {
        ...jsonState,
        courses: jsonState.courses?.map((i) =>
          i._id === action.payload._id ? action?.payload : i
        ),
      };

      state.loading = false;
      // state.course = modifiedCourseList;
      state.courseDetails = action.payload;
      state.course = modifiedCourseList;
      state.error = {};
    },
    [updateCourseDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete course
    [deleteCourse.pending]: (state) => {
      state.loading = true;
    },

    [deleteCourse.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.course;
      const modifiedCourseList = {
        ...jsonState,
        courses: jsonState.courses?.filter((course) => course._id !== action.payload),
      };
      state.loading = false;
      state.course = modifiedCourseList;
      state.error = {};
    },
    [deleteCourse.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [hardDeleteCourse.pending]: (state) => {
      state.loading = true;
    },

    [hardDeleteCourse.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.course;
      const modifiedCourseList = {
        ...jsonState,
        courses: jsonState.courses?.filter((course) => course._id !== action.payload),
      };
      state.loading = false;
      state.course = modifiedCourseList;
      state.error = {};
    },
    [hardDeleteCourse.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // course category
    [getAllCourseCategoryList.pending]: (state) => {
      state.courseCategoryLoading = true;
    },
    [getAllCourseCategoryList.fulfilled]: (state, action) => {
      state.courseCategoryLoading = false;
      state.courseCategory = action.payload;
      state.error = {};
    },
    [getAllCourseCategoryList.rejected]: (state, action) => {
      state.courseCategoryLoading = false;
      state.error = action.error;
    },

    [createCourseCategory.pending]: (state) => {
      state.courseCategoryLoading = true;
    },
    // [createCourseCategory.fulfilled]: (state, action) => {
    //   state.courseCategoryLoading = false;
    //   state.courseCategory = action.payload;
    //   state.error = {};
    // },

    [createCourseCategory.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.courseCategory;
      const oldSaleList = jsonState?.courseCategories;

      const modifiedSaleItemList = {
        ...jsonState,
        courseCategories: Array.isArray(oldSaleList)
          ? [action.payload, ...oldSaleList]
          : [action.payload],
      };
      state.courseCategoryLoading = false;
      // state.saleDetails = action.payload;
      state.courseCategory = modifiedSaleItemList;
      state.error = {};
    },
    [createCourseCategory.rejected]: (state, action) => {
      state.courseCategoryLoading = false;
      state.error = action.error;
    },

    [updateCourseCategory.pending]: (state) => {
      state.courseCategoryLoading = true;
    },
    [updateCourseCategory.fulfilled]: (state, action) => {
      state.courseCategoryLoading = false;
      state.courseCategory = action.payload;
      state.error = {};
    },

    [updateCourseCategory.fulfilled]: (state, action) => {
      state.courseCategoryLoading = false;

      const jsonState = covertToJSON(state)?.courseCategory;

      console.log('jsonState=>', jsonState);

      const modifiedNotificationList = {
        ...jsonState,
        courseCategories: jsonState.courseCategories?.map((i) =>
          i?._id === action?.payload?._id ? action?.payload : i
        ),
      };

      console.log(action.payload);
      console.log(modifiedNotificationList);

      state.courseCategory = modifiedNotificationList;
      state.error = {};
    },
    [updateCourseCategory.rejected]: (state, action) => {
      state.courseCategoryLoading = false;
      state.error = action.error;
    },

    [updateCourseCategoryStatus.pending]: (state) => {
      state.categoryStatusLoading = true;
    },
    [updateCourseCategoryStatus.fulfilled]: (state, action) => {
      state.categoryStatusLoading = false;
      state.courseCategory = action.payload;
      state.error = {};
    },

    [updateCourseCategoryStatus.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.courseCategory;
      const modifiedProductPagesList = {
        ...jsonState,
        courseCategories: jsonState?.courseCategories?.map((item) =>
          item?._id === action.payload ? { ...item, is_active: action.payload?.is_active } : item
        ),
      };

      state.categoryStatusLoading = false;
      state.courseCategory = modifiedProductPagesList;
      state.error = {};
    },
    [updateCourseCategoryStatus.rejected]: (state, action) => {
      state.categoryStatusLoading = false;
      state.error = action.error;
    },
    [deleteCourseCategory.pending]: (state) => {
      state.courseCategoryLoading = true;
    },

    [deleteCourseCategory.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.courseCategory;

      const modifiedSaleItemList = {
        ...jsonState,
        courseCategories: jsonState?.courseCategories?.filter(
          (sale) => sale._id !== action.payload?._id
        ),
      };

      state.courseCategoryLoading = false;
      state.courseCategory = modifiedSaleItemList;
      state.error = {};
    },
    [deleteCourseCategory.rejected]: (state, action) => {
      state.courseCategoryLoading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError, searchCourseState, clearSearchCourse } = coursesSlice.actions;

export default coursesSlice.reducer;
