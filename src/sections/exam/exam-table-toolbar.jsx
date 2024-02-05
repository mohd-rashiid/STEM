// eslint-disable-next-line import/no-duplicates
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { Box, Select, InputLabel, FormControl, Autocomplete } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllSchool } from 'src/server/api/school';
import { getAllCoursesList } from 'src/server/api/courses';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function ExamTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,
  type,
  setType,

  setSelectedSchool,
  setSelectedCourse,
  // dateFilter,
}) {
  const popover = usePopover();
  // const dispatch = useDispatch();
  const [schoolSearchText, setSchoolSearchText] = useState('');
  const [courseSearchText, setCourseSearchText] = useState('');
  const dispatch = useDispatch();

  // const { sate, setSate } = dateFilter;
  const { schoolList, courseList } = useSelector((state) => ({
    schoolList: state.school.school,
    courseList: state.Course.course,
  }));
  const { role } = useGetRoles();
  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  const optionSchool = [
    { label: 'All', value: '' },
    ...(schoolList?.schools || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeSchool = (e, newValue) => {
    setSelectedSchool(newValue || '');
  };

  const handleTextFieldChangeSchool = (event) => {
    setSchoolSearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: schoolSearchText,

      dispatch,
      limit: 10,
    };
    dispatch(getAllSchool(credentials));
  }, [dispatch, schoolSearchText]);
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
      school: '',
      dispatch,
    };
    dispatch(getAllCoursesList(credentials));
  }, [dispatch, courseSearchText]);
  const typeOptions = [
    { label: 'School', value: 'school' },
    { label: 'Course', value: 'course' },
    { label: 'Common', value: 'common' },
  ];
  const handleTypeChange = (event) => {
    setType(event.target.value);
  };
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
        {role === 'super_admin' && (
          <>
            <Stack lg={3}>
              <Autocomplete
                id="country-select-demo"
                sx={{ width: 250 }}
                options={optionSchool}
                autoHighlight
                size="small"
                className="small-select"
                getOptionLabel={(option) => option.label}
                onChange={handleAutocompleteChangeSchool}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="School"
                    onChange={handleTextFieldChangeSchool}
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

        {/* <Select
            value={saleStatus}
            onChange={handleSaleStatusChange}
           
          >
            {typeOptions.map((option) => (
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
        <Stack lg={3} sx={{ width: '100%' }}>
          <FormControl size="small" className="small-select">
            <InputLabel sx={{ backgroundColor: 'white' }}>Sale Type</InputLabel>
            <Select value={type} onChange={handleTypeChange}>
              {typeOptions.map((option) => (
                <MenuItem key={option.value} title={option?.label} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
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

ExamTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  // dateFilter: PropTypes.object,

  setType: PropTypes.any,
  onFilters: PropTypes.func,
  setSelectedCourse: PropTypes.any,
  type: PropTypes.any,
  setSelectedSchool: PropTypes.any,
};
