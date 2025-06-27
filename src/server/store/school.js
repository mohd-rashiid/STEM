import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from '../../utils/stateToJson';
import {
  createSchool,
  getAllSchool,
  deleteSchool,
  registerSchool,
  getAllSchoolV3,
  registerSchoolV2,
  getSchoolDetails,
  CheckPartnerCode,
  emailVerifySchool,
  updateSchoolDetails,
  getSchoolCourses,
  createCompletedSchoolCourseContent,
  getAllStudents,
  createSchoolStudent,
  updateStudentDetails,
  bulkUploadSchoolStudents
} from '../api/school';

export const schoolSlice = createSlice({
  name: 'sale',
  initialState: {
    loading: false,
    error: {},
    // sale
    school: {},
    schoolV3: {},
    checkPartnerCodes: {},
    staffDropList: [],
    schoolDetails: {},
    schoolCourses: {},
    studentList:{},
    studentDetails: {},
    students: {},
    schoolCoursesDetails:{},
    userData: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
  },
  extraReducers: {
    [registerSchool.pending]: (state) => {
      state.loading = true;
    },
    [registerSchool.fulfilled]: (state, action) => {
      state.loading = false;
      state.error = {};
      state.schoolDetails = action.payload;
    },
    [registerSchool.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    //  check partner code
    [CheckPartnerCode.pending]: (state) => {
      state.loading = true;
    },
    [CheckPartnerCode.fulfilled]: (state, action) => {
      state.loading = false;
      state.error = {};
      state.checkPartnerCodes = action.payload;
    },
    [CheckPartnerCode.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // register school details
    [emailVerifySchool.pending]: (state) => {
      state.loading = true;
    },
    [emailVerifySchool.fulfilled]: (state, action) => {
      state.loading = false;
      state.userData = action.payload;
      state.error = {};
    },
    [emailVerifySchool.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // register school details
    [registerSchoolV2.pending]: (state) => {
      state.loading = true;
    },
    [registerSchoolV2.fulfilled]: (state, action) => {
      state.loading = false;
      state.userData = action.payload;
      state.error = {};
    },
    [registerSchoolV2.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // create school details
    [createSchool.pending]: (state) => {
      state.loading = true;
    },
    [createSchool.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.schools;
      const newSchoolsList = jsonState?.schools;

      const modifiedSchoolList = {
        ...jsonState,
        schools: Array.isArray(newSchoolsList)
          ? [action.payload, ...newSchoolsList]
          : [action.payload],
      };
      state.loading = false;
      state.schoolDetails = action.payload;
      state.school = modifiedSchoolList;
      state.error = {};
    },
    [createSchool.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },


    // create schoolStudent details

    [createSchoolStudent.pending]: (state) => {
      state.loading = true;
    },
    [createSchoolStudent.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.schools;
      const newStudentsList = jsonState?.students;

      const modifiedStudentList = {
        ...jsonState,
        students: Array.isArray(newStudentsList)
          ? [action.payload, ...newStudentsList]
          : [action.payload],
      };
      state.loading = false;
      state.studentDetails = action.payload;
      state.studentList = modifiedStudentList;
      state.error = {};
    },
    [createSchoolStudent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all school
    [getAllSchool.pending]: (state) => {
      state.loading = true;
    },
    [getAllSchool.fulfilled]: (state, action) => {
      state.loading = false;
      state.school = action.payload;
      state.error = {};
    },
    [getAllSchool.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

 // get all student
    [getAllStudents.pending]: (state) => {
      state.loading = true;
    },
    [getAllStudents.fulfilled]: (state, action) => {
      state.loading = false;
      state.studentList = action.payload;
      state.error = {};
    },
    [getAllStudents.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },


    // getAllSchoolV3
    [getAllSchoolV3.pending]: (state) => {
      state.loading = true;
    },
    [getAllSchoolV3.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolV3 = action.payload;
      state.error = {};
    },
    [getAllSchoolV3.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single school details
    [getSchoolDetails.pending]: (state) => {
      state.loading = true;
    },
    [getSchoolDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolDetails = action.payload;
      state.error = {};
    },
    [getSchoolDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update school details
    [updateSchoolDetails.pending]: (state) => {
      state.loading = true;
    },
    [updateSchoolDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolDetails = action.payload;
      state.error = {};
    },
    [updateSchoolDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

      // update student details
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
    
    // delete school
    [deleteSchool.pending]: (state) => {
      state.loading = true;
    },
    [deleteSchool.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.school;
      const modifiedSchoolList = {
        ...jsonState,
        schools: jsonState.schools?.filter((schools) => schools._id !== action.payload),
      };
      state.loading = false;
      state.school = modifiedSchoolList;
      state.error = {};
    },
    [deleteSchool.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all student courses
    [getSchoolCourses.pending]: (state) => {
      state.loading = true;
    },
    [getSchoolCourses.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolCourses = action.payload;
      state.error = {};
    },
    [getSchoolCourses.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // create completed content
    [createCompletedSchoolCourseContent.pending]: (state) => {
      state.loading = true;
    },
    [createCompletedSchoolCourseContent.fulfilled]: (state, action) => {
      state.loading = false;
      state.error = {};
      state.schoolCoursesDetails = action.payload;
    },
    [createCompletedSchoolCourseContent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
      // bulkupload school students
    
        [bulkUploadSchoolStudents.pending]: (state) => {
          state.loading = true;
        },
        [bulkUploadSchoolStudents.fulfilled]: (state, action) => {
          state.loading = false;
          state.students = action.payload;
          state.error = {};
        },
        [bulkUploadSchoolStudents.rejected]: (state, action) => {
          state.loading = false;
          state.error = action.error;
        },
  },
});

export const { clearStaffError } = schoolSlice.actions;

export default schoolSlice.reducer;
