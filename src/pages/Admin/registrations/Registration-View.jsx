import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
  Grid,
  Card,
  Stack,
  Divider,
  Container,
  Typography,
  CircularProgress,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getRegistrationSingleview } from 'src/server/api/registrations';

import Label from 'src/components/label';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

export default function RegistrationView() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const settings = useSettingsContext();

  // Get registration data from Redux state
  const { singleVeiwData, loading } = useSelector((state) => ({
    loading: state.registrations.loading,
    singleVeiwData: state.registrations.singleVeiwData,
  }));

  useEffect(() => {
    const credentials = {
      Id: id,
      dispatch,
    };
    dispatch(getRegistrationSingleview(credentials));
  }, [dispatch, id]);

  if (!singleVeiwData) {
    return <Typography>Loading...</Typography>;
  }

  const { amount, is_paid, other_product, custom_field_data, payment_transaction_id } =
    singleVeiwData;

  const handleCustomField = (customField) => {
    const filterCustom = custom_field_data?.find((item) => item?.custom_field?._id === customField);
    return {
      title: filterCustom?.custom_field?.title,
      value: filterCustom?.value,
    };
  };

  const capitalizeFirstLetter = (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

  const handleFieldValue = (filedName) => {
    switch (filedName) {
      case 'NAME':
        return singleVeiwData?.name;
      case 'PHONE':
        return singleVeiwData?.phone;
      case 'EMAIL':
        return singleVeiwData?.email;
      case 'GRADE':
        return singleVeiwData?.grade;
      case 'COUNTRY':
        return singleVeiwData?.country?.name;
      case 'STATE':
        return singleVeiwData?.state?.name;
      case 'DISTRICT':
        return singleVeiwData?.district?.name;
      case 'OTHER_COUNTRY':
        return singleVeiwData?.other_country;
      case 'OTHER_STATE':
        return singleVeiwData?.other_state;
      case 'OTHER_DISTRICT':
        return singleVeiwData?.other_district;

      default:
        return '';
    }
  };

  const handlePartnerType = (type) => {
    switch (type) {
      case 'country_head':
        return 'Partner';
      case 'sub_head':
        return 'Sub Partner';
      default:
        return type?.replace('_', ' ');
    }
  };

  return (
    <>
      <MetaHelmet title="Registration Details" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Registration Details"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Registrations', href: paths.dashboard.registrations },
            { name: 'Registration View' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />
        {loading ? (
          <Box display="flex" justifyContent="center">
            <CircularProgress color="warning" />
          </Box>
        ) : (
          <Stack>
            <Typography>Other Product</Typography>
            <Typography sx={{ fontWeight: 'bold', marginTop: '10px' }}>
              {other_product?.title}
            </Typography>
            <Divider sx={{ marginTop: '15px' }} />

            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6} p={3}>
                <Card sx={{ padding: 4 }}>
                  {other_product?.form_data_fields?.map((item, key) => (
                    <Stack direction="row" alignItems="center" key={key} mb={2}>
                      <Typography variant="body2" color="grey" sx={{ flexBasis: '30%' }}>
                        {(item?.default_field && capitalizeFirstLetter(item?.default_field)) ||
                          handleCustomField(item?.custom_field)?.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="black"
                        sx={{ flexGrow: 1, textAlign: 'right' }}
                      >
                        {handleFieldValue(item?.default_field) ||
                          handleCustomField(item?.custom_field)?.value ||
                          '-----'}
                      </Typography>
                    </Stack>
                  ))}
                </Card>
              </Grid>

              {(other_product?.is_payment_required || singleVeiwData?.partner?._id) && (
                <Grid item xs={12} md={6}>
                  <Card
                    sx={{
                      padding: 2,
                      background: 'linear-gradient(to right, #5485EF, #7FA8F3)',
                      color: 'white',
                      p: 3,
                      mb: 2,
                    }}
                  >
                    <Grid container spacing={2}>
                      {/* Left Side: Payment Details */}
                      {other_product?.is_payment_required && (
                        <Grid item xs={12} md={12} xl={singleVeiwData?.partner ? 6 : 12}>
                          <Typography variant="h6" sx={{ mb: 2 }}>
                            Payment Details
                          </Typography>
                          <Stack direction="row" alignItems="center" mb={1.5}>
                            <Typography variant="body2" width="40%">
                              Amount
                            </Typography>
                            <Typography variant="h6">₹{amount}</Typography>
                          </Stack>
                          <Stack direction="row" alignItems="center" mb={1.5}>
                            <Typography variant="body2" width="40%">
                              Payment Status
                            </Typography>
                            <Box>
                              <Label
                                variant="filled"
                                color={is_paid ? 'success' : 'error'}
                                sx={{ borderRadius: '50px', px: 2 }}
                              >
                                {is_paid ? 'Paid' : 'Unpaid'}
                              </Label>
                            </Box>
                          </Stack>
                          {payment_transaction_id && (
                            <Stack direction="row" alignItems="center" mb={1.5}>
                              <Typography variant="body2" width="40%">
                                Payment ID
                              </Typography>
                              <Typography variant="h6">{payment_transaction_id}</Typography>
                            </Stack>
                          )}
                        </Grid>
                      )}

                      {/* Right Side: Partner Details */}
                      {singleVeiwData?.partner && (
                        <Grid item xs={12} md={12} xl={other_product?.is_payment_required ? 6 : 12}>
                          <Typography variant="h6" sx={{ mb: 2 }}>
                            Partner Details
                          </Typography>
                          <Stack direction="row" alignItems="center" mb={1.5}>
                            <Typography variant="body2" width="40%">
                              Name
                            </Typography>
                            <Typography variant="h6">{singleVeiwData?.partner?.name}</Typography>
                          </Stack>
                          <Stack direction="row" alignItems="center" mb={1.5}>
                            <Typography variant="body2" width="40%">
                              Type
                            </Typography>
                            <Typography variant="h6">
                              {handlePartnerType(singleVeiwData?.partner?.type)}
                            </Typography>
                          </Stack>
                          <Stack direction="row" alignItems="center" mb={1.5}>
                            <Typography variant="body2" width="40%">
                              Email
                            </Typography>
                            <Typography variant="h6">{singleVeiwData?.partner?.email}</Typography>
                          </Stack>
                          <Stack direction="row" alignItems="center" mb={1.5}>
                            <Typography variant="body2" width="40%">
                              Partner ID
                            </Typography>
                            <Typography variant="h6">
                              {singleVeiwData?.partner?.partner_code}
                            </Typography>
                          </Stack>
                        </Grid>
                      )}
                    </Grid>
                  </Card>
                </Grid>
              )}
            </Grid>
          </Stack>
        )}
      </Container>
    </>
  );
}
