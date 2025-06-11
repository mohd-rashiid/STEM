import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  getOrderDetails,
  getStudentDetails,
  getStudentCourses,
  getAllGradesPublic,
  getSchoolStudentCourses,
  createStudentCourse,
  getCheckIscompleted,
  updateStudentDetails,
  getAllStudentResourses,
  getAllStudentCertificate,
  getStudentCoursesForAdmin,
  getAllStudentCourseOrders,
  createCompletedStudentCourseContent,
} from '../api/student';

export const studentSlice = createSlice({
  name: 'student',
  initialState: {
    loading: false,
    error: {},
    // students
    studentResources: {},
    studentCertificates: {},
    studentCourseOrders: {},
    students: {},
    grades: {},
    checkIscompleted: {},
    studentDetails: {},
    studentCourses: {},
    schoolCourses:{},
    orderDitails: {},
    studentCoursesDetails: {},
    adminStudentCourse: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    // create students details
    // [createStudent.pending]: (state) => {
    //   state.loading = true;
    // },
    // [createStudent.fulfilled]: (state, action) => {
    //   // const jsonState = covertToJSON(state)?.students;
    //   // const newStudentList = jsonState?.students;
    //   // const modifiedStudentList = {
    //   //   ...jsonState,
    //   //   students: Array.isArray(newStudentList)
    //   //     ? [action.payload, ...newStudentList]
    //   //     : [action.payload],
    //   // };
    //   state.loading = false;
    //   state.students = action.payload;
    //   // state.studentDetails = action.payload;
    //   // state.students = modifiedStudentList;
    //   state.error = {};
    // },
    // [createStudent.rejected]: (state, action) => {
    //   state.loading = false;
    //   state.error = action.error;
    // },
    [createStudent.pending]: (state) => {
      state.loading = true;
    },
    [createStudent.fulfilled]: (state, action) => {
      state.loading = false;
      state.error = {};
      state.studentDetails = action.payload;
    },
    [createStudent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // create student course

    [createStudentCourse.pending]: (state) => {
      state.loading = true;
    },
    [createStudentCourse.fulfilled]: (state, action) => {
      state.loading = false;
      state.error = {};
      state.studentCoursesDetails = action.payload;
    },
    [createStudentCourse.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // create completed content
    [createCompletedStudentCourseContent.pending]: (state) => {
      state.loading = true;
    },
    [createCompletedStudentCourseContent.fulfilled]: (state, action) => {
      state.loading = false;
      state.error = {};
      state.studentCoursesDetails = action.payload;
    },
    [createCompletedStudentCourseContent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all students
    [getAllStudents.pending]: (state) => {
      state.loading = true;
    },
    [getAllStudents.fulfilled]: (state, action) => {
      state.loading = false;
      state.students = action.payload;
      state.error = {};
    },
    [getAllStudents.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // get all grades
    [getAllGradesPublic.pending]: (state) => {
      state.loading = true;
    },
    [getAllGradesPublic.fulfilled]: (state, action) => {
      state.loading = false;
      state.grades = action.payload;
      state.error = {};
    },
    [getAllGradesPublic.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all student courses
    [getStudentCourses.pending]: (state) => {
      state.loading = true;
    },
    [getStudentCourses.fulfilled]: (state, action) => {
      state.loading = false;
      state.studentCourses = action.payload;
      state.error = {};
    },
    [getStudentCourses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

       // get all  school student courses
    [getSchoolStudentCourses.pending]: (state) => {
      state.loading = true;
    },
    [getSchoolStudentCourses.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolCourses = action.payload;
      state.error = {};
    },
    [getSchoolStudentCourses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },


    // get single students details
    [getStudentDetails.pending]: (state) => {
      state.loading = true;
    },
    [getStudentDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.studentDetails = action.payload;
      state.error = {};
    },
    [getStudentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // content Is completed check
    [getCheckIscompleted.pending]: (state) => {
      state.loading = true;
    },
    [getCheckIscompleted.fulfilled]: (state, action) => {
      state.loading = false;
      state.checkIscompleted = action.payload;
      state.error = {};
    },
    [getCheckIscompleted.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all student resources
    [getAllStudentResourses.pending]: (state) => {
      state.loading = true;
    },
    [getAllStudentResourses.fulfilled]: (state, action) => {
      state.loading = false;
      state.studentResources = action.payload;
      state.error = {};
    },
    [getAllStudentResourses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all student certificates
    [getAllStudentCertificate.pending]: (state) => {
      state.loading = true;
    },
    [getAllStudentCertificate.fulfilled]: (state, action) => {
      state.loading = false;
      state.studentCertificates = action.payload;
      state.error = {};
    },
    [getAllStudentCertificate.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all student courseOrders
    [getAllStudentCourseOrders.pending]: (state) => {
      state.loading = true;
    },
    [getAllStudentCourseOrders.fulfilled]: (state, action) => {
      state.loading = false;
      state.studentCourseOrders = action.payload;
      state.error = {};
    },
    [getAllStudentCourseOrders.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update students details
    [updateStudentDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateStudentDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.studentDetails = action.payload;
      state.error = {};
    },
    [updateStudentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // student order details
    [getOrderDetails.pending]: (state) => {
      state.loading = true;
    },
    [getOrderDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.orderDitails = action.payload;
      state.error = {};
    },
    [getOrderDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete students
    [deleteStudent.pending]: (state) => {
      state.loading = true;
    },

    [deleteStudent.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.students;
      console.log('JSON State :', jsonState);
      const modifiedStudentList = {
        ...jsonState,
        students: jsonState.students?.filter((students) => students._id !== action.payload),
      };
      state.loading = false;
      state.students = modifiedStudentList;
      state.error = {};
    },
    [deleteStudent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [getStudentCoursesForAdmin.pending]: (state) => {
      state.loading = true;
    },
    [getStudentCoursesForAdmin.fulfilled]: (state, action) => {
      state.loading = false;
      state.adminStudentCourse = action.payload;
      state.error = {};
    },
    [getStudentCoursesForAdmin.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});
export const { clearStaffError } = studentSlice.actions;

export default studentSlice.reducer;
