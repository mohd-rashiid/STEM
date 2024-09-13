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

import { getAllSchool } from 'src/server/api/school';
import { getAllLabModel } from 'src/server/api/labModel';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SubscriptionTableToolbar({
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
  setSelectedSchool,
  setSelectedExam,
  paymentStatus,
  setPaymentStatus,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();
  const theme = useTheme();

  // const { sate, setSate } = dateFilter;
  const { labModelList, schoolList, subscriptionCount } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
    schoolList: state.school.school,
    subscriptionCount: state.subscription.subscriptions?.subscriptionsCount,
  }));

  const [schoolSearchText, setSchoolSearchText] = useState('');
  // const [examSearchText, setExamSearchText] = useState('');
  const [searchLabModel, setSearchLabModel] = useState('');

  const state = dateFilter?.state;
  const setState = dateFilter?.setState;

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
      search: schoolSearchText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllSchool(credentials));
  }, [dispatch, schoolSearchText]);

  const optionSchool = [
    { label: 'All', value: '' },
    ...(schoolList?.schools || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleSchoolAutocompleteChange = (e, newValue) => {
    setSelectedSchool({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleSchoolTextFieldChange = (event) => {
    setSchoolSearchText(event.target.value);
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
      count: subscriptionCount?.allSubscriptionsCount || 0,
    },
    {
      value: 'paid',
      label: 'Paid',
      color: 'success',
      count: subscriptionCount?.paidSubscriptionsCount || 0,
    },
    {
      value: 'unpaid',
      label: 'Unpaid',
      color: 'error',
      count: subscriptionCount?.unpaidSubscriptionsCount || 0,
    },
    // {
    //   value: 'product',
    //   label: 'Product',
    //   color: 'primary',
    //   count: resourcesCount?.productResourcesCount || 0,
    // },
  ];
  return (
    <>
      <Stack spacing={2} m={2} direction="row">
        {isSearchAvailable && (
          <TextField
            fullWidth
            className="small-select"
            value={filters.name}
            onChange={handleFilterName}
            placeholder="Search"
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
        <Autocomplete
          id="partnerType-select-demo"
          sx={{ width: 300 }}
          options={optionSchool}
          autoHighlight
          size="small"
          className="small-select"
          getOptionLabel={(option) => option.label}
          onChange={handleSchoolAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="School "
              onChange={handleSchoolTextFieldChange}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
        <Autocomplete
          id="labModel-select-demo"
          sx={{ width: 300 }}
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
      </Stack>
      <Stack spacing={2} m={2} direction="row" justifyContent="space-between">
        <Tabs
          value={paymentStatus}
          onChange={(e, newValue) => {
            setPaymentStatus(newValue);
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
        {/* <Autocomplete
          id="partnerType-select-demo"
          sx={{ width: 300 }}
          options={optionSchool}
          autoHighlight
          size="small"
          className="small-select"
          getOptionLabel={(option) => option.label}
          onChange={handleSchoolAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="School "
              onChange={handleSchoolTextFieldChange}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
        <Autocomplete
          id="labModel-select-demo"
          sx={{ width: 300 }}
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
        /> */}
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
              setState({
                ...state,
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
              setState({
                ...state,
                to: e.target.value,
              })
            }
          />
        </Stack>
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

SubscriptionTableToolbar.propTypes = {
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
  setSelectedSchool: PropTypes.any,
  setSelectedExam: PropTypes.any,
  paymentStatus: PropTypes.any,
  setPaymentStatus: PropTypes.any,
};
