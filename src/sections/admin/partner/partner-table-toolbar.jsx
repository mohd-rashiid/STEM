import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
  Grid,
  Stack,
  TextField,
  Typography,
  Autocomplete,
  InputAdornment,
} from '@mui/material';

import { getAllState } from 'src/server/api/state';
import { getAllTaluk } from 'src/server/api/taluk';
import { getAllCountry } from 'src/server/api/country';
import { getAllDistrict } from 'src/server/api/district';
import { getAllPartnerType } from 'src/server/api/partnerType';

import Iconify from 'src/components/iconify';

export default function PartnerTableToolbar({
  searchValue,
  selectedPartnerType,
  setSelectedPartnerType,
  onSearch,
  selectedCountry,
  setSelectedCountry,
  selectedState,
  setSelectedState,
  selectedDistrict,
  setSelectedDistrict,
  selectedTaluk,
  setSelectedTaluk,
  sortType,
}) {
  const dispatch = useDispatch();
  const {
    // loading,
    countryList,
    stateList,
    districtList,
    talukList,
    partnerType,
  } = useSelector((state) => ({
    loading: state.taluk.loading,
    countryList: state.country.country,
    stateList: state.state.stateList,
    districtList: state.district.district,
    talukList: state.taluk.taluk,
    partnerType: state.partnerType.partnerType,
  }));


  const [countrySearchText, setCountrySearchText] = useState('');
  const [stateSearchText, setstateSearchText] = useState('');
  const [districtSearchText, setDistrictSearchText] = useState('');
  const [talukSearchText, setTalukSearchText] = useState('');
  const [partnerTypeSearchText, setpartnerTypeSearchText] = useState('');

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
    setSelectedCountry(newValue || '');
  };
  const handleCountryTextFieldChange = (event) => {
    setCountrySearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: stateSearchText,
      country: selectedCountry?.value,
      dispatch,
      limit: 10,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, selectedCountry?.value, stateSearchText]);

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
    }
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

  useEffect(() => {
    const credentials = {
      page: 1,
      search: talukSearchText,
      district: selectedDistrict?.value,
      dispatch,
      limit: 10,
    };
    dispatch(getAllTaluk(credentials));
  }, [dispatch, selectedState.value, districtSearchText, talukSearchText, selectedDistrict?.value]);

  const optionTaluk = [
    { label: 'All', value: '' },
    ...(talukList.taluks || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleTalukAutocompleteChange = (e, newValue) => {
    setSelectedTaluk(newValue || '');
  };
  const handleTalukTextFieldChange = (event) => {
    setTalukSearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: '',
      search: partnerTypeSearchText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);

  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerType.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handlePartnerTypeAutocompleteChange = (e, newValue) => {
    setSelectedPartnerType(newValue || '');
  };
  const handlePartnerTypeTextFieldChange = (event) => {
    setpartnerTypeSearchText(event.target.value);
  };

  return (
    <Grid container item spacing={2}>
      {sortType === 'sub_head' && (
        <Stack direction="row" spacing={2} px={2} mb={2} alignItems="center"  width='100%'>
          <Typography variant="body2" sx={{fontWeight:400}}>Filter</Typography>
          <Autocomplete
            id="partnerType-select-demo"
            options={optionPartnerType}
            autoHighlight
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handlePartnerTypeAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            sx={{
              width: '25%',
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Partner Type"
                onChange={handlePartnerTypeTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Stack>
      )}

      {/* <Grid item xs={12} container spacing={2}> */}
      <Stack direction="row" spacing={2} px={2} alignItems="center"  width='100%'>
          <TextField
            sx={{
              width: '25%',
            }}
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
          <Autocomplete
            id="country-select-demo"
            options={optionCountry}
            autoHighlight
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handleCountryAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            sx={{
                width: '20%',
              }}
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
        {selectedCountry && (
            <Autocomplete
              id="partnerType-select-demo"
              options={optionState}
              autoHighlight
              className="small-select"
              getOptionLabel={(option) => option.label}
              onChange={handleStateAutocompleteChange}
              renderOption={(props, option) => (
                <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                  {option.label}
                </Box>
              )}
              sx={{
                width: '20%',
              }}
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
        )}
        {selectedState && (
            <Autocomplete
              id="district-select-demo"
              options={optionDistrict}
              autoHighlight
              className="small-select"
              getOptionLabel={(option) => option.label}
              onChange={handleDistrictAutocompleteChange}
              renderOption={(props, option) => (
                <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                  {option.label}
                </Box>
              )}
              sx={{
                width: '20%',
              }}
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
         
        )}

        {selectedDistrict && (
          
            <Autocomplete
              id="taluk-select-demo"
              options={optionTaluk}
              autoHighlight
              className="small-select"
              getOptionLabel={(option) => option.label}
              onChange={handleTalukAutocompleteChange}
              renderOption={(props, option) => (
                <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                  {option.label}
                </Box>
              )}
              sx={{
                width: '20%',
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Taluk"
                  onChange={handleTalukTextFieldChange}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
         
        )}
      </Stack>
    </Grid>
  );
}

PartnerTableToolbar.propTypes = {
  searchValue: PropTypes.any,
  selectedPartnerType: PropTypes.any,
  setSelectedPartnerType: PropTypes.any,
  onSearch: PropTypes.any,
  selectedCountry: PropTypes.any,
  setSelectedCountry: PropTypes.any,
  selectedState: PropTypes.any,
  setSelectedState: PropTypes.any,
  selectedDistrict: PropTypes.any,
  setSelectedDistrict: PropTypes.any,
  selectedTaluk: PropTypes.any,
  setSelectedTaluk: PropTypes.any,
  sortType: PropTypes.any,
};
