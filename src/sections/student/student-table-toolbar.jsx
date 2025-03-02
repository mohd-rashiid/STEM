// eslint-disable-next-line import/no-duplicates
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Box, Autocomplete } from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';

import { getAllCourses } from 'src/server/api/courses';
import { getAllStudents } from 'src/server/api/student';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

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
  const popover = usePopover();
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
    setSelectedCourse(newValue || '');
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
        <Stack flexDirection="row" lg={6}>
          <TextField
            name="date"
            label="From Date"
            sx={{ width: '100%', mr: 2 }}
            size="small"
            type="date"
            variant="filled"
            inputProps={{ maxLength: 4 }}
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setStateValue({
                ...stateValue,
                from: e.target.value,
              })
            }
          />
          <TextField
            name="date"
            label="To Date"
            sx={{ width: '100%' }}
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setStateValue({
                ...stateValue,
                to: e.target.value,
              })
            }
          />
        </Stack>
        {tab === 'COURSE' && (
          <Stack lg={3}>
            <Autocomplete
              id="school-select-demo"
              sx={{ width: 300 }}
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
        )}

        {/* <Select
            value={saleStatus}
            onChange={handleSaleStatusChange}
           
          >
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
             
                {option.label}
              </MenuItem>
            ))}
          </Select> */}
        {/* </FormControl> */}
        {/* <DatePicker
          label="Start date"
          value={filters.startDate}
          onChange={handleFilterStartDate}
          slotProps={{ textField: { fullWidth: true } }}
          sx={{
            maxWidth: { md: 180 },
          }}
        />

        <DatePicker
          label="End date"
          value={filters.endDate}
          onChange={handleFilterEndDate}
          slotProps={{
            textField: {
              fullWidth: true,
              error: dateError,
              helperText: dateError && 'End date must be later than start date',
            },
          }}
          sx={{
            maxWidth: { md: 180 },
            [`& .${formHelperTextClasses.root}`]: {
              position: { md: 'absolute' },
              bottom: { md: -40 },
            },
          }}
        /> */}
        {/* <Stack flexDirection="row" lg={6}>
          <TextField
            name="date"
            label="From Date"
            sx={{ width: '100%', mr: 2 }}
            size="small"
            type="date"
            variant="standard"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setSate({
                ...sate,
                from: e.target.value,
              })
            }
          />
          <TextField
            name="date"
            label="To Date"
            sx={{ width: '100%' }}
            size="small"
            type="date"
            variant="standard"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setSate({
                ...sate,
                to: e.target.value,
              })
            }
          />
        </Stack> */}

        {isSearchAvailable && tab !== 'COURSE' ? (
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: '100%' }}
            lg={6}
          >
            <TextField
              fullWidth
              // value={filters.name}
              className="small-select"
              onChange={handleFilterName}
              placeholder="Search Students"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
        ) : (
          <Autocomplete
            id="school-select-demo"
            sx={{ width: 300 }}
            options={optionStudents}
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
                label="Students"
                onChange={handleTextFieldChangeStudent}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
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

StudentTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  // filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,

  setSelectedCourse: PropTypes.any,
  setSelectedStudent: PropTypes.any,
  tab: PropTypes.any,
};
