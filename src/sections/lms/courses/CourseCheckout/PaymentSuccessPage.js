// import { useEffect } from 'react';
import { useNavigate } from 'react-router';
// import { useDispatch, useSelector } from 'react-redux';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Box, Stack, Button, Divider, Typography } from '@mui/material';

// import { useParams } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

// import { updateBaseOrderPurchase } from 'src/server/api/courses';

export default function PaymentSuccessPage() {
  // const { purchase } = useSelector((state) => ({
  //   purchase: state.Course.purchase,
  // }));

  // const dispatch = useDispatch();
  const navigate = useNavigate();
  // const param = useParams();

  return (
    <Stack
      spacing={3}
      sx={{ maxWidth: 600, margin: 'auto', p: 4, bgcolor: 'background.paper', textAlign: 'center' }}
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
          Your Payment of ₹5000 was successfully received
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
          <Box
            component="img"
            src="/path-to-demo-image.jpg"
            alt="Course"
            sx={{ width: 80, height: 60, borderRadius: 1 }}
          />
          <Stack sx={{ flex: 1, textAlign: 'right' }}>
            <Typography fontWeight="bold">
              Mastering the Fundamentals of Artificial Intelligence
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Artificial Intelligence (AI) refers to the development of computer systems that can
              perform tasks that typically require human intelligence.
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
          <Typography>152456</Typography>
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
            <Divider sx={{ flexGrow: 1, height: 1, backgroundColor: '#EEEEEE' }} />
          </Stack>
          <Stack px={3} mt={2} spacing={0.5} textAlign="left">
            <Typography fontWeight="bold" color="text.primary">
              Harrison Sins
            </Typography>
            <Typography mt={1} sx={{ color: '#637381' }}>
              +91 7745584056
            </Typography>
            <Typography mt={1} sx={{ color: '#637381' }}>
              Address Int.1, Address Int.2, Kerala, Malappuram - 367456, kevin14@gmail.com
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
          <Divider sx={{ flexGrow: 1, height: 1, backgroundColor: '#EEEEEE' }} />
        </Stack>
        <Stack direction="row" px={3} spacing={1}>
          <Typography>Payment Method :</Typography>
          <Typography>Online</Typography>
        </Stack>
        <Stack direction="row" px={3} spacing={1}>
          <Typography>Amount :</Typography>
          <Typography>₹5000</Typography>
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
