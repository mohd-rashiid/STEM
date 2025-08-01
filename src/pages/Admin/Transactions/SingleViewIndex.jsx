import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@mui/material/Container';
import { Box, Card, Grid, Link, Stack, Button, Divider, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { getOrderDetails } from 'src/server/api/order';

import TextMaxLine from 'src/components/text-max-line';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

export default function OrderSingleView() {
  const settings = useSettingsContext();
  const params = useParams();
  const dispatch = useDispatch();
  const { orderDetails } = useSelector((state) => ({
    loading: state.Course.loading,
    orderDetails: state.orders.orderDetails,
  }));

  useEffect(() => {
    const credentials = {
      orderId: params.id,
      dispatch,
    };
    dispatch(getOrderDetails(credentials));
  }, [dispatch, params.id]);

  const handleStatus = () => {
    if (orderDetails?.status === 'PENDING') {
      return {
        label: 'Pending',
        color: 'warning',
      };
    }
    if (orderDetails?.status === 'SUCCESS') {
      return {
        label: 'Success',
        color: 'success',
      };
    }
    if (orderDetails?.status === 'CANCELLED') {
      return {
        label: 'Cancelled',
        color: 'error',
      };
    }
    return {
      label: '',
      color: '',
    };
  };

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      <CustomBreadcrumbs
        heading="Course Orders"
        links={[
          {
            name: 'Dashboard',
            href: paths.dashboard.root,
          },

          {
            name: 'Course',
            href: paths.dashboard.course,
          },
          {
            name: 'Course Order',
            href: paths.dashboard.course,
          },

          {
            name: 'Course Order View',
          },
        ]}
        action=""
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      />
      <Stack>
        <Card
          sx={{ marginBottom: '1rem', boxShadow: 'none', borderRadius: '16px' }}
          variant="outlined"
        >
          <Box px={2.5} pt={2.5} pb={0}>
            <Stack>
              <Typography color="text.secondary" fontSize="12px" fontWeight={700}>
                ORDER DETAILS
              </Typography>
            </Stack>
            <Box p={3}>
              <Grid container>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Order ID
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {orderDetails?.order_id || '---'}
                  </Typography>
                </Grid>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Status
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {handleStatus()?.label}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Box>
          <Divider
            sx={{
              mb: 1,
            }}
          />
          <Box px={2.5} pt={2.5} pb={1}>
            <Stack>
              <Typography color="text.secondary" fontSize="12px" fontWeight={700}>
                STUDENT INFORMATION{' '}
              </Typography>
            </Stack>
            <Box p={3}>
              <Grid container>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Student
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {orderDetails?.student?.name || '---'}
                  </Typography>
                </Grid>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Course
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {orderDetails?.course?.title || '---'}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Box>
          <Divider
            sx={{
              mb: 1,
            }}
          />
          <Box px={2.5} pt={2.5} pb={1}>
            <Stack>
              <Typography color="text.secondary" fontSize="12px" fontWeight={700}>
                PAYMENT DETAILS{' '}
              </Typography>
            </Stack>
            <Box p={3}>
              <Grid container>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Price
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    ₹ {orderDetails?.price?.toFixed(2) || 0}
                  </Typography>
                </Grid>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Discount
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    ₹ {orderDetails?.offer_price?.toFixed(2) || 0}
                  </Typography>
                </Grid>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Total Price
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    ₹ {orderDetails?.total_price?.toFixed(2) || 0}
                  </Typography>
                </Grid>
              </Grid>
              <Grid container py={4}>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Is Paid
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {orderDetails?.is_paid === true ? 'Paid' : 'Unpaid'}
                  </Typography>
                </Grid>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Paid At
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {orderDetails?.paid_at || '---'}
                  </Typography>
                </Grid>
              </Grid>
              <Grid container>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Payment Data
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {orderDetails?.paymentData || '---'}
                  </Typography>
                </Grid>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Billing Address
                  </Typography>
                  <TextMaxLine line={3} width="280px">
                    <Typography fontSize="14px" fontWeight={400} color="text.primary">
                      {orderDetails?.billing_address?.address || '---'},<br />
                      {orderDetails?.billing_address?.state || '---'},<br />
                      {orderDetails?.billing_address?.district || '---'},
                      {orderDetails?.billing_address?.pincode || '---'},
                    </Typography>
                  </TextMaxLine>
                </Grid>
              </Grid>
            </Box>
          </Box>
          <Divider
            sx={{
              mb: 1,
            }}
          />
          <Box px={2.5} pt={2.5} pb={1}>
            <Stack>
              <Typography color="text.secondary" fontSize="12px" fontWeight={700}>
                PARTNER INFORMATION{' '}
              </Typography>
            </Stack>
            <Box p={3}>
              <Grid container>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Partner Code
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {orderDetails?.partner?.partner_code || '---'}
                  </Typography>
                </Grid>
                <Grid item md={3} lg={3}>
                  <Typography fontSize="12px" fontWeight={600} color="text.secondary">
                    Partner
                  </Typography>
                  <Typography fontSize="14px" fontWeight={400} color="text.primary">
                    {orderDetails?.partner?.name || '---'}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Box>
          <Divider
            sx={{
              mb: 1,
            }}
          />
          <Stack direction="row" alignItems="center" justifyContent="center" pt={3} pb={2}>
            <Link href={paths?.dashboard?.course_orders} sx={{ textDecoration: 'none' }}>
              <Button color="warning" variant="contained" sx={{ color: 'white', px: 3 }}>
                Close
              </Button>
            </Link>
          </Stack>
        </Card>
      </Stack>
    </Container>
  );
}
