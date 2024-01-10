import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useLocation, useNavigate } from 'react-router-dom';

// @mui
import { Grid, Stack, Container } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getPartnerSchoolDetails } from 'src/server/api/partner';

// components
import { useSettingsContext } from 'src/components/settings';

import OrderDetailsItems from 'src/sections/partnerSchool/order-details-item';

export default function PartnersSchoolDetailsPage({ id }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const params = useParams();
  const { loading, saleDetails, partnerSchoolDetails } = useSelector((state) => ({
    loading: state.partnerType.loading,

    partnerSchoolDetails: state.partner.partnerSchoolDetails,
  }));
  const settings = useSettingsContext();
  console.log(partnerSchoolDetails);
  // const currentOrder = _orders.filter((order) => order.id === id)[0];
  // const statues = currentOrder?.status || '';
  // const [status, setStatus] = useState(statues);
  // console.log(status);
  // const handleChangeStatus = useCallback((newValue) => {
  //   setStatus(newValue);
  // }, []);
  console.log(partnerSchoolDetails);
  const Id = params.id;
  console.log(params.id);
  const [isFirstAccordionExpanded, setFirstAccordionExpanded] = useState(true);
  const currentOrder = [
    {
      id: '1',
      orderNumber: 'ORD123',
      createdAt: '2024-01-09T12:34:56.789Z',
      status: 'Pending', // or any other status
      items: [
        { id: 'item1', name: 'Product 1', quantity: 2, price: 25 },
        { id: 'item2', name: 'Product 2', quantity: 1, price: 30 },
        // Add more items if needed
      ],
      taxes: 5,
      shipping: 10,
      discount: 15,
      subTotal: 85,
      totalAmount: 85 + 5 + 10 - 15,
      history: [
        { status: 'Pending', timestamp: '2024-01-09T12:34:56.789Z' },
        { status: 'Shipped', timestamp: '2024-01-10T10:00:00.000Z' },
        // Add more history entries if needed
      ],
      customer: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '123-456-7890',
      },
      delivery: 'Express',
      payment: 'Credit Card',
      shippingAddress: {
        addressLine1: '123 Main St',
        addressLine2: 'Apt 4',
        city: 'Cityville',
        state: 'State',
        zip: '12345',
        country: 'Country',
      },
    },
    // Add more order objects if needed
  ];
  useEffect(() => {
    const credentials = {
      partnerSchoolId: Id,
      dispatch,
    };
    dispatch(getPartnerSchoolDetails(credentials));
  }, [dispatch, Id]);

  return (
    <>
      <MetaHelmet title="sale-item-update" />

      {/* <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
          <Stack direction="row" alignItems="center">
            <KeyboardBackspace
              onClick={() => navigate(-1)}
              sx={{ cursor: 'pointer', mr: 2, mb: 1 }}
            />
            <Typography variant="h4" gutterBottom>
              Partnered Details
            </Typography>
          </Stack>
        </Stack> */}
      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        {/* <OrderDetailsToolbar

          // backLink={paths.dashboard.order.root}
          orderNumber={currentOrder.orderNumber}
          createdAt={currentOrder.createdAt}
          status={status}
          // onChangeStatus={handleChangeStatus}
          statusOptions={ORDER_STATUS_OPTIONS}
        /> */}

        <Grid container spacing={3}>
          <Grid xs={12} md={12}>
            <Stack spacing={3} direction={{ xs: 'column-reverse', md: 'column' }}>
              <OrderDetailsItems
                // items={currentOrder.items}
                partnerSchoolDetails={partnerSchoolDetails}
                taxes={currentOrder.taxes}
                shipping={currentOrder.shipping}
                discount={currentOrder.discount}
                subTotal={currentOrder.subTotal}
                totalAmount={currentOrder.totalAmount}
              />

              {/* <OrderDetailsHistory history={currentOrder.history} /> */}
            </Stack>
          </Grid>

          {/* <Grid xs={12} md={4}>
            <OrderDetailsInfo
            partnerSchoolDetails={partnerSchoolDetails}
              customer={currentOrder.customer}
              delivery={currentOrder.delivery}
              payment={currentOrder.payment}
              shippingAddress={currentOrder.shippingAddress}
            />
          </Grid> */}
        </Grid>
      </Container>
    </>
  );
}

PartnersSchoolDetailsPage.propTypes = {
  id: PropTypes.string,
};
//
