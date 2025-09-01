import { createSlice } from '@reduxjs/toolkit';

import { covertToJSON } from 'src/utils/stateToJson';

import {
  createContent,
  deleteContent,
  getAllContents,
  softDeleteContent,
  getContentDetails,
  getAllBulkContents,
  updateContentDetails,
  getCheckCourseEnroll,
  getAcademyContentDetails,
  getAcademyCourseContents,
  getAcademyContentsByCourse,
  getallContentsWithsubcontents,
  getallContentsWithsubcontentsSchool,
  getAcademyCourseContentDetails,
  getSchoolCourseContentDetails,
} from '../api/content';
// import { covertToJSON } from '../../utils/stateToJson';

export const contentSlice = createSlice({
  name: 'content',
  initialState: {
    loading: false,
    error: {},
    contents: {},
    enrollCheck: {},
    academyContents: {},
    academyContentsAll: {},
    schoolContentsAll: {},
    contentDetails: {},
    academycontentDetails: {},
    schoolcontentDetails: {},
    createdContent: {},
  },
  reducers: {
    clearStaffError: (state) => {
      state.error = true;
    },
    clearContentState: (state) => {
      state.createdContent = {};
    },
    clearAcademyContents: (state) => {
      state.academyContentsAll = {};
    },
    clearSchoolContents: (state) => {
      state.schoolContentsAll = {};
    },
  },
  extraReducers: {
    // create content
    [createContent.pending]: (state) => {
      state.loading = true;
    },

    [createContent.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.contents;
      const newContentList = jsonState?.contents;

      const modifiedContentList = {
        ...jsonState,
        contents: Array.isArray(newContentList)
          ? [action.payload, ...newContentList]
          : [action.payload],
      };
      state.loading = false;
      state.createdContent = action.payload;
      state.contentDetails = action.payload;
      state.contents = modifiedContentList;
      state.error = {};
    },
    [createContent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all contents
    [getAcademyContentsByCourse.pending]: (state) => {
      state.loading = true;
    },
    [getAcademyContentsByCourse.fulfilled]: (state, action) => {
      state.loading = false;
      state.contents = action.payload;
      state.error = {};
    },
    [getAcademyContentsByCourse.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all contents with sub contetns
    [getallContentsWithsubcontents.pending]: (state) => {
      state.loading = true;
    },
    [getallContentsWithsubcontents.fulfilled]: (state, action) => {
      state.loading = false;
      state.academyContentsAll = action.payload;
      state.error = {};
    },
    [getallContentsWithsubcontents.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all contents with sub contetns school
    [getallContentsWithsubcontentsSchool.pending]: (state) => {
      console.log('pending');
      state.loading = true;
    },
    [getallContentsWithsubcontentsSchool.fulfilled]: (state, action) => {
      console.log('getallContentsWithsubcontentsSchool', action.payload);
      state.loading = false;
      state.schoolContentsAll = action.payload;
      state.error = {};
    },
    [getallContentsWithsubcontentsSchool.rejected]: (state, action) => {
      console.log('rejected');
      state.loading = false;
      state.error = action.error;
    },
    // get enroll check
    [getCheckCourseEnroll.pending]: (state) => {
      state.loading = true;
    },
    [getCheckCourseEnroll.fulfilled]: (state, action) => {
      state.loading = false;
      state.enrollCheck = action.payload;
      state.error = {};
    },
    [getCheckCourseEnroll.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all academy contents
    [getAcademyCourseContents.pending]: (state) => {
      state.loading = true;
    },
    [getAcademyCourseContents.fulfilled]: (state, action) => {
      state.loading = false;
      state.academyContents = action.payload;
      state.error = {};
    },
    [getAcademyCourseContents.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get all contents
    [getAllContents.pending]: (state) => {
      state.loading = true;
    },
    [getAllContents.fulfilled]: (state, action) => {
      state.loading = false;
      state.contents = action.payload;
      state.error = {};
    },
    [getAllContents.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    [getAllBulkContents.pending]: (state) => {
      state.loading = true;
    },
    [getAllBulkContents.fulfilled]: (state, action) => {
      state.loading = false;
      state.contents = action.payload;
      state.error = {};
    },
    [getAllBulkContents.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // get single content
    [getContentDetails.pending]: (state) => {
      state.loading = true;
    },
    [getContentDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.contentDetails = action.payload;
      state.error = {};
    },
    [getContentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // update content details
    [updateContentDetails.pending]: (state) => {
      state.loading = true;
    },

    [updateContentDetails.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.contents;

      console.log(action.payload, 'action.payload');
      console.log(jsonState, 'jsonState');

      const modifiedContentList = {
        ...jsonState,
        contents: jsonState.contents?.map((i) =>
          i?.mainContent._id === action.payload._id ? action?.payload : i
        ),
      };

      state.loading = false;
      // state.contents = modifiedContentList;
      state.contentDetails = action.payload;
      state.contents = modifiedContentList;
      state.error = {};
    },
    [updateContentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // delete content
    [deleteContent.pending]: (state) => {
      state.loading = true;
    },

    [deleteContent.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.contents;
      const modifiedContentList = {
        ...jsonState,
        contents: jsonState.contents?.filter((contents) => contents._id !== action.payload),
      };
      state.loading = false;
      state.contents = modifiedContentList;
      state.error = {};
    },

    [deleteContent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
    // soft delete content
    [softDeleteContent.pending]: (state) => {
      state.loading = true;
    },

    [softDeleteContent.fulfilled]: (state, action) => {
      const jsonState = covertToJSON(state)?.contents;
      const modifiedContentList = {
        ...jsonState,
        contents: jsonState.contents?.filter((contents) => contents._id !== action.payload),
      };
      state.loading = false;
      state.contents = modifiedContentList;
      state.error = {};
    },

    [softDeleteContent.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // public
    [getAcademyContentDetails.pending]: (state) => {
      state.loading = true;
    },
    [getAcademyContentDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.contentDetails = action.payload;
      state.error = {};
    },
    [getAcademyContentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // public academy
    [getAcademyCourseContentDetails.pending]: (state) => {
      state.loading = true;
    },
    [getAcademyCourseContentDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.academycontentDetails = action.payload;
      state.error = {};
    },
    [getAcademyCourseContentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },

    // public academy
    [getSchoolCourseContentDetails.pending]: (state) => {
      state.loading = true;
    },
    [getSchoolCourseContentDetails.fulfilled]: (state, action) => {
      state.loading = false;
      state.schoolcontentDetails = action.payload;
      state.error = {};
    },
    [getSchoolCourseContentDetails.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.error;
    },
  },
});
export const { clearStaffError, clearContentState, clearAcademyContents, clearSchoolContents } =
  contentSlice.actions;

export default contentSlice.reducer;
