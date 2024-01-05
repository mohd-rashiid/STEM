import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
// eslint-disable-next-line import/no-extraneous-dependencies
import CopyToClipboard from 'react-copy-to-clipboard';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useEffect, useState } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControl,
  InputLabel,
  OutlinedInput,
  Select,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { getAllSchool } from 'src/server/api/school';
import { getAllLabModel } from 'src/server/api/labModel';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function EarningsTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,
  dateFilter,
  saleStatus,
  setSaleStatus,
  selectedSchool,
  setSelectedSchool,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { sate, setSate } = dateFilter;
  // LabModel
  const [searchValue, setSearchValue] = useState('');
  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );
  console.log(onFilters);
  const { schoolList } = useSelector((state) => ({
    loading: state.school.loading,

    schoolList: state.school.school,
  }));

  const optionSchool = [
    { label: 'All', value: '' },
    ...(schoolList?.schools || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];
  const handleAutocompleteChange = (_, newValue) => {
    setSelectedSchool(newValue?.value || '');
  };
  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);

    // You can also call the existing onSearchProp if needed
    // if (onSearchProp) {
    //   onSearchProp(event);
    // }
  };
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValue,
      limit: 10,
      partner: '',
      lab_model: '',
      dispatch,
    };
    console.log('Credentials:', credentials);
    dispatch(getAllSchool(credentials));
  }, [dispatch, searchValue]);

  // const handleFilterService = useCallback(
  //   (event) => {
  //     onFilters(
  //       'service',
  //       typeof event.target.value === 'string' ? event.target.value.split(',') : event.target.value
  //     );
  //   },
  //   [onFilters]
  // );

  // const handleFilterStartDate = useCallback(
  //   (newValue) => {
  //     onFilters('startDate', newValue);
  //   },
  //   [onFilters]
  // );

  // const handleFilterEndDate = useCallback(
  //   (newValue) => {
  //     onFilters('endDate', newValue);
  //   },
  //   [onFilters]
  // );
  // const statusOptions = [
  //   { label: 'Pending', value: 'pending' },
  //   { label: 'Approved', value: 'approved' },
  // ];
  // const handleSaleStatusChange = (event) => {
  //   setSaleStatus(event.target.value);
  // };
  const handleCopy = () => {
    // You can add any additional logic here when the link is copied
    console.log('Link copied to clipboard');
    enqueueSnackbar('Link copied!', { variant: 'success' });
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
        <Stack lg={3}>
          <Autocomplete
            id="country-select-demo"
            sx={{ width: 300 }}
            options={optionSchool}
            autoHighlight
            getOptionLabel={(option) => option.label}
            // onChange={(_, newValue) => setSelectedSchool(newValue?.value || '')}
            onChange={handleAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Choose a School"
                onChange={handleTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password', // disable autocomplete and autofill
                }}
              />
            )}
          />
        </Stack>
        {/* <FormControl
          sx={{
            flexShrink: 0,
            width: { xs: 1, md: 180 },
          }}
        >
          <InputLabel>Status</InputLabel>

          <Select
            multiple
            value={[1, 2, 3]}
            // onChange={handleFilterService}
            input={<OutlinedInput label="Service" />}
            renderValue={(selected) => selected.map((value) => value).join(', ')}
            sx={{ textTransform: 'capitalize' }}
          >
            {[1, 2, 3].map((option) => (
              <MenuItem key={option} value={option}>
                <Checkbox disableRipple size="small" checked={filters.includes(option)} />
                {option}
              </MenuItem>
            ))}
          </Select>
          </FormControl> */}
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
        <Stack flexDirection="row" lg={6}>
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
        </Stack>

        {isSearchAvailable && (
          <Stack
            lg={3}
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: 1 }}
          >
            <TextField
              fullWidth
              value={filters.name}
              onChange={handleFilterName}
              placeholder="Search customer or invoice number..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />

            <IconButton onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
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

EarningsTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  saleStatus: PropTypes.any,
  setSaleStatus: PropTypes.any,
  setSelectedSchool: PropTypes.any,
  selectedSchool: PropTypes.any,
};
