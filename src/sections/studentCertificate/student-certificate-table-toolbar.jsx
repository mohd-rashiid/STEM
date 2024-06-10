// eslint-disable-next-line import/no-duplicates
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Box, Autocomplete } from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllExams } from 'src/server/api/exam';
import { getAllCourses } from 'src/server/api/courses';
import { getAllStudents } from 'src/server/api/student';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function StudentCertificateTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,

  setSelectedStudent,
  setSelectedExam,
  setSelectedCourse,
  studentId,
  // dateFilter,
}) {
  const popover = usePopover();
  // const dispatch = useDispatch();
  const [studentSearchText, setStudentSearchText] = useState('');
  const [examSearchText, setExamSearchText] = useState('');
  const [courseSearchText, setCourseSearchText] = useState('');
  const dispatch = useDispatch();

  // const { sate, setSate } = dateFilter;
  const { studentList, examList, courseList } = useSelector((state) => ({
    studentList: state.student.students,
    examList: state.exam.exams,
    courseList: state.Course.course,
  }));
  const { role } = useGetRoles();
  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  const optionStudent = [
    { label: 'All', value: '' },
    ...(studentList?.students || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeStudent = (e, newValue) => {
    setSelectedStudent(newValue || '');
  };

  const handleTextFieldChangeStudent = (event) => {
    setStudentSearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: studentSearchText,
      limit: 10,
      school: '',
      student_type: '',
      dispatch,
    };
    dispatch(getAllStudents(credentials));
  }, [dispatch, studentSearchText]);

  const optionExam = [
    { label: 'All', value: '' },
    ...(examList?.exams || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeExam = (e, newValue) => {
    setSelectedExam(newValue || '');
  };

  const handleTextFieldChangeExam = (event) => {
    setExamSearchText(event.target.value);
  };

  useEffect(() => {
    // Check if studentId is not present
    if (!studentId) {
      const credentials = {
        page: 1,
        search: examSearchText,
        limit: 10,
        dispatch,
      };
      dispatch(getAllExams(credentials));
    }
  }, [dispatch, studentId, examSearchText]);

  const optionCourse = [
    { label: 'All', value: '' },
    ...(courseList?.courses || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCourse = (e, newValue) => {
    setSelectedExam(newValue || '');
  };

  const handleTextFieldChangeCourse = (event) => {
    setCourseSearchText(event.target.value);
  };
  
  useEffect(() => {
    // Check if studentId is not present
    if (!studentId) {
      const credentials = {
        page: 1,
        search: courseSearchText,
        limit: 10,
        dispatch,
      };
      dispatch(getAllCourses(credentials));
    }
  }, [dispatch, studentId, courseSearchText]);

  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        justifyContent="end"
        direction={{
          xs: 'column',
          md: 'row',
        }}
        sx={{
          p: 2.5,
          pr: { xs: 2.5, md: 1 },
        }}
      >
        {isSearchAvailable && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: '100%' }}
            lg={3}
          >
            <TextField
              fullWidth
              // value={filters.name}
              className="small-select"
              onChange={handleFilterName}
              placeholder="Search a Exam"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
        )}
        {role === 'super_admin' && !studentId && (
          <>
            <Stack lg={3}>
              <Autocomplete
                id="country-select-demo"
                sx={{ width: 250 }}
                options={optionStudent}
                autoHighlight
                size="small"
                className="small-select"
                getOptionLabel={(option) => option.label}
                onChange={handleAutocompleteChangeStudent}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Student"
                    onChange={handleTextFieldChangeStudent}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password',
                    }}
                  />
                )}
              />
            </Stack>
            <Stack lg={3}>
              <Autocomplete
                id="country-select-demo"
                sx={{ width: 250 }}
                options={optionExam}
                autoHighlight
                size="small"
                className="small-select"
                getOptionLabel={(option) => option.label}
                onChange={handleAutocompleteChangeExam}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Exam"
                    onChange={handleTextFieldChangeExam}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password',
                    }}
                  />
                )}
              />
            </Stack>
            <Stack lg={3}>
              <Autocomplete
                id="country-select-demo"
                sx={{ width: 250 }}
                options={optionCourse}
                autoHighlight
                size="small"
                className="small-select"
                getOptionLabel={(option) => option.label}
                onChange={handleAutocompleteChangeCourse}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Course"
                    onChange={handleTextFieldChangeCourse}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password',
                    }}
                  />
                )}
              />
            </Stack>
          </>
        )}
      </Stack>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 140 }}
      >
        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:printer-minimalistic-bold" />
          Print
        </MenuItem>

        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:import-bold" />
          Import
        </MenuItem>

        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:export-bold" />
          Export
        </MenuItem>
      </CustomPopover>
    </>
  );
}

StudentCertificateTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  onFilters: PropTypes.func,
  setSelectedExam: PropTypes.any,
  setSelectedStudent: PropTypes.any,
  studentId: PropTypes.any,
  setSelectedCourse: PropTypes.any
};
