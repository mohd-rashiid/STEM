import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Autocomplete from '@mui/material/Autocomplete';
import { Box, Stack, Button, TextField, InputAdornment } from '@mui/material';
import { ExpandMore as ExpandMoreIcon, ExpandLess as ExpandLessIcon } from '@mui/icons-material';

import { getAllTaluk } from 'src/server/api/taluk';
import { getAllCountry } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

export default function PartnerFilterToolbar({ partnerFilters }) {
  const settings = useSettingsContext();

  const { talukList, countryList, districtList, stateList, partnerTypes } = useSelector(
    (state) => ({
      countryList: state.country.country,
      stateList: state.address.state,
      districtList: state.address.district,
      talukList: state.taluk.taluk,
      partnerTypes: state.partnerType.partnerType,
    })
  );

  const {
    setPartnerSearchText,
    setType,
    setPartnerType,
    setPartnerCountry,
    setPartnerState,
    setPartnerDistrict,
    setPartnerTaluk,
    type,
    parnterCountry,
    partnerState,
    partnerDistrict,
    handleSetPage,
  } = partnerFilters;
  const dispatch = useDispatch();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [countrySearchText, setCountrySearchText] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');
  const [serchValueTaluk, setSearchValueTaluk] = useState('');
  const [serchValuePartnerType, setSearchValuePartnerType] = useState('');

  // country
  useEffect(() => {
    if (isFiltersOpen) {
      const credentials = {
        search: countrySearchText,
        dispatch,
      };
      dispatch(getAllCountry(credentials));
    }
  }, [dispatch, countrySearchText, isFiltersOpen]);

  const optionCountry = [
    { label: 'All', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCountry = (_, newValue) => {
    setPartnerCountry(newValue);
    handleSetPage();
  };

  const handleEntersCountry = (event) => {
    setCountrySearchText(event.target.value);
  };

  // state
  useEffect(() => {
    if (isFiltersOpen) {
      const credentials = {
        countryId: parnterCountry?.value,
        search: searchValueState,
        dispatch,
      };
      dispatch(getAllState(credentials));
    }
  }, [searchValueState, parnterCountry?.value, isFiltersOpen, dispatch]);

  const optionState = [
    { label: 'All', value: '' },
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeState = (newValue) => {
    setPartnerState(newValue);
    handleSetPage();
  };

  const handleTextFieldChangeState = (event) => {
    setSearchValueSate(event.target.value);
  };

  // district
  useEffect(() => {
    if (isFiltersOpen) {
      const credentials = {
        stateId: partnerState?.value,
        search: searchValueDistrict,
        dispatch,
      };
      dispatch(getAllDistrict(credentials));
    }
  }, [dispatch, partnerState?.value, searchValueDistrict, isFiltersOpen]);

  const optionDistrict = [
    { label: 'All', value: '' },
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeDistrict = (newValue) => {
    setPartnerDistrict(newValue);
    handleSetPage();
  };

  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  // taluk
  useEffect(() => {
    if (isFiltersOpen) {
      const credentials = {
        district: partnerDistrict?.value,
        search: serchValueTaluk,
        dispatch,
      };
      dispatch(getAllTaluk(credentials));
    }
  }, [dispatch, partnerDistrict?.value, serchValueTaluk, isFiltersOpen]);

  const optionTaluk = [
    { label: 'All', value: '' },
    ...(talukList?.taluks || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeTaluk = (newValue) => {
    setPartnerTaluk(newValue);
    handleSetPage();
  };

  const handleTextFieldChangeTaluk = (event) => {
    setSearchValueTaluk(event.target.value);
  };

  // partnerType
  useEffect(() => {
    if (isFiltersOpen) {
      const credentials = {
        search: serchValuePartnerType,
        dispatch,
      };
      dispatch(getAllPartnerType(credentials));
    }
  }, [dispatch, serchValuePartnerType, isFiltersOpen]);

  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerTypes.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangePartnerType = (newvalue) => {
    setPartnerType(newvalue);
    handleSetPage();
  };

  const handleTextFieldChangePartnerType = (event) => {
    setSearchValuePartnerType(event.target.value);
  };

  const typeOptions = [
    {
      label: 'All',
      value: '',
    },
    {
      label: 'Company Promoter',
      value: 'affiliate',
    },
    {
      label: 'Learning Center',
      value: 'franchise',
    },
    {
      label: 'Sub Partner',
      value: 'sub_head',
    },
    {
      label: 'Partner',
      value: 'country_head',
    },
  ];

  const handleAutocompleteChangeType = (newvalue) => {
    setType(newvalue?.value);
    handleSetPage();
  };

  const handleFilterName = (event) => {
    setPartnerSearchText(event.target.value);
    handleSetPage();
  };

  return (
    <Stack
      direction="column"
      spacing={0.3}
      alignItems="start"
      px={3}
      pt={2}
      mb={isFiltersOpen ? 1.5 : 0}
    >
      <Stack mb={2}>
        <Button
          size="small"
          sx={{ backgroundColor: '#FFAB0014', color: '#B76E00' }}
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          endIcon={isFiltersOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        >
          Partner Filters
        </Button>
      </Stack>

      {isFiltersOpen && (
        <Stack
          spacing={2}
          p={2}
          sx={{
            backgroundColor: settings?.themeMode === 'dark' ? 'unset' : '#F4F6F8',
            borderRadius: '12px',
            width: '100%',
            border: settings?.themeMode === 'dark' ? '1px solid #7a7a7a' : 'unset',
          }}
        >
          <Box
            columnGap={1.7}
            rowGap={2}
            display="grid"
            gridTemplateColumns={{
              xs: `repeat(1, 1fr)`,
              sm: `repeat(1, 1fr)`,
              md: `repeat(3, 1fr)`,
              lg: `repeat(3, 1fr)`,
            }}
          >
            <TextField
              fullWidth
              size="small"
              onChange={handleFilterName}
              placeholder="Search Partner"
              className={settings?.themeMode === 'dark' ? '' : 'custom-search'}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />
            <Autocomplete
              options={typeOptions}
              size="small"
              onChange={(e, v) => handleAutocompleteChangeType(v)}
              getOptionLabel={(option) => option.label}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: settings?.themeMode === 'dark' ? 'unset' : 'white',
                borderRadius: 1,
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Type"
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
            {type === 'sub_head' && (
              <Autocomplete
                options={optionPartnerType}
                size="small"
                onChange={(e, v) => handleAutocompleteChangePartnerType(v)}
                getOptionLabel={(option) => option.label}
                sx={{
                  flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                  backgroundColor: settings?.themeMode === 'dark' ? 'unset' : 'white',
                  borderRadius: 1,
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Partner Type"
                    onChange={handleTextFieldChangePartnerType}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password',
                    }}
                  />
                )}
              />
            )}
          </Box>
          <Box
            columnGap={1.7}
            rowGap={2}
            display="grid"
            gridTemplateColumns={{
              xs: `repeat(1, 1fr)`,
              sm: `repeat(1, 1fr)`,
              md: `repeat(2, 1fr)`,
              lg: `repeat(4, 1fr)`,
            }}
          >
            <Autocomplete
              id="country-select-demo"
              size="small"
              options={optionCountry}
              autoHighlight
              getOptionLabel={(option) => option.label}
              onChange={handleAutocompleteChangeCountry}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: settings?.themeMode === 'dark' ? 'unset' : 'white',
                borderRadius: 1,
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Partner Country"
                  onChange={handleEntersCountry}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
            <Autocomplete
              options={optionState}
              size="small"
              onChange={(e, v) => handleAutocompleteChangeState(v)}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: settings?.themeMode === 'dark' ? 'unset' : 'white',
                borderRadius: 1,
              }}
              getOptionLabel={(option) => option.label}
              renderInput={(params) => (
                <TextField
                  {...params}
                  onChange={handleTextFieldChangeState}
                  label="Partner State"
                />
              )}
            />
            <Autocomplete
              options={optionDistrict}
              size="small"
              onChange={(e, v) => handleAutocompleteChangeDistrict(v)}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: settings?.themeMode === 'dark' ? 'unset' : 'white',
                borderRadius: 1,
              }}
              getOptionLabel={(option) => option.label}
              renderInput={(params) => (
                <TextField
                  {...params}
                  onChange={handleTextFieldChangeDistrict}
                  label="Partner District"
                />
              )}
            />
            <Autocomplete
              options={optionTaluk}
              size="small"
              onChange={(e, v) => handleAutocompleteChangeTaluk(v)}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: settings?.themeMode === 'dark' ? 'unset' : 'white',
                borderRadius: 1,
              }}
              getOptionLabel={(option) => option.label}
              renderInput={(params) => (
                <TextField
                  {...params}
                  onChange={handleTextFieldChangeTaluk}
                  label="Partner Taluk"
                />
              )}
            />
          </Box>
        </Stack>
      )}
    </Stack>
  );
}

PartnerFilterToolbar.propTypes = {
  partnerFilters: PropTypes.any,
};
