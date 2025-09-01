import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Stack, Button, Divider, Typography } from '@mui/material';

// import { useParams } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { getAllStudentCourseOrders, getOrderDetails } from 'src/server/api/student';

import Image from 'src/components/image';

export default function PaymentSuccessPage() {
  const { orderDitails, studentCourseOrders } = useSelector((state) => ({
    studentCourseOrders: state.student.studentCourseOrders,
    orderDitails: state.student.orderDitails,
  }));

  // const courseOrder = studentCourseOrders?.courseorders?.[0];

  const orderId = studentCourseOrders?.courseorders?.[0]?._id;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const param = useParams();

  console.log(studentCourseOrders, studentCourseOrders);

  useEffect(() => {
    dispatch(getAllStudentCourseOrders({ search: '', page: '', limit: '' }));
    if (orderId) {
      dispatch(getOrderDetails({ search: '', page: '', limit: '', orderId }));
    }
  }, [dispatch, orderId]);

  return (
    <Stack
      spacing={3}
      sx={{
        maxWidth: 700,
        margin: 'auto',
        p: 4,
        mb: 5,
        bgcolor: 'background.paper',
        textAlign: 'center',
      }}
    >
      {/* Success Icon */}
      <Stack justifyContent="center" alignItems="center">
        <CheckCircleIcon sx={{ fontSize: 80, color: '#4CAF50' }} />
      </Stack>

      <Stack justifyContent="center">
        <Typography fontWeight="bold" sx={{ fontWeight: 700, fontSize: '20px' }}>
          Paymeny Successfull
        </Typography>
        <Typography sx={{ fontWeight: 500, fontSize: '16px', mt: 1 }}>
          {`Your Payment of ₹${orderDitails?.total_price} was successfully received`}
        </Typography>
      </Stack>

      {/* Item Details */}
      <Stack spacing={2} alignItems="stretch" width="100%">
        <Stack direction="row" alignItems="center">
          <Typography
            variant="body2"
            sx={{
              whiteSpace: 'nowrap',
              pr: 1,
              color: '#637381',
              fontSize: '14px',
              fontWeight: 600,
            }}
          >
            ITEM DETAILS
          </Typography>
          <Divider sx={{ flexGrow: 1, height: 1, backgroundColor: '#EEEEEE' }} />
        </Stack>
        <Stack direction="row" px={3} spacing={2} alignItems="center">
          <Image
            src={orderDitails?.course?.images?.[0]?.url || '/assets/images/lms/academy_bg.png'}
            alt="Course"
            width={80}
            height={60}
            borderRadius={1}
          />

          <Stack sx={{ flex: 1, textAlign: 'left' }}>
            <Typography fontWeight="bold">{orderDitails?.course?.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {orderDitails?.course?.discription}
            </Typography>
          </Stack>
        </Stack>
      </Stack>

      {/* Order and Billing Details */}
      <Stack spacing={2} width="100%">
        <Stack direction="row" alignItems="center">
          <Typography
            variant="body2"
            sx={{
              whiteSpace: 'nowrap',
              pr: 1,
              color: '#637381',
              fontSize: '14px',
              fontWeight: 600,
            }}
          >
            ORDER DETAILS
          </Typography>
          <Divider sx={{ flexGrow: 1, height: 1, backgroundColor: '#EEEEEE' }} />
        </Stack>
        <Stack direction="row" mt={2} px={3} spacing={1}>
          <Typography fontWeight="bold">Order ID :</Typography>
          <Typography>{orderDitails?.order_id}</Typography>
        </Stack>

        <Stack spacing={2}>
          <Stack direction="row" alignItems="center">
            <Typography
              variant="body2"
              sx={{
                whiteSpace: 'nowrap',
                pr: 1,
                mt: 2,
                color: '#637381',
                fontSize: '14px',
                fontWeight: 600,
              }}
            >
              BILLING ADDRESS
            </Typography>
            <Divider sx={{ flexGrow: 1, height: 1, mt: 1, backgroundColor: '#EEEEEE' }} />
          </Stack>
          <Stack px={3} mt={2} spacing={0.5} textAlign="left">
            <Typography fontWeight="bold" color="text.primary">
              {orderDitails?.billing_address?.full_name}
            </Typography>
            <Typography mt={1} sx={{ color: '#637381' }}>
              +{orderDitails?.billing_address?.country_code}
              {orderDitails?.billing_address?.phone}
            </Typography>
            <Typography mt={1} sx={{ color: '#637381' }}>
              <Typography variant="body2" sx={{ color: '#212B36' }}>
                {orderDitails?.billing_address?.address},
                {orderDitails?.billing_address?.state?.name},
                {orderDitails?.billing_address?.country?.name}-
                {orderDitails?.billing_address?.pincode},{orderDitails?.billing_address?.email}
              </Typography>
            </Typography>
          </Stack>
        </Stack>
      </Stack>

      {/* Payment Details */}
      <Stack spacing={2} alignItems="stretch" width="100%">
        <Stack direction="row" alignItems="center">
          <Typography
            variant="body2"
            sx={{
              whiteSpace: 'nowrap',
              pr: 1,
              mt: 2,
              color: '#637381',
              fontSize: '14px',
              fontWeight: 600,
            }}
          >
            PAYMENT DETAILS
          </Typography>
          <Divider sx={{ flexGrow: 1, height: 1, mt: 1, backgroundColor: '#EEEEEE' }} />
        </Stack>
        <Stack direction="row" px={3} spacing={1}>
          <Typography>Payment Method :</Typography>
          <Typography>Online</Typography>
        </Stack>
        <Stack direction="row" px={3} spacing={1}>
          <Typography>Amount :</Typography>
          <Typography>₹{orderDitails?.total_price}</Typography>
        </Stack>
      </Stack>

      {/* Action Buttons */}
      <Stack direction="row" spacing={2} width="100%">
        <Button
          variant="contained"
          sx={{ bgcolor: '#003087', borderRadius: 0.5, color: 'white', px: 3, width: '50%' }}
          onClick={() => navigate(paths.public.student_courses)}
        >
          View My Learning
        </Button>

        <Button
          variant="outlined"
          onClick={() => navigate(paths.public.academy_landing)}
          sx={{
            borderColor: '#1A447B80',
            borderRadius: 0.5,
            color: '#003087',
            px: 3,
            width: '50%',
          }}
        >
          Back To Home
        </Button>
      </Stack>
    </Stack>
  );
}
