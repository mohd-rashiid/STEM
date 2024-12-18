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

  const {
    amount,
    is_paid,
    other_product,
    custom_field_data,
    payment_transaction_id,
    is_payment_required,
  } = singleVeiwData;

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
        return `${singleVeiwData?.country_code ? `+${singleVeiwData?.country_code}` : ''} ${singleVeiwData?.phone}`;
      case 'EMAIL':
        return singleVeiwData?.email;
      case 'GRADE':
        return singleVeiwData?.grade;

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

  const addressData = [
    {
      title: 'Country',
      value: singleVeiwData?.country?.name || '------',
    },
    {
      title: 'State',
      value: singleVeiwData?.state?.name || '------',
    },
    {
      title: 'District',
      value: singleVeiwData?.district?.name || '------',
    },
  ];

  if (!singleVeiwData?.country?._id) {
    addressData?.push({ title: 'Other Country', value: singleVeiwData?.other_country });
  }

  if (!singleVeiwData?.state?._id) {
    addressData?.push({ title: 'Other State', value: singleVeiwData?.other_state });
  }

  if (!singleVeiwData?.district?._id) {
    addressData?.push({ title: 'Other District', value: singleVeiwData?.other_district });
  }

  return (
    <>
      <MetaHelmet title="Registration Details" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Registration Details"
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Registrations', href: paths.dashboard.registrations_partner },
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
              {other_product?.title || 'N/A'}
            </Typography>
            <Divider sx={{ marginTop: '15px' }} />

            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6} p={3}>
                <Card sx={{ padding: 4 }}>
                  {other_product?.form_data_fields?.map((item, key) => (
                    <>
                      {item?.default_field !== 'ADDRESS_FIELDS' && (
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
                      )}
                    </>
                  ))}
                  {other_product?.form_data_fields?.map((item) => (
                    <>
                      {item?.default_field === 'ADDRESS_FIELDS' && (
                        <>
                          {addressData?.map((data, k) => (
                            <Stack direction="row" alignItems="center" key={k} mb={2}>
                              <Typography variant="body2" color="grey" sx={{ flexBasis: '30%' }}>
                                {data?.title}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="black"
                                sx={{ flexGrow: 1, textAlign: 'right' }}
                              >
                                {data?.value}
                              </Typography>
                            </Stack>
                          ))}
                        </>
                      )}
                    </>
                  ))}
                </Card>
              </Grid>

              <Grid item xs={12} md={5}>
                <Stack spacing={1}>
                  {/* Payment Details Card */}
                  {is_payment_required && (
                    <Card
                      sx={{
                        px: 3,
                        py: 1.5,
                        background: 'linear-gradient(to right, #5485EF, #7FA8F3)',
                        color: 'white',
                      }}
                    >
                      <Typography variant="body2" sx={{ mb: 2, fontWeight: 'bold' }}>
                        Payment Details
                      </Typography>
                      <Stack direction="row" alignItems="center" mb={1}>
                        <Typography variant="body2" width="40%">
                          Amount
                        </Typography>
                        <Typography>₹{amount}</Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" mb={1}>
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
                        <Stack direction="row" alignItems="center">
                          <Typography variant="body2" width="40%">
                            Payment ID
                          </Typography>
                          <Typography>{payment_transaction_id}</Typography>
                        </Stack>
                      )}
                    </Card>
                  )}

                  {singleVeiwData?.partner && (
                    <Card
                      sx={{
                        px: 3,
                        py: 1.5,
                        background: 'linear-gradient(to right, #5485EF, #7FA8F3)',
                        color: 'white',
                      }}
                    >
                      <Typography variant="body2" sx={{ mb: 2, fontWeight: 'bold' }}>
                        Partner Details
                      </Typography>
                      <Stack direction="row" alignItems="center" mb={1}>
                        <Typography variant="body2" width="40%">
                          Name
                        </Typography>
                        <Typography>{singleVeiwData?.partner?.name}</Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" mb={1}>
                        <Typography variant="body2" width="40%">
                          Type
                        </Typography>
                        <Typography
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                          }}
                        >
                          {handlePartnerType(singleVeiwData?.partner?.type)}

                          {singleVeiwData?.partner?.partner_type?._id && (
                            <Label variant="filled" color="primary">
                              {singleVeiwData?.partner?.partner_type?.title}
                            </Label>
                          )}
                        </Typography>
                      </Stack>

                      <Stack direction="row" alignItems="center" mb={1}>
                        <Typography variant="body2" width="40%">
                          Email
                        </Typography>
                        <Typography>{singleVeiwData?.partner?.email}</Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center">
                        <Typography variant="body2" width="40%">
                          Partner ID
                        </Typography>
                        <Typography>{singleVeiwData?.partner?.partner_code}</Typography>
                      </Stack>
                    </Card>
                  )}
                </Stack>
              </Grid>
            </Grid>
          </Stack>
        )}
      </Container>
    </>
  );
}
