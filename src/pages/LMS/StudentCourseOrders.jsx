import { format } from 'date-fns';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Box,
  Card,
  Grid,
  Stack,
  Divider,
  Accordion,
  // TextField,
  Typography,
  Pagination,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';

import noItemImg from 'src/assets/other/no_resourses.png';
import { getAllStudentCourseOrders } from 'src/server/api/student';

import Image from 'src/components/image';

export default function StudentCourseOrders() {
  const dispatch = useDispatch();
  const { studentCourseOrders } = useSelector((state) => ({
    studentCourseOrders: state.student.studentCourseOrders,
  }));

  const ITEMS_PER_PAGE = 8;

  const total = studentCourseOrders?.total || 0;

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  // const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const handlePageChange = (_, value) => {
    setPage(value);
  };

  // const handleSearch = (event) => {
  //   setSearch(event.target.value);
  //   setPage(1);
  // };

  useEffect(() => {
    dispatch(getAllStudentCourseOrders({ search: '', page, limit: ITEMS_PER_PAGE }));
  }, [dispatch, page]);

  const getDiscountedPrice = (originalPrice, discountedPrice) => {
    if (!originalPrice || !discountedPrice || originalPrice <= discountedPrice) return 0;
    return (originalPrice - discountedPrice).toFixed(2);
  };

  return (
    <Stack spacing={2}>
      <Card
        sx={{
          p: 3,
          mb: 5,
          backgroundColor: 'white',
          boxShadow: 2,
        }}
      >
        {/* <TextField
          sx={{ borderRadius: 1, '& input': { py: 1.2 }, width: { xs: '100%', md: '50%' }, mb: 2 }}
          placeholder="Search..."
          variant="outlined"
          size="large"
          value={search}
          onChange={handleSearch}
        /> */}

        {total === 0 ? (
          <Stack sx={{ justifyContent: 'center', alignItems: 'center' }}>
            <Image alt="no resource img" src={noItemImg} sx={{ width: '150px', height: '236px' }} />
            <Typography sx={{ color: '#637381', fontSize: '14px' }}>
              No course orders available
            </Typography>
          </Stack>
        ) : (
          (studentCourseOrders?.courseorders || []).map((order, index) => (
            <Accordion
              key={order.id}
              sx={{
                boxShadow: '1px 2px 8px rgba(0, 0, 0, 0.08)',
                borderRadius: '8px',
                mb: 1,
                px: 2,
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Stack direction="row" alignItems="center" width="100%" height="78px" spacing={2}>
                  <Stack sx={{ flex: 1 }}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ color: '#637381', fontSize: '12px' }}
                    >
                      Order ID
                    </Typography>
                    <Typography sx={{ color: '#212B36', fontSize: '14px' }}>
                      {order?.order_id}
                    </Typography>
                  </Stack>

                  <Stack sx={{ flex: 2, alignItems: 'flex-start', minWidth: '150px' }}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ color: '#637381', fontSize: '12px' }}
                    >
                      Course
                    </Typography>
                    <Typography
                      sx={{
                        color: '#212B36',
                        fontSize: '14px',
                        mt: '2px', // Small spacing between label and value
                      }}
                    >
                      {order?.course?.title || 'N/A'}
                    </Typography>
                  </Stack>
                </Stack>
              </AccordionSummary>
              <AccordionDetails>
                <Box mb={3}>
                  <Typography
                    variant="body2"
                    fontWeight="bold"
                    sx={{ color: '#637381', fontSize: '12px', fontWeight: 600 }}
                  >
                    Date
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#212B36' }}>
                    {order?.createdAt ? format(new Date(order?.createdAt), 'dd/MM/yyyy') : 'N/A'}
                  </Typography>
                </Box>
                <Stack direction="row" alignItems="center">
                  <Typography
                    variant="body2"
                    fontWeight="bold"
                    sx={{
                      whiteSpace: 'nowrap',
                      pr: 1,
                      color: '#637381',
                      fontSize: '12px',
                      fontWeight: 600,
                    }}
                  >
                    PAYMENT DETAILS
                  </Typography>
                  <Divider sx={{ flexGrow: 1, height: 1, backgroundColor: '#EEEEEE' }} />
                </Stack>

                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={4}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ color: '#637381', fontSize: '12px', fontWeight: 600 }}
                    >
                      Price
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#212B36' }}>
                      ₹{order?.course?.price || '0'}
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ color: '#637381', fontSize: '12px', fontWeight: 600 }}
                    >
                      Discount
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#212B36' }}>
                      ₹{getDiscountedPrice(order?.course?.price, order?.total_price || '--')}
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ color: '#637381', fontSize: '12px', fontWeight: 600 }}
                    >
                      Total Price
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#212B36' }}>
                      ₹{order?.total_price || '0'}
                    </Typography>
                  </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ mt: 2 }}>
                  <Grid item xs={12} sm={4}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ color: '#637381', fontSize: '12px', fontWeight: 600 }}
                    >
                      Payment Status
                    </Typography>
                    <Typography variant="body2">
                      {order?.status
                        ? order.status.charAt(0).toUpperCase() + order.status.slice(1).toLowerCase()
                        : 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ color: '#637381', fontSize: '12px', fontWeight: 600 }}
                    >
                      Paid At
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#212B36' }}>
                      {order?.paid_at ? format(new Date(order?.paid_at), 'dd/MM/yyyy') : 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      sx={{ color: '#637381', fontSize: '12px', fontWeight: 600 }}
                    >
                      Billing Address
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#212B36' }}>
                      {order?.billing_address?.full_name}, {order?.billing_address?.address},
                      {order?.billing_address?.state?.name}, {order?.billing_address?.country?.name}
                    </Typography>
                  </Grid>
                </Grid>
              </AccordionDetails>
            </Accordion>
          ))
        )}

        {totalPages > 0 && (
          <Stack sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 5 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              className="custom-pagination"
            />{' '}
          </Stack>
        )}
      </Card>
    </Stack>
  );
}
