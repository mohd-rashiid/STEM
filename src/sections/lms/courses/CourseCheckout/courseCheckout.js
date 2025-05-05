import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import useRazorpay from 'react-razorpay';
import { useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import React, { useMemo, useState, useEffect } from 'react';

import { LoadingButton } from '@mui/lab';
import AddIcon from '@mui/icons-material/Add';
import DoneIcon from '@mui/icons-material/Done';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import {
  Box,
  Grid,
  Card,
  Paper,
  Stack,
  Button,
  Divider,
  Typography,
  LinearProgress,
} from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import Paytm from 'src/assets/other/Paytm.svg';
import Upilogo from 'src/assets/other/UPI_logo.svg';
import Googlepay from 'src/assets/other/Googlepay.svg';
import MasterCard from 'src/assets/other/Mastercard.svg';
import RazorPayLogo from 'src/assets/other/Razorpay.svg';
import CardVisaLogo from 'src/assets/other/CardVisa.svg';
import { CheckPartnerCode } from 'src/server/api/school';
import { clearRazorPayInfo } from 'src/server/store/courses';
import { getPublicSettingData } from 'src/server/api/settings';
import {
  // updateOrderDetails,
  createRazorpayOrder,
  // verifyRazorpayOrder,
  getAllBillingAddress,
  deleteBillingAddress,
  createBillingAddress,
  getPublicCourseDetails,
  updateBaseOrderPurchase,
} from 'src/server/api/courses';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

import AddressForm from './AddressForm';
// eslint-disable-next-line import/no-cycle
import AddAddressModal from './AddAddressModal';

export const RegisterAcademySchema = (selectedAddress = null) =>
  Yup.object().shape({
    full_name: Yup.string(),
    email: Yup.string()
      .email()
      .when([], {
        is: () => !selectedAddress?._id,
        then: (schema) => schema.required('Email is required'),
      }),
    address: Yup.string(),
    country: Yup.object()
      .shape({
        label: Yup.string(),
        value: Yup.string(),
      })
      .when([], {
        is: () => !selectedAddress?._id,
        then: (schema) => schema.required('Select a country'),
      }),
    state: Yup.object()
      .shape({
        label: Yup.string(),
        value: Yup.string(),
      })
      .when([], {
        is: () => !selectedAddress?._id,
        then: (schema) => schema.required('Select a state'),
      }),
    district: Yup.object()
      .shape({
        label: Yup.string(),
        value: Yup.string(),
      })
      .when([], {
        is: () => !selectedAddress,
        then: (schema) => schema.required('Select a district'),
      }),
    pincode: Yup.string(),
  });

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const param = useParams();
  const { enqueueSnackbar } = useSnackbar();
  const Razorpay = useRazorpay();

  const [refid, setRefid] = useState(sessionStorage.getItem('refid') || '');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const refId = useGetEncryptLocalData('encryptedRefId');
    if (refId) {
      setRefid(refId?.data);
    }
  }, []);
  const {
    billingAddresses,
    studentProfile,
    courseDetails,
    addressLoading,
    publicSettingsDetails,
    razorpayInfo,
    // razorpayVerifyInfo,
    purchase,
    partnerCodesCheck,
    settingsDetails,
  } = useSelector((state) => ({
    billingAddresses: state.Course.billingAddresses,
    studentProfile: state.auth.profile,
    courseDetails: state.Course.publicCourseDetails,
    addressLoading: state.Course.addressLoading,
    publicSettingsDetails: state.settings.publicSettingsDetails,
    razorpayInfo: state.Course.razorpayInfo,
    razorpayVerifyInfo: state.Course.razorpayVerifyInfo,
    purchase: state.Course.purchase,
    partnerCodesCheck: state.school.checkPartnerCodes,
    settingsDetails: state.settings.settingsDetails?.settings,
  }));

  const { price, offer_price, title } = courseDetails;
  // const {price, discount,total_price} =purchase
  const discountSettings = settingsDetails?.academy_course_discount || {};
  const isSiteWide = discountSettings.is_site_wide_discount;
  const siteWidePercentage = discountSettings.site_wide_discount_percentage || 0;

  // eslint-disable-next-line no-nested-ternary
  const discountPrice = isSiteWide
    ? courseDetails?.price
      ? (courseDetails.price * siteWidePercentage) / 100
      : null
    : courseDetails?.price && courseDetails?.offer_price
      ? courseDetails.price - courseDetails.offer_price
      : null;

  const billingAddressesList = billingAddresses?.billingAddresses || [];
  const courseId = param?.id;

  // const finalPrice = offer_price || price; // final price after discount
  const razorpayOrderInfo = razorpayInfo?.razorPayOrder;

  const [addressForEdit, setAddressEdit] = useState({});
  const isModalOpen = useBoolean(false);

  const [countryCode, setCountryCode] = useState('91');

  const [selectedAddress, setSelectedAddress] = useState(null);

  // api calls

  useEffect(() => {
    if (razorpayInfo?.razorPayOrder) {
      dispatch(clearRazorPayInfo());
    }
  }, [dispatch, razorpayInfo?.razorPayOrder]);

  useEffect(() => {
    const credentials = {
      courseId,
      dispatch,
    };
    dispatch(getPublicCourseDetails(credentials));
  }, [dispatch, courseId]);

  useEffect(() => {
    dispatch(getAllBillingAddress());
  }, [dispatch]);

  useEffect(() => {
    const credentials = {
      dispatch,
    };
    dispatch(getPublicSettingData(credentials));
  }, [dispatch]);

  const handleDelete = (Id) => {
    const credentials = {
      addressId: Id,
      dispatch,
    };
    dispatch(deleteBillingAddress(credentials));
  };

  const handleEdit = (address) => {
    isModalOpen.onTrue();
    setAddressEdit(address);
  };

  const handleAddAddress = () => {
    isModalOpen.onTrue();
    setAddressEdit({});
  };

  const defaultValues = useMemo(
    () => ({
      full_name: '',
      phone: '',
      email: studentProfile?.email || '',
      password: '',
      partner_code: '',
      address: '',
      state: {
        label: '',
        value: '',
      },
      district: {
        label: '',
        value: '',
      },
      country: {
        label: '',
        value: '',
      },
      pincode: '',
      referral_code: refid || '',
    }),
    [refid, studentProfile?.email]
  );

  const methods = useForm({
    resolver: yupResolver(RegisterAcademySchema(selectedAddress)),
    defaultValues,
  });

  const {
    handleSubmit,
    reset,
    watch,
    control,
    formState: { isSubmitting },
  } = methods;

  // watch form
  const referCode = watch('referral_code');

  useEffect(() => {
    if (courseDetails?._id) {
      const datas = {
        course: courseDetails?._id,
        billing_address_id: selectedAddress?._id || null,
        partner_code: referCode,
      };
      const credentials = {
        state: datas,
        dispatch,
      };
      dispatch(updateBaseOrderPurchase(credentials));
    }
  }, [courseDetails?._id, dispatch, referCode, selectedAddress?._id]);

  useEffect(() => {
    if (referCode?.length >= 6) {
      dispatch(CheckPartnerCode({ state: { partner_code: referCode } }));
    }
  }, [dispatch, referCode]);

  useEffect(() => {
    reset({
      ...defaultValues,
      email: studentProfile?.email,
    });
  }, [reset, defaultValues, studentProfile?.email]);

  const onSubmit = handleSubmit(async (data) => {
    if (billingAddressesList?.length > 0 && !selectedAddress) {
      enqueueSnackbar('Please provide a billing address.', { variant: 'warning' });
      return;
    }

    if (selectedAddress?._id) {
      // after select address create base order
      handleCreateRazorpayOrder(selectedAddress);
    } else {
      // create new address and then create base order
      const registerData = {
        ...data,
        phone: String(data.phone),
        country_code: countryCode,
        state: data?.state?.value || null,
        country: data?.country?.value || null,
        district: data?.district?.value || null,
      };

      const credentials = {
        state: registerData,
        dispatch,
        handleCreateOnline: handleCreateRazorpayOrder,
      };
      dispatch(createBillingAddress(credentials));
    }
  });

  /// ///////// RAZORPAY START ////////////////////

  // step 2 (call razorpay order after valid address )
  const handleCreateRazorpayOrder = (billing_address) => {
    if (!selectedAddress?._id) {
      setSelectedAddress(billing_address);
    }

    dispatch(createRazorpayOrder({ dispatch }));
  };

  // // step 3 (front end razorpay initiate)
  useEffect(() => {
    if (razorpayOrderInfo?.id && razorpayOrderInfo?.amount) {
      initiateRazorpayPayment();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [razorpayOrderInfo?.id]);

  const initiateRazorpayPayment = () => {
    const options = {
      key: publicSettingsDetails?.keyId,
      amount: razorpayOrderInfo?.amount,
      currency: razorpayOrderInfo?.currency,
      order_id: razorpayOrderInfo?.id,

      prefill: {
        name: selectedAddress?.name,
        email: selectedAddress?.email,
        contact: selectedAddress?.contactNumber,
      },
      readonly: {
        email: true,
        contact: true,
      },

      handler: async (res) => {
        try {
          // dispatch(verifyRazorpayOrder(res));
          if (res.razorpay_payment_id) {
            router.push(paths.public.payment_successpage(purchase?._id));
          } else {
            router.push(paths.public.payment_failurepage(purchase?._id));
          }
        } catch (error) {
          enqueueSnackbar('payment verification failed, try again', { variant: 'error' });
          router.push(paths.public.payment_failurepage(purchase?._id));
        }
      },
      notes: {
        address: 'Razorpay Corporate Office',
      },
      theme: {
        color: '#3399cc',
      },
    };
    const rzpay = new Razorpay(options);
    rzpay.open();
  };

  // //////////// RAZORPAY END ////////////////////

  // step 4 (update order data with payment info)

  // useEffect(() => {
  //   if (razorpayVerifyInfo?.isVerified) {
  //     const credentials = {
  //       state: {
  //         orderId: razorpayOrderInfo?._id,
  //         onlinePayment: {
  //           isVerified: razorpayVerifyInfo?.isVerified,
  //           ...razorpayVerifyInfo?.razorpayRes,
  //         },
  //       },
  //       dispatch,
  //     };

  //     dispatch(updateOrderDetails(credentials));
  //   }
  // }, [
  //   dispatch,
  //   razorpayOrderInfo?._id,
  //   razorpayVerifyInfo?.isVerified,
  //   razorpayVerifyInfo?.razorpayRes,
  // ]);

  const getDiscountedPrice = (amount) => amount - (amount * siteWidePercentage) / 100;

  const getTotalPrice = () => {
    if (isSiteWide) {
      return getDiscountedPrice(courseDetails?.price)?.toFixed(0);
    }
    return courseDetails?.offer_price && courseDetails?.offer_price !== 0
      ? courseDetails.offer_price.toFixed(0)
      : courseDetails?.price?.toFixed(0);
  };
  return (
    <>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Grid
          container
          spacing={4}
          sx={{ mt: 1, mb: 5, px: { xs: '1rem', sm: '2rem', md: '4rem', lg: '6rem' } }}
        >
          <Grid item xs={12}>
            <Typography sx={{ fontWeight: 800, fontSize: '28px' }}>Checkout</Typography>
          </Grid>
          {addressLoading && <LinearProgress />}

          <Grid item xs={12} md={6} lg={6}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ my: 2, mt: 0 }}
            >
              <Typography variant="subtitle1">Billing Address</Typography>
              {billingAddressesList?.length >= 2 && (
                <Button
                  onClick={handleAddAddress}
                  sx={{
                    height: '100%',
                    color: '#1A447B',
                  }}
                >
                  <AddIcon />
                  <Typography sx={{ fontWeight: 800, fontSize: '14px', color: '#1A447B' }}>
                    New address
                  </Typography>
                </Button>
              )}
            </Stack>

            {billingAddressesList?.length > 0 ? (
              <Stack
                sx={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  width: '100%',
                  flexWrap: 'wrap',
                  justifyContent: { xs: 'center', sm: 'flex-start' }, // center on mobile
                  gap: 2,
                }}
              >
                {billingAddressesList?.map((address, index) => (
                  <Box
                    key={index}
                    sx={{
                      width: {
                        xs: '100%',
                        sm: 'calc(50% - 16px)',
                        md: 'calc(50% - 16px)',
                        maxWidth: '400px',
                      }, // responsive width
                      display: 'flex',
                      justifyContent: 'center', // center the card inside Box
                    }}
                  >
                    <Card
                      sx={{
                        padding: 3,
                        width: '100%',
                        maxWidth: '360px',
                        height: '230px',
                        border:
                          selectedAddress?._id === address?._id ? '2px solid #1A447B' : 'none',
                      }}
                    >
                      <Box onClick={() => setSelectedAddress(address)} sx={{ cursor: 'pointer' }}>
                        <Typography variant="subtitle1">{address?.full_name}</Typography>
                        <Typography variant="body2" color="gray" mt={2}>
                          +{address?.country_code} {address?.phone}
                        </Typography>
                        <Typography variant="body2" color="gray" mt={1.5}>
                          {address?.address}
                        </Typography>
                        <Typography variant="body2" color="gray">
                          {address?.state?.name}, {address?.district?.name}
                          {address?.pincode ? ' - ' : ''} {address?.pincode}
                        </Typography>
                        <Typography variant="body2" color="gray">
                          {address?.email}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', gap: 1, mt: 2, mb: 2 }}>
                        <Button
                          variant="text"
                          color="error"
                          onClick={() => handleDelete(address?._id)}
                          sx={{ textTransform: 'none', fontWeight: 'bold' }}
                        >
                          Delete
                        </Button>
                        <Button
                          variant="outlined"
                          onClick={() => handleEdit(address)}
                          sx={{ textTransform: 'none', fontWeight: 'bold' }}
                        >
                          Edit
                        </Button>
                      </Box>
                    </Card>
                  </Box>
                ))}

                {billingAddressesList?.length < 2 && (
                  <Box
                    sx={{
                      width: { xs: '100%', sm: 'calc(50% - 16px)', maxWidth: '400px' },
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <Card sx={{ padding: 0, width: '100%', maxWidth: '360px', height: '230px' }}>
                      <Button
                        onClick={handleAddAddress}
                        sx={{
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#1A447B',
                        }}
                      >
                        <AddIcon fontSize="large" sx={{ mb: 2 }} />
                        <Typography variant="body2" color="gray">
                          Add new address
                        </Typography>
                      </Button>
                    </Card>
                  </Box>
                )}
              </Stack>
            ) : (
              <AddressForm
                control={control}
                watch={watch}
                countryCode={countryCode}
                setCountryCode={setCountryCode}
              />
            )}
          </Grid>

          <Grid item xs={12} md={6} lg={6}>
            <Paper elevation={3} sx={{ padding: '1.5rem', borderRadius: '10px' }}>
              <RHFTextField label="Referral code" name="referral_code" type="text" fullWidth />
              {referCode?.length >= 6 && (
                <Stack sx={{ mb: 2, mt: 1 }}>
                  {partnerCodesCheck?.is_verify ? (
                    <Typography
                      variant="caption"
                      pl={1}
                      display="flex"
                      alignItems="start"
                      color="green"
                      gap={0.3}
                      pt={0.2}
                    >
                      <DoneIcon sx={{ fontSize: 15 }} />
                      Verified
                    </Typography>
                  ) : (
                    <Typography
                      variant="caption"
                      pl={1}
                      display="flex"
                      alignItems="center"
                      sx={{ color: '#B20000' }}
                      gap={0.5}
                      pt={0.2}
                      fontWeight={600}
                    >
                      <HighlightOffIcon sx={{ fontSize: 15 }} />
                      Code is Invalid
                    </Typography>
                  )}
                </Stack>
              )}

              <Typography variant="h6" mt={2}>
                Summary
              </Typography>

              <Box display="flex" justifyContent="space-between" sx={{ mt: 3 }}>
                <Typography variant="body1" color="gray">
                  {title}
                </Typography>
                <Typography variant="body2"> ₹{price}</Typography>
              </Box>

              <Divider sx={{ marginBottom: '1rem', mt: 2 }} />
              <Stack direction="column" spacing={2}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body1" color="gray">
                    Sub total
                  </Typography>
                  <Typography variant="body2"> ₹ {price}</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body1" fontWeight={400} color="gray">
                    Discount
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#00A76F' }}>
                    ₹ {discountPrice?.toFixed(2)}
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body1" fontWeight="bold" color="black">
                    Total
                  </Typography>
                  <Typography variant="body2" fontWeight="bold">
                    ₹{getTotalPrice()}
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            <Grid>
              <Stack>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  sx={{
                    width: '100%',
                    marginTop: '2rem',
                    padding: '10px',
                    backgroundColor: '#001B71',
                    color: '#fff',
                  }}
                  loading={isSubmitting || addressLoading}
                >
                  Pay (₹{offer_price || price})
                </LoadingButton>
              </Stack>
              <Stack direction="row" spacing={3} mt={2} mb={1} justifyContent="center">
                <Box
                  component="img"
                  src={Googlepay}
                  alt="Google Pay"
                  sx={{ height: 20, width: 35, mt: '2px' }}
                />
                <Box component="img" src={Paytm} alt="Paytm" sx={{ height: 25, width: 40 }} />

                <Box component="img" src={CardVisaLogo} alt="Visa" sx={{ height: 25, width: 40 }} />
                <Box
                  component="img"
                  src={MasterCard}
                  alt="MasterCard"
                  sx={{ height: 20, width: 40 }}
                />

                <Box component="img" src={Upilogo} alt="UPI" sx={{ height: 25, width: 40 }} />
                <Box
                  component="img"
                  src={RazorPayLogo}
                  alt="Razorpay"
                  sx={{ height: 25, width: 40 }}
                />
              </Stack>
            </Grid>
          </Grid>
        </Grid>
      </FormProvider>

      <AddAddressModal
        open={isModalOpen.value}
        email={studentProfile?.email}
        addressForEdit={addressForEdit}
        handleClose={() => isModalOpen.onFalse()}
      />
    </>
  );
};

export default CheckoutPage;
