import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createCourse,
  deleteCourse,
  getAllCourses,
  getCourseDetails,
  hardDeleteCourse,
  getAllCoursesList,
  createCourseGrade,
  updateCourseGrade,
  deleteCourseGrade,
  getAllTransactions,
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
  getAllCourseGradeList,
  getPublicCourseDetails,
  getAllCoursesCategories,
  updateCourseGradeStatus,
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
    courseGrade: {},
    courseGradeLoading: false,
    gradeStatusLoading: false,
    transactionLoading: false,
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
      const jsonState = covertToJSON(state)?.courseCategory;
      console.log(action.payload);

      const modifiedProductPagesList = {
        ...jsonState,
        courseCategories: jsonState?.courseCategories?.map((item) =>
          item?._id === action.payload?._id
            ? { ...item, is_active: action.payload?.is_active }
            : item
        ),
      };
      console.log('modifiedProductPagesList =>', modifiedProductPagesList);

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

    // course Grade
    [getAllCourseGradeList.pending]: (state) => {
      state.courseGradeLoading = true;
    },
    [getAllCourseGradeList.fulfilled]: (state, action) => {
      state.courseGradeLoading = false;
      state.courseGrade = action.payload;
      state.error = {};
    },
    [getAllCourseGradeList.rejected]: (state, action) => {
      state.courseGradeLoading = false;
      state.error = action.error;
    },

    [createCourseGrade.pending]: (state) => {
      state.courseGradeLoading = true;
    },

    [createCourseGrade.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.courseGrade;
      const oldSaleList = jsonState?.grades;

      const modifiedSaleItemList = {
        ...jsonState,
        grades: Array.isArray(oldSaleList) ? [action.payload, ...oldSaleList] : [action.payload],
      };
      state.courseGradeLoading = false;
      state.courseGrade = modifiedSaleItemList;
      state.error = {};
    },
    [createCourseGrade.rejected]: (state, action) => {
      state.courseGradeLoading = false;
      state.error = action.error;
    },

    [updateCourseGrade.pending]: (state) => {
      state.courseGradeLoading = true;
    },
    [updateCourseGrade.fulfilled]: (state, action) => {
      state.courseGradeLoading = false;
      state.courseGrade = action.payload;
      state.error = {};
    },

    [updateCourseGrade.fulfilled]: (state, action) => {
      state.courseGradeLoading = false;

      const jsonState = covertToJSON(state)?.courseGrade;

      const modifiedNotificationList = {
        ...jsonState,
        grades: jsonState.grades?.map((i) =>
          i?._id === action?.payload?._id ? action?.payload : i
        ),
      };

      state.courseGrade = modifiedNotificationList;
      state.error = {};
    },
    [updateCourseGrade.rejected]: (state, action) => {
      state.courseGradeLoading = false;
      state.error = action.error;
    },

    [updateCourseGradeStatus.pending]: (state) => {
      state.GradeStatusLoading = true;
    },

    [updateCourseGradeStatus.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.courseGrade;
      const modifiedProductPagesList = {
        ...jsonState,
        grades: jsonState?.grades?.map((item) =>
          item?._id === action.payload?._id
            ? { ...item, is_active: action.payload?.is_active }
            : item
        ),
      };

      state.GradeStatusLoading = false;
      state.courseGrade = modifiedProductPagesList;
      state.error = {};
    },
    [updateCourseGradeStatus.rejected]: (state, action) => {
      state.GradeStatusLoading = false;
      state.error = action.error;
    },
    [deleteCourseGrade.pending]: (state) => {
      state.courseGradeLoading = true;
    },

    [deleteCourseGrade.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.courseGrade;

      const modifiedSaleItemList = {
        ...jsonState,
        grades: jsonState?.grades?.filter((sale) => sale._id !== action.payload?._id),
      };

      state.courseGradeLoading = false;
      state.courseGrade = modifiedSaleItemList;
      state.error = {};
    },
    [deleteCourseGrade.rejected]: (state, action) => {
      state.courseGradeLoading = false;
      state.error = action.error;
    },

    [getAllTransactions.pending]: (state) => {
      state.transactionLoading = true;
    },
    [getAllTransactions.fulfilled]: (state, action) => {
      state.transactionLoading = false;
      state.allTransactions = action.payload;
      state.error = {};
    },
    [getAllTransactions.rejected]: (state, action) => {
      state.transactionLoading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError, searchCourseState, clearSearchCourse } = coursesSlice.actions;

export default coursesSlice.reducer;
