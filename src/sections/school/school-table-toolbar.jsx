import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Autocomplete from '@mui/material/Autocomplete';
import { Grid, MenuItem, TextField, InputAdornment } from '@mui/material';

import { getAllPartner } from 'src/server/api/partner';
import { getAllCountry } from 'src/server/api/country';
import { getAllLabModel } from 'src/server/api/labModel';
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
}) {
  const { labModelList, partnersList, countryList, districtList, stateList } = useSelector(
    (state) => ({
      loadingCountry: state.partner.loading,
      loadingState: state.address.loading,
      countryList: state.country.country,
      stateList: state.address.state,
      districtList: state.address.district,
      loading: state.partner.loading,
      labModelList: state.labModel.labModel,
      partnersList: state.partner.partner,
    })
  );

  console.log('countrly list school',countryList);
  
  const popover = usePopover();
  const dispatch = useDispatch();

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

  const optionPartner = [
    { label: 'All', value: '' },
    ...(partnersList?.partners || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedPartner(newValue);
  };

  const handlePartnerTextFieldChange = (event) => {
    setPartnerSearchText(event.target.value);
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        alignItems="center"
        sx={{
          p: 2.5,
          pr: { xs: 2.5, md: 1 },
        }}
      >
        {/* First row: Lab Model, Partner, and Search */}
        {isSearchAvailable && (
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              // value={filters.name}
              onChange={handleFilterName}
              placeholder="Search a School"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
        )}
        <Grid item xs={12} md={3}>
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
        </Grid>

        <Grid item xs={12} md={3}>
          <Autocomplete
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
          />
        </Grid>

        {/* Second row: Country, State, District */}
        <Grid item xs={12} md={3}>
          <Autocomplete
            id="country-select-demo"
            options={optionCountry}
            autoHighlight
            getOptionLabel={(option) => option.label}
            onChange={(e, v) => handleAutocompleteChangeCountry(v)}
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
        </Grid>

        {selectedCountry?.value && (
          <Grid item xs={12} md={3}>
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
          </Grid>
        )}

        {selectedState?.value && (
          <Grid item xs={12} md={3}>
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
          </Grid>
        )}
      </Grid>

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
};
