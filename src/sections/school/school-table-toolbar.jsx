import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Autocomplete from '@mui/material/Autocomplete';
import {
  Stack,
  Button,
  MenuItem,
  TextField,
  InputAdornment,
} from '@mui/material';
import { ExpandMore as ExpandMoreIcon, ExpandLess as ExpandLessIcon } from '@mui/icons-material';

import { getAllPartner } from 'src/server/api/partner';
import { getAllCountry } from 'src/server/api/country';
import { getAllLabModel } from 'src/server/api/labModel';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SchoolTableToolbar({
  filters,
  onFilters,
  isSearchAvailable,
  setSelectedLabModel,
  setSelectedPartner,
  setSelectedCountry,
  setSelectedState,
  setSelectedDistrict,
  selectedCountry,
  selectedState,
  selectedPartner,
}) {
  const { labModelList, partnersList, countryList, districtList, stateList, partnerType } =
    useSelector((state) => ({
      loadingCountry: state.partner.loading,
      loadingState: state.address.loading,
      countryList: state.country.country,
      stateList: state.address.state,
      districtList: state.address.district,
      loading: state.partner.loading,
      labModelList: state.labModel.labModel,
      partnersList: state.partner.partner,
      partnerType: state.partnerType.partnerType,
    }));

  console.log('selectedPartner', selectedPartner);
  console.log('partnerType', partnerType);

  const popover = usePopover();
  const dispatch = useDispatch();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);


  const [partnerSearchText, setPartnerSearchText] = useState('');
  const [searchLabModel, setSearchLabModel] = useState('');

  const [countrySearchText, setCountrySearchText] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  useEffect(() => {
    const credentials = {
      dispatch,
      page: 1,
      search: '',
    };
    dispatch(getAllCountry(credentials));
  }, [dispatch, countrySearchText]);

  useEffect(() => {
    if (selectedCountry?.value) {
      dispatch(
        getAllState({
          countryId: selectedCountry?.value,
          page: '',
          search: searchValueState,
          limit: '',
        })
      );
    }
  }, [dispatch, selectedCountry, searchValueState]);

  // district
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueDistrict,
      limit: '',
      dispatch,
      stateId: selectedState?.value,
    };

    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchValueDistrict, selectedState]);

  const optionCountry = [
    { label: 'All', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCountry = (newValue) => {
    setSelectedCountry(newValue);
  };

  const handleEntersCountry = (event) => {
    setCountrySearchText(event.target.value);
  };

  const optionState = [
    { label: 'All', value: '' },
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedState(newValue);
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

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrict(newValue);
  };

  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  const handleTextFieldChangeLabModel = (event) => {
    setSearchLabModel(event.target.value);
  };
  const handleAutocompleteChangeLabModel = (_, newValue) => {
    setSelectedLabModel(newValue);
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
      school: '',
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel]);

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
    ...(partnerType.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];
  useEffect(() => {
    const credentials = {
      page: 1,
      search: partnerSearchText,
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
      label: 'All',
      value: '',
      count: partnersList?.partnerTypeCounts?.AllPartnerCount,
    },
    {
      label: 'Affiliate',
      value: 'affiliate',
      count: partnersList?.partnerTypeCounts?.affiliatePartnerCount,
    },
    {
      label: 'Learning Center',
      value: 'franchise',
      count: partnersList?.partnerTypeCounts?.franchisePartnerCount,
    },
    {
      label: 'Sub Partner',
      value: 'sub_head',
      count: partnersList?.partnerTypeCounts?.subHeadPartnerCount,
    },
    {
      label: 'Partner',
      value: 'country_head',
      count: partnersList?.partnerTypeCounts?.countryHeadPartnerCount,
    },
  ];

  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedPartner(newValue);
  };

  const handlePartnerTextFieldChange = (event) => {
    setPartnerSearchText(event.target.value);
  };

  return (
    <>
      <Stack
        container
        spacing={2}
        sx={{
          p: 2,
          pr: { xs: 2.5, md: 1 },
        }}
      >
        <Stack direction="column" alignItems="start" m={1}>
          <Stack mb={1}>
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
              {/* First Row: Search, Type, Partner Type */}
              <Stack direction="row" spacing={2} flexWrap="wrap">
                {isSearchAvailable && (
                  <TextField
                    fullWidth
                    placeholder="Search Partner"
                    size="small"
                    sx={{
                      flex: { xs: '1 1 100%', sm: '1 1 calc(33.333% - 16px)' },
                      backgroundColor: 'white',
                      borderRadius: 1,
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                        </InputAdornment>
                      ),
                    }}
                    onChange={(e) => onFilters('name', e.target.value)}
                  />
                )}

                <Autocomplete
                  options={optionParnter}
                  size="small"
                  sx={{
                    flex: { xs: '1 1 100%', sm: '1 1 calc(33.333% - 16px)' },
                    backgroundColor: 'white',
                    borderRadius: 1,
                  }}
                  onChange={handlePartnerAutocompleteChange}
                  getOptionLabel={(option) => option.label}
                  renderInput={(params) => (
                    <TextField {...params} onChange={handlePartnerTextFieldChange} label="Type" />
                  )}
                />
                {selectedPartner?.value === 'sub_head' && (
                  <Autocomplete
                    options={optionPartnerType}
                    size="small"
                    sx={{
                      flex: { xs: '1 1 100%', sm: '1 1 calc(33.333% - 16px)' },
                      backgroundColor: 'white',
                      borderRadius: 1,
                    }}
                    getOptionLabel={(option) => option.label}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Partner Type"
                        inputProps={{
                          ...params.inputProps,
                          autoComplete: 'new-password',
                        }}
                      />
                    )}
                  />
                )}
              </Stack>

              {/* Second Row: Partner Country, Partner State, Partner District, Partner Taluk */}
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Autocomplete
                  options={optionCountry}
                  size="small"
                  sx={{
                    flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                    backgroundColor: 'white',
                    borderRadius: 1,
                  }}
                  getOptionLabel={(option) => option.label}
                  renderInput={(params) => <TextField {...params} label="Partner Country" />}
                />

                <Autocomplete
                  options={optionState}
                  size="small"
                  sx={{
                    flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                    backgroundColor: 'white',
                    borderRadius: 1,
                  }}
                  getOptionLabel={(option) => option.label}
                  renderInput={(params) => <TextField {...params} label="Partner State" />}
                />

                <Autocomplete
                  options={optionDistrict}
                  size="small"
                  sx={{
                    flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                    backgroundColor: 'white',
                    borderRadius: 1,
                  }}
                  getOptionLabel={(option) => option.label}
                  renderInput={(params) => <TextField {...params} label="Partner District" />}
                />

                <Autocomplete
                  options={optionDistrict}
                  size="small"
                  sx={{
                    flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                    backgroundColor: 'white',
                    borderRadius: 1,
                  }}
                  getOptionLabel={(option) => option.label}
                  renderInput={(params) => <TextField {...params} label="Partner Taluk" />}
                />
              </Stack>
            </Stack>
          )}
        </Stack>
        {/* First row: Lab Model, Partner, and Search */}

        <Stack direction="row" spacing={2} m={1} flexWrap="wrap">
          {isSearchAvailable && (
            <TextField
              fullWidth
              // value={filters.name}
              onChange={handleFilterName}
              placeholder="Search a School"
              sx={{ width: { xs: '100%', sm: '25%' } }}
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
            id="labModel-select-demo"
            options={optionLabModel}
            autoHighlight
            getOptionLabel={(option) => option.label}
            onChange={handleAutocompleteChangeLabModel}
            sx={{ width: { xs: '100%', sm: '17%' } }}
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

          {/* Uncomment and adjust if Partner field is needed */}
          {/* <Autocomplete
    id="partnerType-select-demo"
    options={optionPartner}
    autoHighlight
    getOptionLabel={(option) => option.label}
    onChange={handlePartnerAutocompleteChange}
    renderInput={(params) => (
      <TextField
        {...params}
        label="Partner"
        onChange={handlePartnerTextFieldChange}
        inputProps={{
          ...params.inputProps,
          autoComplete: 'new-password',
        }}
      />
    )}
  /> */}

          <Autocomplete
            id="country-select-demo"
            options={optionCountry}
            autoHighlight
            getOptionLabel={(option) => option.label}
            onChange={(e, v) => handleAutocompleteChangeCountry(v)}
            sx={{ width: { xs: '100%', sm: '17%' } }}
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
              sx={{ width: { xs: '100%', sm: '17%' } }}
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
              sx={{ width: { xs: '100%', sm: '17%' } }}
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

SchoolTableToolbar.propTypes = {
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
  setSelectedPartner: PropTypes.any,
  setSelectedCountry: PropTypes.any,
  setSelectedState: PropTypes.func,
  setSelectedDistrict: PropTypes.func,
  selectedCountry: PropTypes.any,
  selectedState: PropTypes.any,
  selectedPartner: PropTypes.any,
};
