// eslint-disable-next-line import/no-duplicates
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import {Autocomplete } from '@mui/material';
// import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import { getAllCourses } from 'src/server/api/courses';
import { getAllStudents } from 'src/server/api/student';

import Iconify from 'src/components/iconify';
// import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function StudentTableToolbar({
  // filters,
  onFilters,
  //
  isSearchAvailable,

  setSelectedCourse,
  setSelectedStudent,

  dateFilter,
  tab,
}) {
  // const popover = usePopover();
  // const dispatch = useDispatch();
  const [courseSearchText, setCourseSearchText] = useState('');
  const [studentSearchText, setStudentSearchText] = useState('');

  const dispatch = useDispatch();

  const { state: stateValue, setState: setStateValue } = dateFilter;
  const { courseList, studentsList } = useSelector((state) => ({
    courseList: state.Course.course,
    studentsList: state.student.students,
  }));

  console.log('courseList =>', courseList);

  // const { role } = useGetRoles();
  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  const optionCourse = [
    { label: 'All', value: '' },
    ...(courseList?.courses || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCourse = (e, newValue) => {
    setSelectedCourse(newValue || '');
  };

  const handleTextFieldChangeCourse = (event) => {
    setCourseSearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: courseSearchText,

      limit: 10,

      dispatch,
    };
    if (tab === 'COURSE') {
      dispatch(getAllCourses(credentials));
    }
  }, [dispatch, courseSearchText, tab]);

  const optionStudents = [
    { label: 'All', value: '' },
    ...(studentsList?.students || []).map((results) => ({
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

      dispatch,
    };
    if (tab === 'COURSE') {
      dispatch(getAllStudents(credentials));
    }
  }, [dispatch, studentSearchText, tab]);

  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        justifyContent={tab === 'COURSE' ? 'space-between' : 'flex-end'}
        direction={{
          xs: 'column',
          md: 'row',
        }}
        sx={{
          p: 2.5,
          pr: { xs: 2.5, md: 1 },
        }}
      >
        {isSearchAvailable && tab !== 'COURSE' && (
          <Stack direction="row" alignItems="center" spacing={2} sx={{ width: 300 }}>
            <TextField
              fullWidth
              onChange={handleFilterName}
              placeholder="Search Students"
              size='small'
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

        <Stack direction="row" spacing={2} sx={{ flexGrow: tab === 'COURSE' ? 0 : 1 }}>
          <TextField
            name="date"
            label="From Date"
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setStateValue({ ...stateValue, from: e.target.value })
            }
            sx={{ width: 180 }}
          />
          <TextField
            name="date"
            label="To Date"
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setStateValue({ ...stateValue, to: e.target.value })
            }
            sx={{ width: 180 }}
          />
        </Stack>

        {tab === 'COURSE' && (
          <Stack direction="row" spacing={2}>
            <Autocomplete
              sx={{ width: 250 }}
              options={optionCourse}
              autoHighlight
              size="small"
              getOptionLabel={(option) => option.label}
              onChange={handleAutocompleteChangeCourse}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="All Course"
                  onChange={handleTextFieldChangeCourse}
                />
              )}
            />
            <Autocomplete
              sx={{ width: 250 }}
              options={optionStudents}
              autoHighlight
              size="small"
              getOptionLabel={(option) => option.label}
              onChange={handleAutocompleteChangeStudent}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="All Students"
                  onChange={handleTextFieldChangeStudent}
                />
              )}
            />
          </Stack>
        )}
      </Stack>

      {/* Keep the existing CustomPopover */}
    </>
  );
}

StudentTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  // filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,

  setSelectedCourse: PropTypes.any,
  setSelectedStudent: PropTypes.any,
  tab: PropTypes.any,
};
