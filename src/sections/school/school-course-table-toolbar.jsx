// import React, { useState, useEffect } from 'react';
import { Box, Stack, TextField, Autocomplete } from '@mui/material';

export default function SchoolCourseTableToolbar() {
  //   const [courseOptions, setCourseOptions] = useState([]);
  //   const [classOptions, setClassOptions] = useState([]);
  //   const [divisionOptions, setDivisionOptions] = useState([]);
  //   const [selectedCourse, setSelectedCourse] = useState(null);
  //   const [selectedClass, setSelectedClass] = useState(null);
  //   const [selectedDivision, setSelectedDivision] = useState(null);

  const optionCourse = [{ label: 'Math' }, { label: 'Science' }, { label: 'History' }];
  const optionClass = [{ label: 'Class 1' }, { label: 'Class 2' }, { label: 'Class 3' }];
  const optionDivision = [
    { label: 'Division A' },
    { label: 'Division B' },
    { label: 'Division C' },
  ];

  //   const handleAutocompleteChangeCourse = (event, value) => {
  //     setSelectedCourse(value);
  //   };

  //   const handleAutocompleteChangeClass = (event, value) => {
  //     setSelectedClass(value);
  //   };

  //   const handleAutocompleteChangeDivision = (event, value) => {
  //     setSelectedDivision(value);
  //   };

  return (
    <Stack
      direction="row"
      spacing={2} // Controls the gap between Autocomplete components
      sx={{
        p: 2.5,
        pr: { xs: 2.5, md: 1 },
        width: '100%', // Make sure it stretches full width
      }}
    >
      {/* Course Autocomplete */}
      <Autocomplete
        id="course-select"
        options={optionCourse}
        autoHighlight
        size="small"
        sx={{ width: '33%' }}
        getOptionLabel={(option) => option.label}
        // onChange={handleAutocompleteChangeCourse}
        renderOption={(props, option) => (
          <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
            {option.label}
          </Box>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Course"
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password',
            }}
          />
        )}
      />

      {/* Class Autocomplete */}
      <Autocomplete
        id="class-select"
        options={optionClass}
        autoHighlight
        size="small"
        sx={{ width: '33%' }}
        getOptionLabel={(option) => option.label}
        // onChange={handleAutocompleteChangeClass}
        renderOption={(props, option) => (
          <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
            {option.label}
          </Box>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Class"
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password',
            }}
          />
        )}
      />

      {/* Division Autocomplete */}
      <Autocomplete
        id="division-select"
        options={optionDivision}
        autoHighlight
        size="small"
        sx={{ width: '33%' }}
        getOptionLabel={(option) => option.label}
        // onChange={handleAutocompleteChangeDivision}
        renderOption={(props, option) => (
          <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
            {option.label}
          </Box>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Division"
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password',
            }}
          />
        )}
      />
    </Stack>
  );
}
