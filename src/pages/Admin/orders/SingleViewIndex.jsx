import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@mui/material/Container';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Box, Card, Grid, Stack, Button, Divider, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { fDate } from 'src/utils/format-time';

import { getOrderDetails } from 'src/server/api/order';

import Label from 'src/components/label';
import { useSettingsContext } from 'src/components/settings';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

export default function OrderSingleView() {
  const settings = useSettingsContext();
  const params = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
        color: 'info',
      };
    }
    if (orderDetails?.status === 'COMPLETED') {
      return {
        label: 'Completed',
        color: 'success',
      };
    }
    if (orderDetails?.status === 'FAILED') {
      return {
        label: 'Failed',
        color: 'error',
      };
    }
    return {
      label: '',
      color: 'error',
    };
  };

  const handleStudentRoute = () => {
    navigate(paths?.dashboard?.student_view(orderDetails?.student?._id));
  };

  const handlePartnerRoute = () => {
    navigate(paths?.dashboard?.partner_view(orderDetails?.partner?._id));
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
          sx={{ marginBottom: '1rem', boxShadow: 'none', borderRadius: '16px', minHeight: 616 }}
          variant="outlined"
        >
          <Box px={3} pt={5} pb={1}>
            <Grid container spacing={3}>
              {/* Order Details Column */}
              <Grid item xs={12} md={4}>
                <Stack spacing={2}>
                  <Typography color="text.primary" fontSize={18} fontWeight={700}>
                    Order Details
                  </Typography>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Order ID
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.order_id || '---'}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Status
                    </Typography>
                    :
                    <Label color={handleStatus()?.color} variant="soft" sx={{ marginLeft: '4px' }}>
                      {handleStatus()?.label}
                    </Label>
                  </Stack>
                </Stack>
              </Grid>

              {/* Student Information Column */}
              <Grid item xs={12} md={4}>
                <Stack spacing={2}>
                  <Typography color="text.primary" fontSize={18} fontWeight={700}>
                    Student Information
                  </Typography>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Student
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.student?.name || '---'}
                    </Typography>
                    {orderDetails?.student?.name && (
                      <Button
                        size="small"
                        variant="contained"
                        endIcon={<VisibilityIcon fontSize="small" />}
                        sx={{
                          marginLeft: 1,
                          backgroundColor: '#919EAB29',
                          color: '#637381',
                          '&:hover': {
                            backgroundColor: '#919EAB29',
                            color: '#637381',
                            boxShadow: 'none', // Remove shadow on hover
                          },
                        }}
                        onClick={handleStudentRoute}
                      >
                        View
                      </Button>
                    )}
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Course
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.course?.title || '---'}
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>

              {/* Partner Details Column */}
              <Grid item xs={12} md={4}>
                <Stack spacing={2}>
                  <Typography color="text.primary" fontSize={18} fontWeight={700}>
                    Partner Details
                  </Typography>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Partner Code
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.partner?.partner_code || '---'}
                    </Typography>
                    {orderDetails?.partner?.partner_code && (
                      <Button
                        size="small"
                        variant="contained"
                        endIcon={<VisibilityIcon fontSize="small" />}
                        sx={{
                          marginLeft: 1,
                          backgroundColor: '#919EAB29',
                          color: '#637381',
                          '&:hover': {
                            backgroundColor: '#919EAB29',
                            color: '#637381',
                            boxShadow: 'none', // Remove shadow on hover
                          },
                        }}
                        onClick={handlePartnerRoute}
                      >
                        View
                      </Button>
                    )}
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Partner
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.partner?.name || '---'}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      E-mail
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.partner?.email || '---'}
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </Box>
          <Divider sx={{ mb: 2, mt: 2 }} />
          <Box px={2.5} pt={2.5} pb={1}>
            <Grid container spacing={3}>
              {/* Price Details Column */}
              <Grid item xs={12} md={4}>
                <Stack spacing={2}>
                  <Typography color="text.primary" fontSize={18} fontWeight={700}>
                    Price Details
                  </Typography>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Price
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : ₹ {orderDetails?.price || 0}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Discount
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : ₹ {orderDetails?.discount || 0}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Total Price
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : ₹ {orderDetails?.total_price || 0}
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>

              {/* Payment Details Column */}
              <Grid item xs={12} md={4}>
                <Stack spacing={2}>
                  <Typography color="text.primary" fontSize={18} fontWeight={700}>
                    Payment Details
                  </Typography>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Payment Status
                    </Typography>
                    :
                    <Label
                      color={orderDetails?.is_paid === true ? 'success' : 'error'}
                      variant="soft"
                      sx={{ marginLeft: '4px' }}
                    >
                      {orderDetails?.is_paid === true ? 'Paid' : 'Unpaid' || '---'}
                    </Label>
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Paid At
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {fDate(orderDetails?.paid_at) || '---'}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Payment ID
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.payment_id || '---'}
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>

              {/* Billing Address Column */}
              <Grid item xs={12} md={4}>
                <Stack spacing={2}>
                  <Typography color="text.primary" fontSize={18} fontWeight={700}>
                    Billing Address
                  </Typography>
                  <Stack direction="row" alignItems="center">
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      <Typography color="text.primary" fontSize={14} fontWeight={400}>
                        {orderDetails?.billing_address?.full_name &&
                          `${orderDetails.billing_address.full_name}, `}
                        <br />
                        {orderDetails?.billing_address?.address &&
                          `${orderDetails.billing_address.address}, `}
                        {orderDetails?.billing_address?.phone &&
                          `${orderDetails.billing_address.phone},`}
                        <br />
                        {orderDetails?.billing_address?.email &&
                          `${orderDetails.billing_address.email}, `}
                        <br />
                        {orderDetails?.billing_address?.state &&
                          `${orderDetails.billing_address.state}, `}
                        {orderDetails?.billing_address?.pincode &&
                          `${orderDetails.billing_address.pincode}`}
                        {orderDetails?.billing_address?.country &&
                          `${orderDetails.billing_address.country}, `}
                      </Typography>
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Card>
      </Stack>
    </Container>
  );
}
