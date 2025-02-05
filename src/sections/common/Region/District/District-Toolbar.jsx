import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Grid, TextField, Autocomplete, InputAdornment } from '@mui/material';

import { getAllState } from 'src/server/api/state';
import { getAllCountry } from 'src/server/api/country';

import Iconify from 'src/components/iconify';

export default function DistrictTableToolbar({
  searchValue,
  setSelectedcountry,
  setSelectedState,
  selectedcountry,
  onSearch,
  setPage,
}) {
  const dispatch = useDispatch();
  const {
    // loading,
    countryList,
    stateList,
  } = useSelector((state) => ({
    loading: state.partner.loading,
    countryList: state.country.country,
    stateList: state.state.stateList,
  }));

  const [countrySearchText, setCountrySearchText] = useState('');
  const [stateSearchText, setstateSearchText] = useState('');

  const handleSearch = (value) => {
    onSearch(value);
    setPage(0);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: countrySearchText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCountry(credentials));
  }, [dispatch, countrySearchText]);

  const optionCountry = [
    { label: 'All', value: '' },
    ...(countryList.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleCountryAutocompleteChange = (e, newValue) => {
    setSelectedcountry(newValue || '');
    setPage(0);
  };
  const handleCountryTextFieldChange = (event) => {
    setCountrySearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: stateSearchText,
      country: selectedcountry?.value,
      dispatch,
      limit: 10,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, selectedcountry?.value, stateSearchText]);

  const optionState = [
    { label: 'All', value: '' },
    ...(stateList.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleStateAutocompleteChange = (e, newValue) => {
    setSelectedState(newValue || '');
    setPage(0);
  };
  const handleStateTextFieldChange = (event) => {
    setstateSearchText(event.target.value);
  };

  return (
    <Grid container item spacing={2} p={2.5}>
      <Grid item md={3} sm={6}>
        <TextField
          sx={{
            width: '100%',
          }}
          size="small"
          placeholder="Search district"
          value={searchValue}
          onChange={(e) => handleSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify
                  icon="eva:search-fill"
                  sx={{ color: 'text.disabled', width: 20, height: 20 }}
                />
              </InputAdornment>
            ),
          }}
        />
      </Grid>
      <Grid item md={3} sm={6}>
        <Autocomplete
          size="small"
          id="partnerType-select-demo"
          options={optionCountry}
          autoHighlight
          getOptionLabel={(option) => option.label}
          onChange={handleCountryAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Country"
              onChange={handleCountryTextFieldChange}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
      </Grid>
      <Grid item md={3} sm={6}>
        <Autocomplete
          size="small"
          id="partnerType-select-demo"
          options={optionState}
          autoHighlight
          getOptionLabel={(option) => option.label}
          onChange={handleStateAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="State"
              onChange={handleStateTextFieldChange}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
      </Grid>
    </Grid>
  );
}

DistrictTableToolbar.propTypes = {
  searchValue: PropTypes.string,
  onSearch: PropTypes.func,
  setSelectedcountry: PropTypes.any,
  setSelectedState: PropTypes.any,
  selectedcountry: PropTypes.any,
  setPage: PropTypes.any,
};
