import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import React, { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { Box, Grid, Stack, TextField, Typography, Autocomplete } from '@mui/material';

import { getAllCountry } from 'src/server/api/country';
import { registerotherproduct } from 'src/server/api/otherproduct';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

import OtherproductModal from './OtherproductModal';

export default function OtherProductForm({ formFieldss, offerAmount, produtid }) {
  const [modalopen, setmodalopen] = useState(false);
  const [countrySearchText, setCountrySearchText] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedStateId] = useState(null);
  const [searchValueState, setSearchValueSate] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  const [othercontry, setShowOtherCountryField] = useState(false);
  const [otherState, setshowOtherStateField] = useState(false);
  const [otherDistrict, setshowOtherDistrict] = useState(false);

  const dispatch = useDispatch();

  console.log('formfields',formFieldss);
  

  const { countryList, districtList, stateList } = useSelector((state) => ({
    loadingCountry: state.partner.loading,
    loadingState: state.address.loading,
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
  }));
  // otherCountry

  useEffect(() => {
    if (selectedCountry?.label === 'Other') {
      setShowOtherCountryField(true);
    } else {
      setShowOtherCountryField(false);
    }
  }, [selectedCountry]);

  // otheState
  useEffect(() => {
    if (selectedState?.label === 'Other') {
      setshowOtherStateField(true);
    } else {
      setshowOtherStateField(false);
    }
  }, [selectedState]);

  // otherDisrict
  useEffect(() => {

    if (selectedDistrict?.label === 'Other') {
      setshowOtherDistrict(true);
    } else {
      setshowOtherDistrict(false);
    }
  }, [selectedDistrict]);

  useEffect(() => {
    const credentials = {
      dispatch,
      page: 1,
      search: countrySearchText,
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

  const validationSchema = formFieldss.reduce((schema, field) => {
    switch (field.default_field) {
      case 'email':
        schema[field.name] = field.required
          ? Yup.string().email('Invalid email address').required('Email is required')
          : Yup.string().email('Invalid email address');
        break;
      case 'text':
        schema[field.name] = field.required
          ? Yup.string().required(`${field.name} is required`)
          : Yup.string();
        break;
      default:
        break;
    }
    return schema;
  }, {});
  
  const RegisterSchema = Yup.object().shape(validationSchema);
  const methods = useForm({
    resolver: yupResolver(RegisterSchema),
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;



  const handleClear = () => {

    console.log('clear from');

    reset()
    
  };

  const onSubmit = async (data) => {
    const customFieldsArray = [];

    const lowerCaseData = Object.keys(data).reduce((acc, key) => {
      const field = formFieldss.find((f) =>
        f.is_default_field ? f.default_field === key : f.custom_field.title === key
      );

      if (field && !field.is_default_field) {
        customFieldsArray.push({
          custom_field: field.custom_field._id,
          value: data[key],
        });
      } else {
        acc[key.toLowerCase()] = data[key];
      }

      return acc;
    }, {});

    const credentials = {
      dispatch,
      handleClear,
      setmodalopen,
      state: {
        ...lowerCaseData,
        other_product: produtid,
        custom_field_data: customFieldsArray,
        country: selectedCountry?.value || null,
        state: selectedState?.value || null,
        district: selectedDistrict?.value || null,
      },
    };
    dispatch(registerotherproduct(credentials));

   
  };

  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  }

  const optionCountry = [
    { label: 'Other', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCountry = (newValue) => {
    console.log('selecting country', newValue);

    setSelectedCountry(newValue || '');
  };

  const handleEntersCountry = (textEntered) => {
    setCountrySearchText(textEntered);
  };

  const optionState = [
    { label: 'Other', value: '' },
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeState = (_, newValue) => {
    console.log('selecting state', selectedState);

    setSelectedStateId({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleTextFieldChangeState = (event) => {
    setSearchValueSate(event.target.value);
  };

  const optionDistrict = [
    { label: 'Other', value: '' },
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    console.log('selecting district', newValue);

    setSelectedDistrict(newValue);
  };
  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  const handleFields = (fieldData) => {
    switch (fieldData?.default_field) {
      case 'NAME':
      case 'EMAIL':
      case 'PHONE':
      case 'GRADE':
        return (
          <RHFTextField
            name={
              fieldData.is_default_field ? fieldData.default_field : fieldData.custom_field.title
            }
            label={
              fieldData.is_default_field
                ? capitalizeFirstLetter(fieldData.default_field)
                : capitalizeFirstLetter(fieldData.custom_field.title)
            }
            type={fieldData.is_default_field ? fieldData.field_type : fieldData.custom_field.type}
            required={
              fieldData.is_default_field ? fieldData.is_required : fieldData.custom_field.required
            }
            fullWidth
          />
        );
      case 'COUNTRY':
        return (
          <Autocomplete
            id="country-select-demo"
            options={optionCountry}
            autoHighlight
            size="medium"
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={(e, v) => handleAutocompleteChangeCountry(v)}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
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
        );

      case 'STATE':
        return (
          <>
            {selectedCountry?.value && (
              <Autocomplete
                id="state-select-demo"
                options={optionState}
                autoHighlight
                getOptionLabel={(option) => option.label}
                onChange={handleAutocompleteChangeState}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="State"
                    name="address.state"
                    onChange={handleTextFieldChangeState}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            )}
          </>
        );

      case 'DISTRICT':
        return (
          <>
            {selectedState?.value && (
              <Autocomplete
                id="country-select-demo"
                sx={{ width: '100%' }}
                options={optionDistrict}
                autoHighlight
                getOptionLabel={(option) => option.label}
                // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
                onChange={handleAutocompleteChangeDistrict}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="District"
                   
                    onChange={handleTextFieldChangeDistrict}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            )}
          </>
        );

      case 'OTHER_COUNTRY':
        return (
          <>
            {othercontry && (
              <RHFTextField
                name={
                  fieldData.is_default_field
                    ? fieldData.default_field
                    : fieldData.custom_field.title
                }
                label={
                  fieldData.is_default_field
                    ? capitalizeFirstLetter(fieldData.default_field)
                    : capitalizeFirstLetter(fieldData.custom_field.title)
                }
                type={
                  fieldData.is_default_field ? fieldData.field_type : fieldData.custom_field.type
                }
                required={
                  fieldData.is_default_field
                    ? fieldData.is_required
                    : fieldData.custom_field.required
                }
                fullWidth
              />
            )}
          </>
        );
      case 'OTHER_STATE':
        return (
          <>
            {otherState && (
              <RHFTextField
                name={
                  fieldData.is_default_field
                    ? fieldData.default_field
                    : fieldData.custom_field.title
                }
                label={
                  fieldData.is_default_field
                    ? capitalizeFirstLetter(fieldData.default_field)
                    : capitalizeFirstLetter(fieldData.custom_field.title)
                }
                type={
                  fieldData.is_default_field ? fieldData.field_type : fieldData.custom_field.type
                }
                required={
                  fieldData.is_default_field
                    ? fieldData.is_required
                    : fieldData.custom_field.required
                }
                fullWidth
              />
            )}
          </>
        );

      case 'OTHER_DISTRICT':
        return (
          <>
            {otherDistrict && (
              <RHFTextField
                name={
                  fieldData.is_default_field
                    ? fieldData.default_field
                    : fieldData.custom_field.title
                }
                label={
                  fieldData.is_default_field
                    ? capitalizeFirstLetter(fieldData.default_field)
                    : capitalizeFirstLetter(fieldData.custom_field.title)
                }
                type={
                  fieldData.is_default_field ? fieldData.field_type : fieldData.custom_field.type
                }
                required={
                  fieldData.is_default_field
                    ? fieldData.is_required
                    : fieldData.custom_field.required
                }
                fullWidth
              />
            )}
          </>
        );
      default:
        return '';
    }
  };

  return (
    <>
      <Stack
        spacing={3}
        sx={{
          maxWidth: 600,
          margin: 'auto',
          marginTop: '20px',
          marginBottom: '20px',
          padding: 3,
          backgroundColor: 'white',
          borderRadius: 2,
          boxShadow: 3,
          marginLeft: { xs: 2, sm: 'auto' },
          marginRight: { xs: 2, sm: 'auto' },
        }}
      >
        <Typography variant="subtitle1" gutterBottom>
          Enter your details to register
        </Typography>
        <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2.5}>
            {formFieldss.map((field) => (
              <Grid item xs={12} sm={6} key={field.name}>
                {field.is_default_field ? (
                  handleFields(field)
                ) : (
                  <RHFTextField
                    name={field.custom_field.title}
                    label={capitalizeFirstLetter(field.custom_field.title)}
                    type={field.custom_field.type}
                    required={field.custom_field.required}
                    fullWidth
                  />
                )}
              </Grid>
            ))}
          </Grid>
          <Stack direction="row" justifyContent="space-between" spacing={2} sx={{ marginTop: 2 }}>
            <LoadingButton
              type="submit"
              variant="contained"
              size="large"
              loading={isSubmitting}
              sx={{
                backgroundColor: '#F49935',
                '&:hover': {
                  backgroundColor: 'darkorange',
                },
              }}
              fullWidth
            >
              {offerAmount ? ` Pay (₹${offerAmount}) Register ` : 'Register'}
            </LoadingButton>
          </Stack>
        </FormProvider>
      </Stack>
      {modalopen && <OtherproductModal open={modalopen} setOpen={setmodalopen} clearForm={handleClear} />}
    </>
  );
}

OtherProductForm.propTypes = {
  formFieldss: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      required: PropTypes.bool.isRequired,
    })
  ),
  offerAmount: PropTypes.string,
  produtid: PropTypes.string,
};

OtherProductForm.defaultProps = {
  formFieldss: [],
};
