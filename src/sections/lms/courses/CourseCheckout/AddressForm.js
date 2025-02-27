import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Grid, TextField, Autocomplete } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { getAllState } from 'src/server/api/state';
import { getAllDistrict } from 'src/server/api/address';
import { getAllCountries } from 'src/server/api/country';

import { RHFTextField } from 'src/components/hook-form';
import RHFPhoneField from 'src/components/hook-form/phone-input-custom-new';

function AddressForm({ control, watch, countryCode, setCountryCode }) {
  const dispatch = useDispatch();

  const { countryList, stateList, districtList } = useSelector((state) => ({
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
  }));

  // form data (watch)
  const selectedCountry = watch('country');
  const selectedState = watch('state');

  // county
  const [countrySearchText, setCountrySearchText] = useState('');
  const countryClicked = useBoolean(false);

  const countryOptions = countryList?.countries
    ? countryList?.countries?.map((results) => ({
        label: results?.name,
        value: results?._id,
      }))
    : [{ label: 'Loading...', value: 'loading' }];

  useEffect(() => {
    if (countryClicked?.value) {
      const credentials = {
        page: 1,
        search: countrySearchText,
        dispatch,
        limit: 10,
      };
      dispatch(getAllCountries(credentials));
    }
  }, [dispatch, countrySearchText, countryClicked?.value]);

  // county end

  // state
  const [stateSearchText, setStateSearchText] = useState('');
  const stateClicked = useBoolean(false);

  const stateOptions = stateList?.states
    ? stateList?.states?.map((results) => ({
        label: results?.name,
        value: results?._id,
      }))
    : [{ label: 'Loading...', value: 'loading' }];

  useEffect(() => {
    if (stateClicked.value) {
      const credentials = {
        page: 1,
        search: stateSearchText,
        limit: 10,
        dispatch,
        countryId: selectedCountry?.value,
      };
      dispatch(getAllState(credentials));
    }
  }, [dispatch, selectedCountry, stateClicked.value, stateSearchText]);

  // state end

  // District
  const [districtSearchText, setDistrictSearchText] = useState('');
  const districtClicked = useBoolean(false);

  const districtOptions = districtList?.districts
    ? districtList?.districts?.map((results) => ({
        label: results?.name,
        value: results?._id,
      }))
    : [{ label: 'Loading...', value: 'loading' }];

  useEffect(() => {
    if (districtClicked?.value) {
      const credentials = {
        page: 1,
        search: districtSearchText,
        limit: 10,
        dispatch,
        stateId: selectedState?.value,
      };
      dispatch(getAllDistrict(credentials));
    }
  }, [dispatch, districtClicked?.value, districtSearchText, selectedState?.value]);
  // District end

  return (
    <>
      {' '}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <RHFTextField label="Email" name="email" type="text" disabled />
        </Grid>
        <Grid item xs={12} sm={6}>
          <RHFTextField label="Full Name" required name="full_name" type="text" />
        </Grid>
        <Grid item xs={12} sm={6}>
          <RHFPhoneField
            name="phone"
            label="Phone Number"
            required
            type='number'
            size="medium"
            countryCode={countryCode}
            setCountryCode={setCountryCode}
          />
        </Grid>
        <Grid item xs={12}>
          <RHFTextField label="Address Line " rows={2} type="textarea" multiline name="address" />
        </Grid>

        <Grid item xs={12} sm={6}>
          <Controller
            name="country"
            control={control}
            //   defaultValue={defaultCountry}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <Autocomplete
                size="medium"
                options={countryOptions}
                onOpen={() => countryClicked.onTrue()}
                value={value}
                onChange={(event, newValue) => {
                  onChange(newValue);
                }}
                isOptionEqualToValue={(option, isEqualValue) =>
                  option?.value === isEqualValue?.value
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size="medium"
                    label="Country"
                    onChange={(e) => setCountrySearchText(e.target.value)}
                    placeholder="Select country"
                    required
                    sx={{ maxHeight: '50px' }}
                    error={!!error}
                    helperText={error ? error.message?.toLowerCase() : null}
                    InputLabelProps={{ shrink: true }}
                  />
                )}
                getOptionDisabled={(option) => option.value === 'loading'}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="state"
            control={control}
            // defaultValue={defaultState}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <Autocomplete
                size="medium"
                options={stateOptions}
                onOpen={() => stateClicked.onTrue()}
                value={value}
                onChange={(event, newValue) => {
                  onChange(newValue);
                }}
                isOptionEqualToValue={(option, isEqualValue) =>
                  option?.value === isEqualValue?.value
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size="medium"
                    label="State"
                    onChange={(e) => setStateSearchText(e.target.value)}
                    placeholder="Select state"
                    required
                    sx={{ maxHeight: '50px' }}
                    error={!!error}
                    helperText={error ? error.message?.toLowerCase() : null}
                    InputLabelProps={{ shrink: true }}
                  />
                )}
              />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <Controller
            name="district"
            control={control}
            //   defaultValue={defaultDistrict}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <Autocomplete
                size="medium"
                options={districtOptions}
                onOpen={() => districtClicked.onTrue()}
                value={value}
                onChange={(event, newValue) => {
                  onChange(newValue);
                }}
                isOptionEqualToValue={(option, isEqualValue) =>
                  option?.value === isEqualValue?.value
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size="medium"
                    label="District"
                    onChange={(e) => setDistrictSearchText(e.target.value)}
                    placeholder="Select district"
                    required
                    sx={{ maxHeight: '50px' }}
                    error={!!error}
                    helperText={error ? error.message?.toLowerCase() : null}
                    InputLabelProps={{ shrink: true }}
                  />
                )}
                getOptionDisabled={(option) => option.value === 'loading'}
              />
            )}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <RHFTextField label="Zip/Pin code" name="pincode" />
        </Grid>
      </Grid>
    </>
  );
}

export default AddressForm;

AddressForm.propTypes = {
  control: PropTypes.object,
  watch: PropTypes.any,
  countryCode: PropTypes.string,
  setCountryCode: PropTypes.func,
};
