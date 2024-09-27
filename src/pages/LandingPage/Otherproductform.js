import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import useRazorpay from 'react-razorpay';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import React, { useState, useEffect, useCallback } from 'react';

import { LoadingButton } from '@mui/lab';
import { Box, Grid, Stack, TextField, Typography, Autocomplete } from '@mui/material';

import { getAllCountry } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import { clearOtherPaymentInfo } from 'src/server/store/otherProduct';
import {
  getPaymentKey,
  registerOtherProduct,
  createOtherProductPayment,
} from 'src/server/api/otherProduct';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

import OtherProductModal from './OtherproductModal';

export default function OtherProductForm({
  formFields,
  offerAmount,
  productId,
  isPaymentRequired,
  refId,
}) {
  // const router = useRouter();
  const Razorpay = useRazorpay();

  const [modalOpen, setModalOpen] = useState(false);
  const [countrySearchText, setCountrySearchText] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedStateId] = useState(null);
  const [searchValueState, setSearchValueSate] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const [otherCountry, setShowOtherCountryField] = useState(false);
  const [otherState, setShowOtherStateField] = useState(false);
  const [otherDistrict, setShowOtherDistrict] = useState(false);

  const dispatch = useDispatch();

  const {
    countryList,
    districtList,
    stateList,
    otherProductRegister,
    otherProductPaymentInfo,
    paymentKey,
  } = useSelector((state) => ({
    loadingCountry: state.partner.loading,
    loadingState: state.address.loading,
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
    otherProductRegister: state.otherProducts.otherProductRegister,
    otherProductPaymentInfo: state.otherProducts.otherProductPaymentInfo,
    paymentKey: state.otherProducts.paymentKey,
  }));

  const [formData, setFormData] = useState([]);

  useEffect(() => {
    setFormData(formFields);
  }, [formFields]);

  // otherCountry
  useEffect(() => {
    if (selectedCountry?.label === 'Other') {
      setShowOtherCountryField(true);
    } else {
      setShowOtherCountryField(false);
    }
  }, [selectedCountry]);

  // other State
  useEffect(() => {
    if (selectedState?.label === 'Other') {
      setShowOtherStateField(true);
    } else {
      setShowOtherStateField(false);
    }
  }, [selectedState]);

  // other District
  useEffect(() => {
    if (selectedDistrict?.label === 'Other') {
      setShowOtherDistrict(true);
    } else {
      setShowOtherDistrict(false);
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

  const validationSchema = formFields.reduce((schema, field) => {
    schema[field.name] = field?.required
      ? Yup.string().required(`${field.label} is required`)
      : Yup.string();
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

  const handlemModal = () => {
    if (!isPaymentRequired) {
      setModalOpen(true);
    } else {
      setModalOpen(false);
    }
  };

  const onSubmit = async (data) => {
    if (data.PHONE) {
      data.PHONE = data.PHONE.toString();
    }

    const customFieldsArray = [];

    const lowerCaseData = Object.keys(data).reduce((acc, key) => {
      const field = formFields.find((f) =>
        f.is_default_field ? f.default_field === key : f.custom_field?.title === key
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
      reset,
      state: {
        ...lowerCaseData,
        other_product: productId,
        custom_field_data: customFieldsArray,
        country: selectedCountry?.value || null,
        state: selectedState?.value || null,
        district: selectedDistrict?.value || null,
        referral_id: refId || null,
      },
    };

    dispatch(registerOtherProduct(credentials));
    handlemModal();
  };

  console.log('title =>');
  console.log('data :', otherProductRegister);

  const [customLoader, setCustomLoader] = useState(false);

  // step one := handle online payment and get the payment key
  useEffect(() => {
    const credentials = {
      dispatch,
    };

    dispatch(getPaymentKey(credentials));
  }, [dispatch]);

  // useEffect(() => {
  //   if (isPaymentRequired && otherProductRegister?._id && !otherProductRegister?.is_paid) {
  //     console.log('payment');
  //     handleRazorPayPayment();
  //   }
  // }, [handleRazorPayPayment, isPaymentRequired, otherProductRegister?._id, otherProductRegister?.is_paid]);

  // // step two := handle Razor pay payment
  // const handleRazorPayPayment = async () => {
  //   setCustomLoader(true);
  //   try {
  //     dispatch(createOtherProductPayment(otherProductRegister?._id));
  //   } catch (error) {
  //     enqueueSnackbar({
  //       message: 'payment verification failed, try again',
  //       variant: 'error',
  //     });
  //   }
  // };

  console.log(otherProductRegister?._id);

  // Step two := handle Razor pay payment
  const handleRazorPayPayment = useCallback(async () => {
    setCustomLoader(true);
    try {
      const credentials = {
        registerId: otherProductRegister?._id,
      };

      dispatch(createOtherProductPayment(credentials));
    } catch (error) {
      enqueueSnackbar({
        message: 'payment verification failed, try again',
        variant: 'error',
      });
    }
  }, [dispatch, otherProductRegister?._id, enqueueSnackbar]);

  // Step three := handle initiate Razorpay payment
  useEffect(() => {
    if (isPaymentRequired && otherProductRegister?._id && !otherProductRegister?.is_paid) {
      handleRazorPayPayment();
    }
  }, [
    handleRazorPayPayment,
    isPaymentRequired,
    otherProductRegister?._id,
    otherProductRegister?.is_paid,
  ]);

  // step three := handle initiate Razorpay payment
  const paymentInfo = otherProductPaymentInfo?.razorPayOrder;

  const initiateRazorpayPayment = useCallback(() => {
    if (!paymentKey?.keyId || !paymentInfo?.amount || !paymentInfo?.id) {
      dispatch(
        enqueueSnackbar({
          message: 'Payment information is missing, please try again',
          variant: 'warning',
        })
      );
      return;
    }

    const options = {
      key: paymentKey?.keyId,
      amount: paymentInfo?.amount,
      currency: 'INR',
      order_id: paymentInfo?.id,

      prefill: {
        name: otherProductRegister?.name || 'Stem-Xpert',
        email: otherProductRegister?.email || 'contact@stem-xpert.com',
        contact: otherProductRegister?.phone || '+919400451133',
      },

      readonly: {
        email: true,
        contact: true,
      },

      handler: async (response) => {
        console.log(response);

        try {
          setModalOpen(true);
          setCustomLoader(false);
          dispatch(clearOtherPaymentInfo());
        } catch (error) {
          console.error('Payment verification failed:', error);
          dispatch(
            enqueueSnackbar({
              message: 'Payment verification failed, please try again.',
              variant: 'error',
            })
          );
        }
      },

      notes: {
        address: 'Razorpay Corporate Office',
      },

      theme: {
        color: '#3399cc',
      },
    };

    const razorpay = new Razorpay(options);
    razorpay.open();
    setCustomLoader(false);

    // Handle payment failure
    razorpay.on('payment.failed', (response) => {
      setCustomLoader(false);
      console.log('Payment failed:', response);
      dispatch(
        enqueueSnackbar({
          message: 'Payment failed, please try again.',
          variant: 'error',
        })
      );
    });
  }, [
    paymentKey?.keyId,
    paymentInfo?.amount,
    paymentInfo?.id,
    otherProductRegister?.name,
    otherProductRegister?.email,
    otherProductRegister?.phone,
    Razorpay,
    dispatch,
    enqueueSnackbar,
  ]);

  // step four := initiate Razorpay payment
  useEffect(() => {
    if (paymentInfo?.id && paymentKey?.keyId) {
      initiateRazorpayPayment();
    }
  }, [initiateRazorpayPayment, paymentInfo?.id, paymentKey?.keyId]);

  // step five := handle razorpay response
  // const handleResponseStatus = (response) => {
  //   switch (response?.status) {
  //     case 'success':
  //       setModalOpen(true);
  //       setCustomLoader(false);
  //       break;
  //     case 'failure':
  //     case 'pending':
  //       setCustomLoader(false);
  //       break;
  //     default:
  //       break;
  //   }
  // };

  function capitalizeFirstLetter(string) {
    if (!string) return '';

    const cleanedString = string.replace(/[_-]/g, ' ').trim();

    return cleanedString
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }
  const optionCountry = [
    { label: 'Other', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCountry = (newValue) => {
    setSelectedCountry(newValue || '');
  };

  const handleEntersCountry = (event) => {
    setCountrySearchText(event.target.value);
  };

  const optionState = [
    { label: 'Other', value: '' },
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeState = (_, newValue) => {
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
    setSelectedDistrict(newValue);
  };

  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  // const formDataArray = [
  //   <RHFTextField
  //     name='Test'
  //     label={capitalizeFirstLetter('test')}
  //     type='string'
  //     required
  //     fullWidth
  //   />
  // ]

  const handleFields = (fieldData) => {
    switch (fieldData?.default_field) {
      case 'NAME':
      case 'EMAIL':
      case 'PHONE':
      case 'GRADE':
        return (
          <RHFTextField
            name={
              (fieldData.is_default_field
                ? fieldData.default_field
                : fieldData.custom_field?.title) || ''
            }
            label={
              fieldData.is_default_field
                ? capitalizeFirstLetter(fieldData.default_field)
                : capitalizeFirstLetter(fieldData.custom_field?.title)
            }
            type={
              // eslint-disable-next-line no-nested-ternary
              fieldData?.default_field === 'EMAIL'
                ? 'email'
                : // eslint-disable-next-line no-nested-ternary
                  fieldData?.default_field === 'PHONE'
                  ? 'number'
                  : fieldData.is_default_field
                    ? fieldData.field_type
                    : fieldData.custom_field?.type
            }
            required={
              fieldData?.is_default_field
                ? fieldData?.is_required
                : fieldData?.custom_field?.required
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
                name="country"
                required={
                  fieldData?.is_default_field
                    ? fieldData?.is_required
                    : fieldData?.custom_field?.required
                }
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
            {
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
                    label="State/Emirates/Province"
                    name="address.state"
                    required={
                      fieldData?.is_default_field
                        ? fieldData?.is_required
                        : fieldData?.custom_field?.required
                    }
                    onChange={handleTextFieldChangeState}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            }
          </>
        );

      case 'DISTRICT':
        return (
          <>
            {
              <Autocomplete
                id="country-select-demo"
                sx={{ width: '100%' }}
                options={optionDistrict}
                autoHighlight
                getOptionLabel={(option) => option.label}
                // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
                onChange={handleAutocompleteChangeDistrict}
                renderOption={(props, option) => (
                  <Box component="li" {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="District"
                    required={
                      fieldData?.is_default_field
                        ? fieldData?.is_required
                        : fieldData?.custom_field?.required
                    }
                    name="district"
                    onChange={handleTextFieldChangeDistrict}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            }
          </>
        );

      case 'OTHER_COUNTRY':
        return (
          <>
            {otherCountry && (
              <RHFTextField
                name={
                  (fieldData.is_default_field
                    ? fieldData.default_field
                    : fieldData.custom_field?.title) || ''
                }
                label={
                  fieldData.is_default_field
                    ? capitalizeFirstLetter(fieldData.default_field)
                    : capitalizeFirstLetter(fieldData.custom_field?.title)
                }
                type={
                  fieldData.is_default_field ? fieldData.field_type : fieldData.custom_field?.type
                }
                required={
                  fieldData.is_default_field
                    ? fieldData.is_required
                    : fieldData.custom_field?.required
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
                  (fieldData.is_default_field
                    ? fieldData.default_field
                    : fieldData.custom_field?.title) || ''
                }
                label={
                  fieldData.is_default_field
                    ? capitalizeFirstLetter(fieldData.default_field)
                    : capitalizeFirstLetter(fieldData.custom_field?.title)
                }
                type={
                  fieldData.is_default_field ? fieldData.field_type : fieldData.custom_field?.type
                }
                required={
                  fieldData.is_default_field
                    ? fieldData.is_required
                    : fieldData.custom_field?.required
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
                  (fieldData.is_default_field
                    ? fieldData.default_field
                    : fieldData.custom_field?.title) || ''
                }
                label={
                  fieldData.is_default_field
                    ? capitalizeFirstLetter(fieldData.default_field)
                    : capitalizeFirstLetter(fieldData.custom_field?.title)
                }
                type={
                  fieldData.is_default_field ? fieldData.field_type : fieldData.custom_field?.type
                }
                required={
                  fieldData.is_default_field
                    ? fieldData.is_required
                    : fieldData.custom_field?.required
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
        <Typography variant="subtitle1" fontSize={18} gutterBottom>
          Enter your details to register
        </Typography>

        <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2.5}>
            {formData?.map((field) => (
              <Grid item xs={12} sm={6} key={field.name}>
                {field.is_default_field ? (
                  handleFields(field)
                ) : (
                  <RHFTextField
                    name={field.custom_field?.title || ''}
                    label={capitalizeFirstLetter(field.custom_field?.title)}
                    type={field.custom_field?.type}
                    required={field.custom_field?.required}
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
              loading={customLoader || isSubmitting}
              sx={{
                backgroundColor: '#F49935',
                '&:hover': {
                  backgroundColor: 'darkorange',
                },
              }}
              fullWidth
            >
              {offerAmount ? ` Pay (₹${offerAmount}) & Register ` : 'Register'}
            </LoadingButton>
          </Stack>
        </FormProvider>
      </Stack>
      {modalOpen && <OtherProductModal open={modalOpen} setOpen={setModalOpen} />}
    </>
  );
}

OtherProductForm.propTypes = {
  formFields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      required: PropTypes.bool.isRequired,
    })
  ),
  offerAmount: PropTypes.string,
  productId: PropTypes.string,
  refId: PropTypes.string,
  isPaymentRequired: PropTypes.bool,
};

OtherProductForm.defaultProps = {
  formFields: [],
};
