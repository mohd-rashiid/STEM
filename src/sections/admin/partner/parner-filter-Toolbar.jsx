import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Autocomplete from '@mui/material/Autocomplete';
import { ExpandMore as ExpandMoreIcon, ExpandLess as ExpandLessIcon } from '@mui/icons-material';
import {
  Box,
  Stack,
  Button,
  Select,
  MenuItem,
  TextField,
  InputLabel,
  FormControl,
  InputAdornment,
} from '@mui/material';

import { getAllTaluk } from 'src/server/api/taluk';
import { getAllPartner } from 'src/server/api/partner';
import { getAllCountry } from 'src/server/api/country';
// import { getAllLabModel } from 'src/server/api/labModel';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import Iconify from 'src/components/iconify';
// import CustomPopover, { usePopover } from 'src/components/custom-popover';

export default function PartnerFilterToolbar({
  filterValue,
  setPartnerSearchText,
  setType,
  setPartnerType,
  setPartnerCountry,
  setPartnerState,
  setPartnerDistrict,
  setPartnerTaluk,
}) {
  const {
    // labModelList,
    // partnersList,
    talukList,
    countryList,
    districtList,
    stateList,
    partnerTypes,
  } = useSelector((state) => ({
    loadingCountry: state.partner.loading,
    loadingState: state.address.loading,
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
    talukList: state.taluk.taluk,
    loading: state.partner.loading,
    labModelList: state.labModel.labModel,
    partnersList: state.partner.partner,
    partnerTypes: state.partnerType.partnerType,
  }));

  const {
    partnerSerach,
    type,
    // partnerType,
    parnterCountry,
    partnerState,
    partnerDistrict,
    // partnerTaluk,
  } = filterValue;

  //   console.log('selectedPartner', setPartnerFilterData);

  // const {} = filterValue

  //   const popover = usePopover();
  const dispatch = useDispatch();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const [partnerSearchText, setPartnerSearchTexts] = useState('');
  //   const [searchLabModel, setSearchLabModel] = useState('');

  const [countrySearchText, setCountrySearchText] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');
  const [serchValueTaluk, setSearchValueTaluk] = useState('');

  useEffect(() => {
    const credentials = {
      dispatch,
      page: 1,
      search: '',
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

  useEffect(() => {
    if (parnterCountry) {
      dispatch(
        getAllState({
          countryId: parnterCountry,
          page: '',
          search: searchValueState,
          limit: '',
        })
      );
    }
  }, [dispatch, parnterCountry, searchValueState]);

  const optionState = [
    { label: 'All', value: '' },
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  // district
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueDistrict,
      limit: '',
      dispatch,
      stateId: partnerState,
    };
    if (partnerState) {
      dispatch(getAllDistrict(credentials));
    }
  }, [dispatch, partnerState, searchValueDistrict]);

  const handleAutocompleteChangeCountry = (newValue) => {
    setPartnerCountry(newValue?.value);
  };

  const handleEntersCountry = (event) => {
    setCountrySearchText(event.target.value);
  };

  const handleAutocompleteChangeState = (newValue) => {
    setPartnerState(newValue?.value);
  };

  const handleTextFieldChangeState = (event) => {
    setSearchValueSate(event.target.value);
  };

  const optionDistrict = [
    { label: 'All', value: '' },
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeDistrict = (newValue) => {
    setPartnerDistrict(newValue?.value);
  };

  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  //   const handleFilterName = useCallback(
  //     (event) => {
  //       onFilters('name', event.target.value);
  //     },
  //     [onFilters]
  //   );

  useEffect(() => {
    const credentials = {
      page: 1,
      search: serchValueTaluk,
      limit: '',
      dispatch,
      districtId: partnerDistrict,
    };

    dispatch(getAllTaluk(credentials));
  }, [dispatch, partnerDistrict, searchValueDistrict, serchValueTaluk]);

  const optionTaluk = [
    { label: 'All', value: '' },
    ...(talukList?.taluks || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeTaluk = (newValue) => {
    setPartnerTaluk(newValue?.value);
  };

  const handleTextFieldChangeTaluk = (event) => {
    setSearchValueTaluk(event.target.value);
  };

  //   useEffect(() => {
  //     const credentials = {
  //       page: 1,
  //       search: searchLabModel,
  //       limit: 10,
  //       school: '',
  //       dispatch,
  //     };
  //     dispatch(getAllLabModel(credentials));
  //   }, [dispatch, searchLabModel]);

  useEffect(() => {
    const credentials = {
      page: '',
      search: '',
      dispatch,
      limit: 10,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch]);

  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerTypes.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];
  useEffect(() => {
    const credentials = {
      page: 1,
      search: setPartnerSearchTexts,
      dispatch,
      limit: 10,
      type: '',
      partner_type: '',
      country: '',
    };
    dispatch(getAllPartner(credentials));
  }, [dispatch, partnerSearchText]);

  const optionParnter = [
    {
      label: 'None',
      value: '',
      //   count: partnersList?.partnerTypeCounts?.AllPartnerCount,
    },
    {
      label: 'Affiliate',
      value: 'affiliate',
      //   count: partnersList?.partnerTypeCounts?.affiliatePartnerCount,
    },
    {
      label: 'Learning Center',
      value: 'franchise',
      //   count: partnersList?.partnerTypeCounts?.franchisePartnerCount,
    },
    {
      label: 'Sub Partner',
      value: 'sub_head',
      //   count: partnersList?.partnerTypeCounts?.subHeadPartnerCount,
    },
    {
      label: 'Partner',
      value: 'country_head',
      //   count: partnersList?.partnerTypeCounts?.countryHeadPartnerCount,
    },
  ];

  //   const handlePartnerAutocompleteChange = (_, newValue) => {
  //     console.log('new value partner', newValue);

  //     setSelectedPartner(newValue);
  //   };

  const handleTypeChange = (event) => {
    setType(event.target.value);
    // setSaleTypeLabel(event?.target.value);
  };

  const handleAutocompleteChangePartnerType = (newvalue) => {
    setPartnerType(newvalue?.value);
  };

  const handlePartnerTypeTextChange = (event) => {};

  const handleFilterName = (event) => {
    setPartnerSearchText(event.target.value);
  };

  return (
    <Stack direction="column" spacing={0.3} alignItems="start" px={3} pt={2}>
      <Stack mb={2}>
        <Button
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
          sx={{ backgroundColor: '#F4F6F8', borderRadius: '12px', width: '100%' }}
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
              className="custom-search"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />
            <FormControl fullWidth size="small">
              <InputLabel id="demo-simple-select-label">Type</InputLabel>
              <Select
                value={partnerSerach}
                onChange={handleTypeChange}
                displayEmpty
                className="custom-select"
              >
                {optionParnter.map((option) => (
                  <MenuItem key={option.value} title={option?.label} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {type === 'sub_head' && (
              <Autocomplete
                options={optionPartnerType}
                size="small"
                onChange={(e, v) => handleAutocompleteChangePartnerType(v)}
                getOptionLabel={(option) => option.label}
                sx={{
                  flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                  backgroundColor: 'white',
                  borderRadius: 1,
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Partner Type"
                    onChange={handlePartnerTypeTextChange}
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
              onChange={(e, v) => handleAutocompleteChangeCountry(v)}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: 'white',
                borderRadius: 1,
              }}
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
              options={optionState}
              size="small"
              onChange={(e, v) => handleAutocompleteChangeState(v)}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: 'white',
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
                backgroundColor: 'white',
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
                backgroundColor: 'white',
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

          {/* Second Row: Partner Country, Partner State, Partner District, Partner Taluk */}
          {/* <Stack direction="row" spacing={2} flexWrap="wrap">
            <Autocomplete
              id="country-select-demo"
              size="small"
              options={optionCountry}
              autoHighlight
              getOptionLabel={(option) => option.label}
              onChange={(e, v) => handleAutocompleteChangeCountry(v)}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: 'white',
                borderRadius: 1,
              }}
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
              options={optionState}
              size="small"
              onChange={(e, v) => handleAutocompleteChangeState(v)}
              sx={{
                flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                backgroundColor: 'white',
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
                backgroundColor: 'white',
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
                backgroundColor: 'white',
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
          </Stack> */}
        </Stack>
      )}
    </Stack>
  );
}

PartnerFilterToolbar.propTypes = {
  setPartnerFilterData: PropTypes.any,
  filterValue: PropTypes.any,
  setPartnerSearchText: PropTypes.any,
  setType: PropTypes.any,
  setPartnerType: PropTypes.any,
  setPartnerCountry: PropTypes.any,
  setPartnerState: PropTypes.any,
  setPartnerDistrict: PropTypes.any,
  setPartnerTaluk: PropTypes.any,
};
