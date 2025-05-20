import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Autocomplete from '@mui/material/Autocomplete';
import { Box, TextField, InputAdornment } from '@mui/material';

import { getAllCountry } from 'src/server/api/country';
import { getAllLabModel } from 'src/server/api/labModel';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function SchoolTableToolbar({ schoolFilters }) {
  const dispatch = useDispatch();

  const { labModelList, countryList, districtList, stateList } = useSelector((state) => ({
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
    labModelList: state.labModel.labModel,
  })); 

  const { 
    setSelectedLabModel,
    setSelectedCountry,
    setSelectedState,
    setSelectedDistrict,
    selectedCountry,
    selectedState,
    handleSearchSchool,
    handleSetPage,
  } = schoolFilters;

  const [searchLabModel, setSearchLabModel] = useState('');
  const [countrySearchText, setCountrySearchText] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  // country
  useEffect(() => {
    const credentials = {
      search: countrySearchText,
      dispatch,
    };
    dispatch(getAllCountry(credentials));
  }, [dispatch, countrySearchText]);

  const optionCountry = [
    { label: 'All', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCountry = (_, newValue) => {
    setSelectedCountry(newValue);
    handleSetPage();
  };

  const handleEntersCountry = (event) => {
    setCountrySearchText(event.target.value);
  };

  // state
  useEffect(() => {
    const credentials = {
      countryId: selectedCountry?.value,
      search: searchValueState,
      dispatch,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, selectedCountry?.value, searchValueState]);

  const optionState = [
    { label: 'All', value: '' },
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedState(newValue);
    handleSetPage();
  };

  const handleTextFieldChangeState = (event) => {
    setSearchValueSate(event.target.value);
  };

  // district
  useEffect(() => {
    const credentials = {
      stateId: selectedState?.value,
      search: searchValueDistrict,
      dispatch,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchValueDistrict, selectedState?.value]);

  const optionDistrict = [
    { label: 'All', value: '' },
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrict(newValue);
    handleSetPage();
  };

  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  // labmodel
  useEffect(() => {
    const credentials = {
      search: searchLabModel,
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel]);

  const optionLabModel = [
    { label: 'All', value: '' },
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeLabModel = (_, newValue) => {
    setSelectedLabModel(newValue);
    handleSetPage();
  };

  const handleTextFieldChangeLabModel = (event) => {
    setSearchLabModel(event.target.value);
  };

  return (
    <Box
      columnGap={1.7}
      rowGap={2}
      display="grid"
      gridTemplateColumns={{
        xs: `repeat(1, 1fr)`,
        sm: `repeat(3, 1fr)`,
        md: `repeat(4, 1fr)`,
        lg: `repeat(5, 1fr)`,
      }}
      p={3}
    >
      <TextField
        fullWidth
        onChange={(e) => handleSearchSchool(e.target.value)}
        placeholder="Search a School"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
      />

      <Autocomplete
        id="labModel-select-demo"
        options={optionLabModel}
        autoHighlight
        getOptionLabel={(option) => option.label}
        onChange={handleAutocompleteChangeLabModel}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Lab Model"
            onChange={handleTextFieldChangeLabModel}
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password',
            }}
          />
        )}
      />

      <Autocomplete
        id="country-select-demo"
        options={optionCountry}
        autoHighlight
        getOptionLabel={(option) => option.label}
        onChange={handleAutocompleteChangeCountry}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Country"
            onChange={handleEntersCountry}
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password',
            }}
          />
        )}
      />

      <Autocomplete
        id="state-select-demo"
        options={optionState}
        autoHighlight
        onChange={handleAutocompleteChangeState}
        getOptionLabel={(option) => option.label}
        renderInput={(params) => (
          <TextField
            {...params}
            label="State/Emirates/Province"
            onChange={handleTextFieldChangeState}
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password',
            }}
          />
        )}
      />

      <Autocomplete
        id="district-select-demo"
        options={optionDistrict}
        autoHighlight
        onChange={handleAutocompleteChangeDistrict}
        getOptionLabel={(option) => option.label}
        renderInput={(params) => (
          <TextField
            {...params}
            label="District/City"
            onChange={handleTextFieldChangeDistrict}
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password',
            }}
          />
        )}
      />
    </Box>
  );
}

SchoolTableToolbar.propTypes = {
  schoolFilters: PropTypes.any,
};
