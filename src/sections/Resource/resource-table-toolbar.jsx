import PropTypes from 'prop-types';
import { useTheme } from '@emotion/react';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Box, Tab, Tabs, alpha } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';

import {  getAllCoursesList } from 'src/server/api/courses';
import { getAllLabModel } from 'src/server/api/labModel';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function ResourceTableToolbar({
  filters,
  onFilters,
  setSelectedLabModelId,
  selectedLabModelId,
  //
  isSearchAvailable,
  dateFilter,
  saleStatus,
  setSaleStatus,
  selectedLabModel,
  setSelectedLabModel,
  setSelectedCourse,
  setSelectedExam,
  category,
  setCategory,
  setSlectedFiletype,
  resourcesCount,
  setPageResource,
  setSlectedPlatFormType,
  platFormTypeType,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();
  const theme = useTheme();

  // const { sate, setSate } = dateFilter;
  const { labModelList, courseList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
    courseList: state.Course.course,
    // resourcesCount: state.resource.resources?.resourseFilterCounts,
  }));
  // LabModel

  const [courseSearchText, setCourseSearchText] = useState('');
  // const [examSearchText, setExamSearchText] = useState('');
  const [searchLabModel, setSearchLabModel] = useState('');

  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  const handleTextFieldChange = (event) => {
    setSearchLabModel(event.target.value);
  };
  const handleAutocompleteChange = (_, newValue) => {
    setSelectedLabModel({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
    setPageResource(1);
  };
  const optionLabModel = [
    { label: 'All', value: '' },
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchLabModel,
      limit: 10,
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: courseSearchText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCoursesList(credentials));
  }, [dispatch, courseSearchText]);

  const optionCourse = [
    { label: 'All', value: '' },
    ...(courseList?.courses || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleCourseAutocompleteChange = (e, newValue) => {
    setSelectedCourse({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
    setPageResource(1);
  };

  const handleCourseTextFieldChange = (event) => {
    setCourseSearchText(event.target.value);
  };

  const handilFiletypeAutocompleteChange = (e, newValue) => {
    setSlectedFiletype({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
    setPageResource(1);
  };
  const handilCategoryAutocompleteChange = (e, newValue) => {
    setCategory({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
    setPageResource(1);
  };
  // const handleExamTextFieldChange = (event) => {
  //   setExamSearchText(event.target.value);
  // };
  // const handleAutocompleteChangeExam = (_, newValue) => {
  //   setSelectedExam({
  //     value: newValue?.value || '',
  //     label: newValue?.label || '',
  //   });
  // };
  // const optionExam = [
  //   { label: 'All', value: '' },
  //   ...(examList?.exams || []).map((results) => ({
  //     label: results?.title,
  //     value: results?._id,
  //   })),
  // ];

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: examSearchText,
  //     limit: 10,
  //     dispatch,
  //   };
  //   dispatch(getAllExams(credentials));
  // }, [dispatch, examSearchText]);

  const TABS = [
    {
      value: '',
      label: 'All',
      color: 'default',
      count: resourcesCount?.allCount || 0,
    },
    {
      value: 'ACADEMY',
      label: 'Academy',
      color: 'info',
      count: resourcesCount?.schoolResourcesCount || 0,
    },
    {
      value: 'SCHOOL',
      label: 'School',
      color: 'success',
      count: resourcesCount?.courseResourcesCount || 0,
    },
    {
      value: 'STEM_CENTER',
      label: 'Stem Centre',
      color: 'error',
      count: resourcesCount?.learningCenterResourcesCount || 0,
    },
    {
      value: 'MEMBER_PANEL',
      label: 'Member Panel',
      color: 'primary',
      count: resourcesCount?.productResourcesCount || 0,
    },
    {
      value: 'PARTNER_PANEL',
      label: 'Partner Panel',
      color: 'secondary',
      count: resourcesCount?.productResourcesCount || 0,
    },
  ];

  const fileType = [
    {
      label: 'All',
      value: '',
    },
    {
      label: 'Video',
      value: 'video',
    },
    {
      label: 'Pdf',
      value: 'pdf',
    },
    {
      label: 'Software',
      value: 'software',
    },
    {
      label: 'Other',
      value: 'other',
    },
  ];
  const categoryType = [
    {
      label: 'All',
      value: '',
    },
    {
      label: 'Basic',
      value: 'BASIC',
    },
    {
      label: 'Advanced',
      value: 'ADVANCED',
    },
    {
      label: 'Premium',
      value: 'PREMIUM',
    },
  ];
  return (
    <>
      <Stack spacing={2} m={2} direction="row">
        {isSearchAvailable && (
          <TextField
            fullWidth
            size="small"
            className="small-select"
            value={filters.name}
            onChange={handleFilterName}
            placeholder="Search resource"
            sx={{ width: '30%' }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
          />
        )}
        {platFormTypeType === 'SCHOOL' && (
          <Autocomplete
            id="labModel-select-demo"
            sx={{ width: 300 }}
            size="small"
            options={optionLabModel}
            autoHighlight
            getOptionLabel={(option) => option.label}
            onChange={handleAutocompleteChange}
            className="small-select"
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Lab Model"
                onChange={handleTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        )}
        {platFormTypeType === 'ACADEMY' && (
          <Autocomplete
            id="partnerType-select-demo"
            sx={{ width: 300 }}
            options={optionCourse}
            autoHighlight
            size="small"
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handleCourseAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Course "
                onChange={handleCourseTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        )}
        {platFormTypeType === 'STEM_CENTER' && (
          <Autocomplete
            id="partnerType-select-demo"
            sx={{ width: 300 }}
            options={categoryType}
            autoHighlight
            size="small"
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handilCategoryAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Category"
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        )}
        <Autocomplete
          id="partnerType-select-demo"
          sx={{ width: 300 }}
          options={fileType}
          autoHighlight
          size="small"
          className="small-select"
          getOptionLabel={(option) => option.label}
          onChange={handilFiletypeAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="File Type "
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />

        {/* <Autocomplete
            id="partnerType-select-demo"
            sx={{ width: 300 }}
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
                label="Exam "
                onChange={handleExamTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          /> */}
      </Stack>
      <Stack>
        <Tabs
          value={platFormTypeType}
          onChange={(e, newValue) => {
            setSlectedPlatFormType(newValue);
          }}
          sx={{
            px: 2.5,
            boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
          }}
        >
          {TABS?.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.label}
              iconPosition="end"
              icon={<Label color={tab.color}>{tab.count}</Label>}
            />
          ))}
        </Tabs>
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

ResourceTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  saleStatus: PropTypes.any,
  setSaleStatus: PropTypes.any,
  setSelectedLabModelId: PropTypes.any,
  selectedLabModelId: PropTypes.any,
  setSelectedLabModel: PropTypes.any,
  selectedLabModel: PropTypes.any,
  setSelectedCourse: PropTypes.any,
  setSelectedExam: PropTypes.any,
  category: PropTypes.any,
  setCategory: PropTypes.any,
  setSlectedFiletype: PropTypes.any,
  resourcesCount: PropTypes.any,
  setPageResource: PropTypes.any,
  setSlectedPlatFormType: PropTypes.any,
  platFormTypeType: PropTypes.any,
};
