// eslint-disable-next-line import/no-duplicates
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Box, Autocomplete } from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';

import { getAllStudents } from 'src/server/api/student';
import { getAllCoursesList } from 'src/server/api/courses';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function OrderTableToolbar({
  onFilters,
  isSearchAvailable,
  setSelectedStudent,
  setSelectedCourse,
  dateFilter,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();
  const { state: stateValue, setState: setStateValue } = dateFilter;

  const { studentList, courseList } = useSelector((state) => ({
    studentList: state?.student.students,
    courseList: state.Course.course,
  }));

  const [studentSearchText, setStudentSearchText] = useState('');
  const [courseSearchText, setCourseSearchText] = useState('');

  const optionStudent = [
    { label: 'All', value: '' },
    ...(studentList?.students || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const optionCourse = [
    { label: 'All', value: '' },
    ...(courseList?.courses || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    dispatch(getAllStudents({ page: 1, search: studentSearchText, limit: 10, dispatch }));
  }, [dispatch, studentSearchText]);

  useEffect(() => {
    dispatch(getAllCoursesList({ page: 1, search: courseSearchText, limit: 10, dispatch }));
  }, [courseSearchText, dispatch]);

  return (
    <Stack
      spacing={2}
      alignItems="center"
      justifyContent="end"
      direction={{ xs: 'column', md: 'row' }}
      sx={{ p: 2.5, pr: { xs: 2.5, md: 1 } }}
    >
      {/* Search Field */}
      {isSearchAvailable && (
        <TextField
          sx={{ width: 250 }}
          size="small"
          onChange={(e) => onFilters('name', e.target.value)}
          placeholder="Search order ID, partner code"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            ),
          }}
        />
      )}

      {/* Date Filters */}
      <Stack flexDirection="row" spacing={2}>
        <TextField
          label="From Date"
          sx={{ width: 150 }}
          size="small"
          type="date"
          variant="filled"
          InputLabelProps={{ shrink: true }}
          onChange={(e) => setStateValue({ ...stateValue, from: e.target.value })}
        />
        <TextField
          label="To Date"
          sx={{ width: 150 }}
          size="small"
          type="date"
          variant="filled"
          InputLabelProps={{ shrink: true }}
          onChange={(e) => setStateValue({ ...stateValue, to: e.target.value })}
        />
      </Stack>

      {/* Course Selection */}
      <Autocomplete
        sx={{ width: 250 }}
        options={optionCourse}
        autoHighlight
        size="small"
        getOptionLabel={(option) => option.label}
        onChange={(e, newValue) => setSelectedCourse(newValue || '')}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Course"
            onChange={(e) => setCourseSearchText(e.target.value)}
            inputProps={{ ...params.inputProps, autoComplete: 'new-password' }}
          />
        )}
      />

      {/* Student Selection */}
      <Autocomplete
        sx={{ width: 250 }}
        options={optionStudent}
        autoHighlight
        size="small"
        getOptionLabel={(option) => option.label}
        onChange={(e, newValue) => setSelectedStudent(newValue || '')}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Student"
            onChange={(e) => setStudentSearchText(e.target.value)}
            inputProps={{ ...params.inputProps, autoComplete: 'new-password' }}
          />
        )}
      />
    </Stack>
  );
}


OrderTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  // filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,

  setSelectedStudent: PropTypes.any,
  setSelectedCourse: PropTypes.any,
};
