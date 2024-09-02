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

import { getAllStudents } from 'src/server/api/student';
import { getAllStudentExam } from 'src/server/api/studentExam';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function CertificateTemplateTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,

  setSelectedStudent,
  setSelectedStudentExam,
  studentId,
  // dateFilter,
}) {
  const popover = usePopover();
  // const dispatch = useDispatch();
  const [studentSearchText, setStudentSearchText] = useState('');
  const [studentExamSearchText, setStudentExamSearchText] = useState('');
  const dispatch = useDispatch();

  // const { sate, setSate } = dateFilter;
  const { studentList, studentExamsList } = useSelector((state) => ({
    studentList: state.student.students,
    studentExamsList: state.studentExam.studentExams,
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

  const optionStudentExam = [
    { label: 'All', value: '' },
    ...(studentExamsList?.studentExams || []).map((results) => ({
      label: results?.exam?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeStudentExam = (e, newValue) => {
    setSelectedStudentExam(newValue || '');
  };

  const handleTextFieldChangeStudentExam = (event) => {
    setStudentExamSearchText(event.target.value);
  };
  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: studentExamSearchText,
  //     date: '',
  //     limit: 10,
  //     sort: '',
  //     status: '',
  //     student: '',
  //     dispatch,
  //   };
  //   dispatch(getAllStudentExam(credentials));
  // }, [dispatch, studentExamSearchText]);
  useEffect(() => {
    // Check if studentId is not present
    if (!studentId) {
      const credentials = {
        page: 1,
        search: studentExamSearchText,
        date: '',
        limit: 10,
        sort: '',
        status: '',
        student: '',
        dispatch,
      };
      dispatch(getAllStudentExam(credentials));
    }
  }, [dispatch, studentId, studentExamSearchText]);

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
                options={optionStudentExam}
                autoHighlight
                size="small"
                className="small-select"
                getOptionLabel={(option) => option.label}
                onChange={handleAutocompleteChangeStudentExam}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Student Exam"
                    onChange={handleTextFieldChangeStudentExam}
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

CertificateTemplateTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  onFilters: PropTypes.func,
  setSelectedStudentExam: PropTypes.any,
  setSelectedStudent: PropTypes.any,
  studentId: PropTypes.any,
};
