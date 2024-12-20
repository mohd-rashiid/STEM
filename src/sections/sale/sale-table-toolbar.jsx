import PropTypes from 'prop-types';
// import { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
// import IconButton from '@mui/material/IconButton';
// import { Box, Select, InputLabel, FormControl, Autocomplete } from '@mui/material';

// import { useGetRoles, useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

// import { getAllPartner } from 'src/server/api/partner';
// import { getAllCountries } from 'src/server/api/country';
// import { getAllPartnerType } from 'src/server/api/partnerType';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SalesTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,
  dateFilter,
  type,
  setType,
  setSaleTypeLabel,
  setSelectedPartnerType,
  setSelectedPartner,
  setSelectedCountry,
  setPage,
}) {
  const popover = usePopover();
  // const dispatch = useDispatch();
  // const { role } = useGetRoles();
  // const { data: currentPartnerType } = useGetEncryptLocalData('partnerType');

  // const { partnerType, partnersList, countryList } = useSelector((state) => ({
  //   partnerType: state.partnerType.partnerType,
  //   partnersList: state.partner.partner,
  //   countryList: state.country.country,
  // }));
  const { state, setState } = dateFilter;

  // const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');

  // const handleFilterName = useCallback(
  //   (event) => {
  //     onFilters('name', event.target.value);
  //   },
  //   [onFilters]
  // );

  // const statusOptions = [
  //   { label: 'All', value: '' },
  //   { label: 'School', value: 'school' },
  //   { label: 'Course', value: 'course' },
  //   { label: 'Product', value: 'product' },
  //   { label: 'Other', value: 'other' },
  // ];
  // const handleTypeChange = (event) => {
  //   setType(event.target.value);
  //   // setSaleTypeLabel(event?.target.value);
  // };

  // const optionPartnerType = [
  //   { label: 'All', value: '' },
  //   ...(partnerType?.partnerTypes || []).map((results) => ({
  //     label: results?.title,
  //     value: results?._id,
  //   })),
  // ];

  // const handleAutocompleteChange = (e, newValue) => {
  //   setSelectedPartnerType(newValue || '');
  //   setPage(0);
  // };

  // const handleTextFieldChange = (event) => {
  //   setPartnerTypeSearchText(event.target.value);
  // };
  // useEffect(() => {
  //   if (currentPartnerType === 'country_head') {
  //     const credentials = {
  //       page: 1,
  //       search: partnerTypeSearchText,
  //       limit: 10,
  //     };
  //     dispatch(getAllPartnerType(credentials));
  //   }
  // }, [dispatch, currentPartnerType, partnerTypeSearchText]);

  // partner
  // const [partnerSearchText, setPartnerSearchText] = useState('');
  // const handlePartnerAutocompleteChange = (e, newValue) => {
  //   setSelectedPartner(newValue || '');
  //   setPage(0);
  // };
  // const optionPartner = [
  //   { label: 'All', value: '' },
  //   ...(partnersList?.partners || []).map((results) => ({
  //     label: results?.name,
  //     value: results?._id,
  //   })),
  // ];

  // const [countrySearchText, setCountrySearchText] = useState('');

  // const handleTextFieldChangeCountry = (event) => {
  //   setCountrySearchText(event.target.value);
  // };

  // const optionCountry = [
  //   { label: 'All', value: '' },
  //   ...(countryList?.countries || []).map((results) => ({
  //     label: results?.name,
  //     value: results?._id,
  //   })),
  // ];

  // const handleAutocompleteChangeCountry = (e, newValue) => {
  //   setSelectedCountry(newValue || '');
  //   setPage(0);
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

  // const handleEntersPartner = (textEntered) => {
  //   setPartnerSearchText(textEntered);
  // };

  // useEffect(() => {
  //   if (currentPartnerType === 'country_head' || role === 'super_admin') {
  //     const credentials = {
  //       page: '',
  //       search: partnerSearchText,
  //       dispatch,
  //       limit: '',
  //       type: '',
  //       partner_type: '',
  //       country: '',
  //     };
  //     dispatch(getAllPartner(credentials));
  //   }
  // }, [currentPartnerType, role, dispatch, partnerSearchText]);

  const handleDateFrom = (value) => {
    setState({
      ...state,
      from: value,
    });
  };

  const handleDateTo = (value) => {
    setState({
      ...state,
      to: value,
    });
  };

  // const handleDate = (value) => {
  //   if (value?.length > 10) {
  //     setState({ ...state, to: '' });
  //   } else {
  //     setState({ ...state, to: value });
  //   }
  // };

  // console.log(state);

  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        // justifyContent="space-between"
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
            InputLabelProps={{ shrink: true }}
            inputProps={{ min: '1000-01-01', max: '9999-12-31' }}
            onChange={(e) => handleDateFrom(e.target.value)}
          />

          <TextField
            name="date"
            label="To Date"
            sx={{ width: '100%' }}
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            inputProps={{ min: '1000-01-01', max: '9999-12-31' }}
            onChange={(e) => handleDateTo(e.target.value)}
          />
        </Stack>
        {/* <Stack lg={3} sx={{ width: 250 }}>
          <FormControl size="small" className="small-select">
            <InputLabel sx={{ backgroundColor: 'white' }}>Sale Type</InputLabel>
            <Select value={type} onChange={handleTypeChange}>
              {statusOptions.map((option) => (
                <MenuItem key={option.value} title={option?.label} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack> */}

        {/* {currentPartnerType === 'country_head' ||
          (role === 'super_admin' && (
            <Stack lg={3} sx={{ mr: 2 }}>
              <Autocomplete
                id="partner-select-demo"
                sx={{ width: 200 }}
                options={optionPartner}
                autoHighlight
                size="small"
                className="small-select"
                getOptionLabel={(option) => option.label}
                onChange={handlePartnerAutocompleteChange}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option?.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Partner"
                    onChange={handleEntersPartner}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password',
                    }}
                  />
                )}
              />
            </Stack>
          ))}
        {currentPartnerType === 'country_head' && (
          <Stack lg={3}>
            <Autocomplete
              id="partnerType-select-demo"
              sx={{ width: 200 }}
              options={optionPartnerType}
              autoHighlight
              size="small"
              className="small-select"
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
        )}

        {role === 'super_admin' && (
          <Stack>
            <Autocomplete
              id="country-select-demo"
              sx={{ width: 200 }}
              className="small-select"
              options={optionCountry}
              autoHighlight
              getOptionLabel={(option) => option.label}
              // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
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
                    autoComplete: 'new-password', // disable autocomplete and autofill
                  }}
                />
              )}
            />
          </Stack>
        )} */}

        {/* {isSearchAvailable && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: 1 }}
            lg={3}
          >
            <TextField
              fullWidth
              size="small"
              className="small-select"
              value={filters.name}
              onChange={handleFilterName}
              placeholder="Search for a sale"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />

           
          </Stack>
        )} */}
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

SalesTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  type: PropTypes.any,
  setType: PropTypes.any,
  setSaleTypeLabel: PropTypes.any,
  setSelectedPartnerType: PropTypes.func,
  setSelectedPartner: PropTypes.func,
  setSelectedCountry: PropTypes.any,
  setPage: PropTypes.any,
};
