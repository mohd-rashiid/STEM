import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createCourse,
  deleteCourse,
  getAllCourses,
  getCourseDetails,
  hardDeleteCourse,
  getAllCoursesList,
  updateOrderDetails,
  updateCourseDetails,
  getAllPublicCourses,
  createRazorpayOrder,
  verifyRazorpayOrder,
  getAllBillingAddress,
  createBillingAddress,
  updateBillingAddress,
  deleteBillingAddress,
  getAllPreivewContents,
  getPublicCourseDetails,
  getAllCoursesCategories,
  createBaseOrderPurchase,
  updateBaseOrderPurchase,
  getPublicCourseDetailsbyTitle,
} from '../api/courses';

const defaultCourseSearch = {
  search: '',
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
    addressLoading: false,
    purchaseLoading: false,
    purchase: {},
    razorpayInfo: {},
    razorpayVerifyInfo: {},
  },
  reducers: {
    clearRazorPayInfo: (state) => {
      state.razorpayInfo = {};
    },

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
      state.addressLoading = true;
    },

    [createBillingAddress.fulfilled]: (state, action) => {
      state.addressLoading = false;
      state.error = {};
    },

    [createBillingAddress.rejected]: (state, action) => {
      state.addressLoading = false;
      state.error = action.error;
    },

    // update billing address
    [updateBillingAddress.pending]: (state) => {
      state.addressLoading = true;
    },

    [updateBillingAddress.fulfilled]: (state, action) => {
      state.addressLoading = false;
      state.error = {};
    },
    [updateBillingAddress.rejected]: (state, action) => {
      state.addressLoading = false;
      state.error = action.error;
    },
    // delete billing address
    [deleteBillingAddress.pending]: (state) => {
      state.addressLoading = true;
    },

    [deleteBillingAddress.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.billingAddresses;
      const modifiedAddressList = {
        ...jsonState,
        billingAddresses: jsonState.billingAddresses?.filter(
          (addresses) => addresses._id !== action.payload
        ),
      };
      state.addressLoading = false;
      state.billingAddresses = modifiedAddressList;
      state.error = {};
    },

    [deleteBillingAddress.rejected]: (state, action) => {
      state.addressLoading = false;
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
    [getAllBillingAddress.pending]: (state) => {
      state.loading = true;
    },
    [getAllBillingAddress.fulfilled]: (state, action) => {
      state.loading = false;
      state.billingAddresses = action.payload;
      state.error = {};
    },
    [getAllBillingAddress.rejected]: (state, action) => {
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

    // purchase course
    [createBaseOrderPurchase.pending]: (state) => {
      state.purchaseLoading = true;
    },

    [createBaseOrderPurchase.fulfilled]: (state, action) => {
      state.purchaseLoading = false;
      state.purchase = action.payload;
      state.error = {};
    },
    [createBaseOrderPurchase.rejected]: (state, action) => {
      state.purchaseLoading = false;
      state.error = action.error;
    },

    // purchase course update
    [updateBaseOrderPurchase.pending]: (state) => {
      state.purchaseLoading = true;
    },

    [updateBaseOrderPurchase.fulfilled]: (state, action) => {
      state.purchaseLoading = false;
      state.purchase = action.payload;
      state.error = {};
    },
    [updateBaseOrderPurchase.rejected]: (state, action) => {
      state.purchaseLoading = false;
      state.error = action.error;
    },

    // razorpay purchase course
    [createRazorpayOrder.pending]: (state) => {
      state.purchaseLoading = true;
    },

    [createRazorpayOrder.fulfilled]: (state, action) => {
      state.purchaseLoading = false;
      state.razorpayInfo = action.payload;
      state.error = {};
    },
    [createRazorpayOrder.rejected]: (state, action) => {
      state.purchaseLoading = false;
      state.error = action.error;
    },
    // razorpay purchase verify
    [verifyRazorpayOrder.pending]: (state) => {
      state.purchaseLoading = true;
    },

    [verifyRazorpayOrder.fulfilled]: (state, action) => {
      state.purchaseLoading = false;
      state.razorpayVerifyInfo = action.payload;
      state.error = {};
    },
    [verifyRazorpayOrder.rejected]: (state, action) => {
      state.purchaseLoading = false;
      state.error = action.error;
    },

    // update razorpay order
    [updateOrderDetails.pending]: (state) => {
      state.purchaseLoading = true;
    },

    [updateOrderDetails.fulfilled]: (state, action) => {
      state.purchaseLoading = false;
      state.razorpayVerifyInfo = {};
      state.razorpayInfo = {};
      state.purchase = action.payload;
      state.error = {};
    },
    [updateOrderDetails.rejected]: (state, action) => {
      state.purchaseLoading = false;
      state.error = action.error;
    },
  },
});

export const { clearStaffError, searchCourseState, clearSearchCourse, clearRazorPayInfo } =
  coursesSlice.actions;

export default coursesSlice.reducer;
