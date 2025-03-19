import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@mui/material/Container';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
// import VisibilityIcon from '@mui/icons-material/Visibility';
import { Box, Card, Grid, Stack, Divider, CardMedia, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

// import { fDateTime } from 'src/utils/format-time';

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

  console.log('orderDetails', orderDetails);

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
  const discount =
    orderDetails?.course?.price && orderDetails?.course?.offer_price
      ? orderDetails.course.price - orderDetails.course.offer_price
      : 0;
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
                    <Typography color="text.primary" fontSize={14} fontWeight={500}>
                      : {orderDetails?.order_id || '---'}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Order Date
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      :{' '}
                      {orderDetails?.createdAt ? (
                        <>
                          {new Date(orderDetails.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          })}
                          <Typography
                            component="span"
                            sx={{
                              marginLeft: 1,
                              color: 'text.secondary',
                              fontSize: 14,
                              fontWeight: 400,
                            }}
                          >
                            {new Date(orderDetails.createdAt).toLocaleTimeString('en-GB', {
                              hour: '2-digit',
                              minute: '2-digit',
                              hour12: true,
                            })}
                          </Typography>
                        </>
                      ) : (
                        '---'
                      )}
                    </Typography>
                  </Stack>

                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Student
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.student?.name || '---'}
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

              {/* Partner Details Column */}

              {orderDetails?.partner && (
                <Grid item xs={12} md={4}>
                  <Card sx={{ border: ' 1px solid #919EAB33', p: 2, height: '156px' }}>
                    <Stack spacing={1}>
                      <Typography color="text.primary" fontSize={18} fontWeight={700}>
                        Partner
                      </Typography>
                      <Stack direction="row" alignItems="center">
                        <Typography sx={{ color: '#212B36' }} fontSize={14} fontWeight={400}>
                          {orderDetails?.partner?.name || '---'}
                        </Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center">
                        <Typography
                          onClick={handlePartnerRoute}
                          sx={{ color: '#1877F2', textDecoration: 'underline', cursor: 'pointer' }}
                          fontSize={14}
                          fontWeight={400}
                        >
                          ID: {orderDetails?.partner?.partner_code || '---'}
                        </Typography>
                        {/* {orderDetails?.partner?.partner_code && (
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
                       
                      >
                        View
                      </Button>
                    )} */}
                      </Stack>

                      <Stack direction="row" alignItems="center">
                        <Label color="warning" sx={{ mb: 2 }}>
                          {orderDetails?.partner?.partner_type?.title || '---'}
                        </Label>
                      </Stack>

                      {/* <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      E-mail
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.partner?.email || '---'}
                    </Typography>
                  </Stack> */}
                    </Stack>
                  </Card>
                </Grid>
              )}
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    backgroundColor: '#FFAB0029',
                    p: 2,
                    height: '156px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <Stack spacing={1.5}>
                    {' '}
                    {/* Decreased spacing between stacks */}
                    <Typography color="text.primary" fontSize={18} fontWeight={700}>
                      Student
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1.2}>
                      {' '}
                      {/* Added spacing for alignment */}
                      <PersonIcon sx={{ color: '#637381', height: '16px', width: '16px' }} />
                      <Typography
                        onClick={handleStudentRoute}
                        sx={{ color: '#1877F2', textDecoration: 'underline', cursor: 'pointer' }}
                        fontSize={14}
                        fontWeight={400}
                      >
                        {orderDetails?.student?.name || '---'}
                      </Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1.2}>
                      <EmailIcon sx={{ color: '#637381', height: '16px', width: '16px' }} />
                      <Typography sx={{ olor: '#212B36' }} fontSize={14} fontWeight={400}>
                        {orderDetails?.student?.email || '---'}
                      </Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1.2}>
                      <LocalPhoneIcon sx={{ color: '#637381', height: '12px', width: '12px' }} />
                      <Typography sx={{ olor: '#212B36' }} fontSize={14} fontWeight={400}>
                        +{orderDetails?.student?.country_code}{' '}
                        {orderDetails?.student?.phone || '---'}
                      </Typography>
                    </Stack>
                  </Stack>
                </Card>
              </Grid>
            </Grid>
          </Box>
          <Divider sx={{ mb: 2, mt: 2 }} />
          <Box px={2.5} pt={2.5} pb={1}>
            <Grid container spacing={3}>
              {/* Price Details Column */}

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
                      :{' '}
                      {orderDetails?.paid_at ? (
                        <>
                          {new Date(orderDetails.paid_at).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          })}
                          <Typography
                            component="span"
                            sx={{
                              marginLeft: 1,
                              color: 'text.secondary',
                              fontSize: 14,
                              fontWeight: 400,
                            }}
                          >
                            {new Date(orderDetails.paid_at).toLocaleTimeString('en-GB', {
                              hour: '2-digit',
                              minute: '2-digit',
                              hour12: true,
                            })}
                          </Typography>
                        </>
                      ) : (
                        '---'
                      )}
                    </Typography>
                  </Stack>

                  <Stack direction="row" alignItems="center">
                    <Typography width="97px" color="text.secondary" fontSize={12} fontWeight={600}>
                      Payment ID
                    </Typography>
                    <Typography color="text.primary" fontSize={14} fontWeight={400}>
                      : {orderDetails?.transaction?.payment_transaction_id || '---'}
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
                        {orderDetails?.billing_address?.district &&
                          `${orderDetails.billing_address.district?.name}, `}
                        {orderDetails?.billing_address?.state &&
                          `${orderDetails.billing_address.state?.name}, `}
                        {orderDetails?.billing_address?.pincode &&
                          `${orderDetails.billing_address.pincode}, `}
                        {orderDetails?.billing_address?.pincode &&
                          `${orderDetails.billing_address.pincode}`}
                        {orderDetails?.billing_address?.country &&
                          `${orderDetails.billing_address.country?.name}, `}
                      </Typography>
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </Box>
          <Divider sx={{ mb: 2, mt: 2 }} />
          <Box sx={{ p: 3 }}>
            <Card sx={{ backgroundColor: '#F5F7F8', p: 2, borderRadius: 2 }}>
              <Grid container spacing={2}>
                {/* Course Image */}
                <Grid item xs={12} md={3}>
                  <CardMedia
                    component="img"
                    image={orderDetails?.course?.images[0]?.url || '/assets/placeholder.jpg'}
                    sx={{
                      borderRadius: 1,
                      height: 140,
                      width: '140px',
                      objectFit: 'cover',
                    }}
                  />
                </Grid>

                {/* Course Details Section */}
                <Grid item xs={12} md={9}>
                  <Grid container sx={{ height: '100%' }}>
                    {/* Course Info */}
                    <Grid item xs={12} md={7}>
                      <Stack spacing={1.5} sx={{ height: '100%' }}>
                        <Typography sx={{ fontSize: '18px', lineHeight: '22x' }} fontWeight={400}>
                          {orderDetails?.course?.title || '---'}
                        </Typography>

                        {/* Grades and Categories Stack */}
                        <Stack spacing={1.5}>
                          <Stack spacing={0.5}>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap">
                              {orderDetails?.course?.grades?.map((grade, index) => (
                                <Label key={index} sx={{ mb: 0.5 }}>
                                  {grade?.title}
                                </Label>
                              ))}
                            </Stack>
                          </Stack>

                          <Stack spacing={0.5}>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap">
                              {orderDetails?.course?.categories?.map((category, index) => (
                                <Label key={index} sx={{ mb: 0.5 }}>
                                  {category?.title}
                                </Label>
                              ))}
                            </Stack>
                          </Stack>
                        </Stack>
                      </Stack>
                    </Grid>

                    {/* Vertical Divider */}
                    <Grid item md={1} sx={{ display: 'flex', justifyContent: 'center' }}>
                      <Divider orientation="vertical" flexItem />
                    </Grid>

                    {/* Order Summary */}
                    <Grid item xs={12} md={4}>
                      <Stack spacing={1} sx={{ height: '100%' }}>
                        <Typography
                          fontWeight={600}
                          fontSize="12px"
                          sx={{ textAlign: 'center', color: ' #637381' }}
                        >
                          Order Summary
                        </Typography>

                        <Stack spacing={1}>
                          <Stack direction="row" justifyContent="space-between">
                            <Typography variant="body2" fontSize="12px">
                              Item Price
                            </Typography>
                            <Typography variant="body2" fontSize="12px">
                              ₹{orderDetails?.course?.price}
                            </Typography>
                          </Stack>

                          <Stack direction="row" justifyContent="space-between">
                            <Typography variant="body2" sx={{ color: '#00A76F', fontSize: '12px' }}>
                              Discount
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#00A76F', fontSize: '12px' }}>
                              -₹{discount?.toFixed(2)}
                            </Typography>
                          </Stack>

                          <Stack direction="row" justifyContent="space-between">
                            <Typography variant="body2" fontSize="12px">
                              Subtotal
                            </Typography>
                            <Typography variant="body2" fontSize="12px">
                              ₹{orderDetails?.total_price_without_tax?.toFixed(2)}
                            </Typography>
                          </Stack>

                          <Stack direction="row" justifyContent="space-between">
                            <Typography variant="body2" fontSize="12px">
                              Tax ({orderDetails?.tax_percentage}%)
                            </Typography>
                            <Typography variant="body2" fontSize="12px">
                              ₹{orderDetails?.total_tax_amount?.toFixed(2)}
                            </Typography>
                          </Stack>
                          <Stack direction="row" justifyContent="space-between">
                            <Typography fontSize="14px" fontWeight={700}>
                              Total Price
                            </Typography>
                            <Typography fontSize="14px" fontWeight={700}>
                              ₹{orderDetails?.total_price}
                            </Typography>
                          </Stack>
                        </Stack>
                      </Stack>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Card>
          </Box>
        </Card>
      </Stack>
    </Container>
  );
}
