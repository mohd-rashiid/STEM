import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Grid, Card, Stack, Divider, Container, Typography } from '@mui/material';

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
  const { singleVeiwData } = useSelector((state) => ({
    loading: state.registrations.loading,
    singleVeiwData: state.registrations.singleVeiwData,
  }));

  console.log('single view data', singleVeiwData);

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

  const { name, amount, email, phone, country, district, state, is_paid, other_product } =
    singleVeiwData;

  return (
    <>
      <MetaHelmet title="Registration Details" />

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <CustomBreadcrumbs
          heading="Registration Details"
          links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Registrations' }]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Typography>Other Product</Typography>
        <Typography sx={{ fontWeight: 'bold', marginTop: '10px' }}>
          {other_product?.title || 'N/A'}
        </Typography>
        <Divider sx={{ marginTop: '15px' }} />

        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6} p={3}>
            <Card sx={{ padding: 4 }}>
              <Stack spacing={2}>
                <Stack direction="row">
                  <Typography variant="body1" sx={{ flexBasis: '30%', fontWeight: 'bold' }}>
                    Name:
                  </Typography>
                  <Typography variant="body1" sx={{ flexGrow: 1, textAlign: 'right' }}>
                    {name || 'N/A'}
                  </Typography>
                </Stack>
                <Stack direction="row">
                  <Typography variant="body1" sx={{ flexBasis: '30%', fontWeight: 'bold' }}>
                    Email:
                  </Typography>
                  <Typography variant="body1" sx={{ flexGrow: 1, textAlign: 'right' }}>
                    {email || 'N/A'}
                  </Typography>
                </Stack>
                <Stack direction="row">
                  <Typography variant="body1" sx={{ flexBasis: '30%', fontWeight: 'bold' }}>
                    Phone:
                  </Typography>
                  <Typography variant="body1" sx={{ flexGrow: 1, textAlign: 'right' }}>
                    {phone || 'N/A'}
                  </Typography>
                </Stack>
                <Stack direction="row">
                  <Typography variant="body1" sx={{ flexBasis: '30%', fontWeight: 'bold' }}>
                    Country:
                  </Typography>
                  <Typography variant="body1" sx={{ flexGrow: 1, textAlign: 'right' }}>
                    {country?.name || 'N/A'}
                  </Typography>
                </Stack>
                <Stack direction="row">
                  <Typography variant="body1" sx={{ flexBasis: '30%', fontWeight: 'bold' }}>
                    State/Emirates/Province:
                  </Typography>
                  <Typography variant="body1" sx={{ flexGrow: 1, textAlign: 'right' }}>
                    {state?.name || 'N/A'}
                  </Typography>
                </Stack>
                <Stack direction="row">
                  <Typography variant="body1" sx={{ flexBasis: '30%', fontWeight: 'bold' }}>
                    District/City:
                  </Typography>
                  <Typography variant="body1" sx={{ flexGrow: 1, textAlign: 'right' }}>
                    {district?.name || 'N/A'}
                  </Typography>
                </Stack>
              </Stack>
            </Card>
          </Grid>

          {amount > 0 && (
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  padding: 2,
                  background: 'linear-gradient(to right, #5485EF, #7FA8F3)',
                  height: '208px',
                  color: 'white',
                  p: 3,
                }}
              >
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Payment Details
                </Typography>
                <Stack spacing={2}>
                  {/* Amount */}
                  <Typography>
                    Amount:
                    <Box component="span" sx={{ fontWeight: 'bold', marginLeft: '95px' }}>
                      ₹{amount}
                    </Box>
                  </Typography>

                  {/* Payment Status */}
                  <Typography>
                    Payment Status:
                    <Box component="span" sx={{ fontWeight: 'bold', marginLeft: '50px' }}>
                      <Label variant="soft" color={is_paid ? 'success' : 'error'}>
                        {is_paid ? 'Paid' : 'Unpaid'}
                      </Label>
                    </Box>
                  </Typography>

                  {/* Payment ID */}
                  {is_paid && (
                    <Typography>
                      Payment ID:
                      <Box component="span" sx={{ fontWeight: 'bold', marginLeft: '50px' }}>
                        PaymentID
                      </Box>
                    </Typography>
                  )}
                </Stack>
              </Card>
            </Grid>
          )}
        </Grid>
      </Container>
    </>
  );
}
