// eslint-disable-next-line import/no-duplicates
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { Box, Select, InputLabel, FormControl, Autocomplete } from '@mui/material';

// import { useGetRoles } from 'src/hooks/useHandleSessions';

// import { getAllCountries } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function PartnerCommissionTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,
  setSelectedPartnerType,
  handleChange,
  type,
  setSelectedCountry,

  // dateFilter,
}) {
  const popover = usePopover();
  // const dispatch = useDispatch();
  // const [countrySearchText, setCountrySearchText] = useState('');
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');
  const dispatch = useDispatch();

  // const { sate, setSate } = dateFilter;
  const { partnerType } = useSelector((state) => ({
    partnerType: state.partnerType.partnerType,
    // countryList: state.country.country,
  }));
  // const { role } = useGetRoles();
  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );
  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerType?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChange = (e, newValue) => {
    setSelectedPartnerType(newValue || '');
  };

  const handleTextFieldChange = (event) => {
    setPartnerTypeSearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: partnerTypeSearchText,
      limit: 10,
      school: '',
      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);

  // const optionCountry = [
  //   { label: 'All', value: '' },
  //   ...(countryList?.countries || []).map((results) => ({
  //     label: results?.name,
  //     value: results?._id,
  //   })),
  // ];

  // const handleAutocompleteChangeCountry = (e, newValue) => {
  //   setSelectedCountry(newValue || '');
  // };

  // const handleTextFieldChangeCountry = (event) => {
  //   setCountrySearchText(event.target.value);
  // };

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: countrySearchText,

  //     dispatch,
  //     limit: 10,
  //   };
  //   dispatch(getAllCountries(credentials));
  // }, [dispatch, countrySearchText]);

  const types = [
    {
      title: 'All',
      value: '',
    },
    {
      title: 'Partner',
      value: 'country_head',
    },
    {
      title: 'Sub Partner',
      value: 'sub_head',
    },
    {
      title: 'Company Promoter',
      value: 'affiliate',
    },
    {
      title: 'Learning Center',
      value: 'franchise',
    },
  ];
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
        {/* {role === 'super_admin' && (
          <Stack lg={3}>
            <Autocomplete
              id="country-select-demo"
              sx={{ width: 300 }}
              options={optionCountry}
              autoHighlight
              size="small"
              className="small-select"
              getOptionLabel={(option) => option.label}
              onChange={handleAutocompleteChangeCountry}
              renderOption={(props, option) => (
                <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                  {option.label}
                </Box>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Country"
                  onChange={handleTextFieldChangeCountry}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
          </Stack>
        )} */}
        <FormControl>
          <InputLabel id="demo-simple-select-label">Type</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={type}
            label="Type"
            onChange={(e) => handleChange(e.target.value)}
            sx={{ width: 200 }}
          >
            {types?.map((item, key) => (
              <MenuItem key={key} value={item?.value}>
                {item?.title}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Stack lg={3}>
          <Autocomplete
            id="partnerType-select-demo"
            sx={{ width: 300 }}
            options={optionPartnerType}
            autoHighlight
            // size="small"
            // className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handleAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Partner Type"
                onChange={handleTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Stack>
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

        {isSearchAvailable && (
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
              value={filters.name}
              onChange={handleFilterName}
              placeholder="Search Partner Commission"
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

PartnerCommissionTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  // dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  setSelectedPartnerType: PropTypes.any,
  setSelectedCountry: PropTypes.any,
  handleChange: PropTypes.any,
  type: PropTypes.any,
};
