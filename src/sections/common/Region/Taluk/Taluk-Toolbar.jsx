import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Grid, TextField, Autocomplete, InputAdornment } from '@mui/material';

import { getAllState } from 'src/server/api/state';
import { getAllCountry } from 'src/server/api/country';
import { getAllDistrict } from 'src/server/api/district';

import Iconify from 'src/components/iconify';

export default function TalukTableToolbar({
  searchValue,
  setSelectedState,
  selectedcountry,
  setSelectedcountry,
  setSelectedDistrict,
  selectedState,
  onSearch,
}) {
  console.log('selectedState', selectedState);

  const dispatch = useDispatch();
  const {
    // loading,
    countryList,
    stateList,
    districtList,
  } = useSelector((state) => ({
    loading: state.taluk.loading,
    countryList: state.country.country,
    stateList: state.state.stateList,
    districtList: state.district.district,
  }));

  const [countrySearchText, setCountrySearchText] = useState('');
  const [stateSearchText, setstateSearchText] = useState('');
  const [districtSearchText, setDistrictSearchText] = useState('');

  const handleSearch = (value) => {
    onSearch(value);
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
  };
  const handleStateTextFieldChange = (event) => {
    setstateSearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: districtSearchText,
      state: selectedState?.value,
      dispatch,
      limit: 10,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, selectedState.value, districtSearchText]);

  const optionDistrict = [
    { label: 'All', value: '' },
    ...(districtList.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleDistrictAutocompleteChange = (e, newValue) => {
    setSelectedDistrict(newValue || '');
  };
  const handleDistrictTextFieldChange = (event) => {
    setDistrictSearchText(event.target.value);
  };

  return (
    <Grid container item spacing={2} p={2.5}>
      <Grid item md={3} sm={6}>
        <TextField
          sx={{
            width: '100%',
          }}
          size="small"
          className="small-select"
          placeholder="Search"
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
          id="partnerType-select-demo"
          options={optionCountry}
          autoHighlight
          size="small"
          className="small-select"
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
      {selectedcountry && (
        <Grid item md={3} sm={6}>
          <Autocomplete
            id="partnerType-select-demo"
            options={optionState}
            autoHighlight
            size="small"
            className="small-select"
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
      )}
      {selectedState && selectedcountry && (
        <Grid item md={3} sm={6}>
          <Autocomplete
            id="partnerType-select-demo"
            options={optionDistrict}
            autoHighlight
            size="small"
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handleDistrictAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="District"
                onChange={handleDistrictTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Grid>
      )}
    </Grid>
  );
}

TalukTableToolbar.propTypes = {
  searchValue: PropTypes.string,
  onSearch: PropTypes.func,
  setSelectedState: PropTypes.any,
  setSelectedcountry: PropTypes.any,
  selectedcountry: PropTypes.any,
  setSelectedDistrict: PropTypes.any,
  selectedState: PropTypes.any,
};
