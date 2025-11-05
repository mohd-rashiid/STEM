import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
// import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { Box, Switch, Typography, Autocomplete, FormControlLabel, Button } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllLabModel } from 'src/server/api/labModel';

import Iconify from 'src/components/iconify';
// import { OspSelectAutocomplete } from 'src/components/hook-form';
import { getAllCourseCategoryList, getAllCourseGradeList } from 'src/server/api/courses';

export default function CourseTableToolbar({
  filters,
  onFilters,
  isSearchAvailable,
  setSelectedLabModel,
  setSelectedClass,
  dateFilter,
  setPage,
  setSort,
  selectCategory,
  selectGrade,
  setSelectCategory,
  setSelectGrade,
  setPaymentType,
  paymentType,
  setDraft,
}) {
  const dispatch = useDispatch();
  const { labModelList, categoryList, gradeList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
    categoryList: state.Course.courseCategory,
    gradeList: state.Course.courseGrade,
  }));
  const { role } = useGetRoles();
  const [searchValueLabModel, setSearchValueLabModel] = useState('');
  const [viewAllDrafts, setViewAllDrafts] = useState();

  const [searchCategory, setSearchCategory] = useState('');
  const [searchGrade, setSearchGrade] = useState('');

  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  const optionLabModel = [
    { label: 'All', value: '' },
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChange = (e, newValue) => {
    setSelectedLabModel(newValue || '');
  };

  const handleTextFieldChange = (event) => {
    setSearchValueLabModel(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueLabModel,
      dispatch,
      limit: 10,
      school: '',
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchValueLabModel]);

  const handleSwitchChange = (e) => {
    const newValue = e.target.checked;
    setViewAllDrafts(newValue);
    setDraft(newValue ? 'inActive' : '');
    setPage(0);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchCategory,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCourseCategoryList(credentials));
  }, [dispatch, searchCategory]);

  const handleChangeCategory = (_, value) => {
    setSelectCategory(value);
  };
  const handleTextFieldChangeCategory = (event) => {
    setSearchCategory(event.target.value);
  };
  const optionCategory = [
    ...(categoryList?.courseCategories || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchGrade,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCourseGradeList(credentials));
  }, [dispatch, searchGrade]);

  const handleTextFieldChangeGrade = (event) => {
    setSearchGrade(event.target.value);
  };
  const handleChangeGrade = (_, value) => {
    setSelectGrade(value);
  };
  const optionGrade = [
    ...(gradeList?.grades || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const paymentTypes = [
    {
      label: 'Paid',
      value: 'PAID',
    },
    {
      label: 'Free',
      value: 'FREE',
    },
  ];

  const handleChangePaymentType = (_, value) => {
    setPaymentType(value);
  };

  console.log(paymentType);

  return (
    <Stack
      spacing={2}
      direction={{ xs: 'column', md: 'row' }}
      alignItems="center"
      justifyContent="space-between"
      sx={{ p: 2.5 }}
    >
      {isSearchAvailable && (
        <TextField
          fullWidth
          onChange={handleFilterName}
          placeholder="Search a Course"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            ),
          }}
          sx={{ maxWidth: 250, height: 40 }}
        />
      )}
      <Stack direction="row" alignItems="center" spacing={2} width="100%">
        {role === 'super_admin' ||
          (role === 'member' && (
            <Autocomplete
              id="lab-model-select"
              sx={{ width: 200, height: 40 }}
              options={optionLabModel}
              autoHighlight
              size="small"
              getOptionLabel={(option) => option.label}
              onChange={handleAutocompleteChange}
              renderOption={(props, option) => (
                <Box component="li" {...props}>
                  {option.label}
                </Box>
              )}
              renderInput={(params) => (
                <TextField {...params} label="Lab Model" onChange={handleTextFieldChange} />
              )}
            />
          ))}

        <Box display="flex" alignItems="center" justifyContent="center" width="70%" gap={2}>
          {/* <Grid> */}
          <Autocomplete
            id="state-select-demo"
            options={optionCategory}
            size="small"
            autoHighlight
            sx={{
              width: '100%',
            }}
            onChange={handleChangeCategory}
            getOptionLabel={(option) => option.label}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Category"
                onChange={handleTextFieldChangeCategory}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
          {/* </Stack> */}
          {/* <Stack width="100%"> */}
          <Autocomplete
            id="state-select-demo"
            options={optionGrade}
            autoHighlight
            size="small"
            sx={{
              width: '100%',
            }}
            onChange={handleChangeGrade}
            getOptionLabel={(option) => option.label}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Grade"
                onChange={handleTextFieldChangeGrade}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
          {/* </Grid> */}
          {/* <Stack width="100%"> */}
          {/* </Stack> */}
          <Stack direction="row" alignItems="center" spacing={1}>
            {paymentTypes?.map((type) => (
              <Button
                variant={paymentType === type?.value ? 'contained' : 'outlined'}
                color="warning"
                sx={{
                  color: paymentType === type?.value ? 'white' : '',
                }}
                onClick={(e) => handleChangePaymentType(e, type.value)}
              >
                {type?.label}
              </Button>
            ))}
          </Stack>
        </Box>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '12px' }}>
            View All Drafts
          </Typography>
          <FormControlLabel
            control={<Switch checked={viewAllDrafts} onChange={handleSwitchChange} />}
            label=""
            sx={{ color: 'text.primary', m: 0 }}
          />
        </Stack>
      </Stack>
    </Stack>
  );
}

CourseTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  setSelectedLabModel: PropTypes.any,
  setSelectedClass: PropTypes.any,
  setPage: PropTypes.any,
  setSort: PropTypes.func.isRequired,
  selectCategory: PropTypes.any,
  selectGrade: PropTypes.any,
  setSelectCategory: PropTypes.any,
  setSelectGrade: PropTypes.any,
  setPaymentType: PropTypes.any,
  paymentType: PropTypes.any,
  setDraft: PropTypes.any,
};
